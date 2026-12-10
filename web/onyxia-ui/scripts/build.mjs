import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { dirname, join, relative } from "node:path";

async function copyAssets(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        if (entry.name === "storybook") continue;
        const source = join(dir, entry.name);
        if (entry.isDirectory()) {
            await copyAssets(source);
        } else if (/\.(svg|css|woff2)$/.test(entry.name)) {
            const destination = join("dist", relative("src", source));
            await mkdir(dirname(destination), { recursive: true });
            await cp(source, destination);
        }
    }
}

await rm("dist", { recursive: true, force: true });
execFileSync(
    process.execPath,
    // Storybook 6 needs TypeScript 4; use a separate compiler for package declarations.
    [
        createRequire(import.meta.url).resolve("typescript-build/bin/tsc"),
        "-p",
        "tsconfig.build.json",
    ],
    {
        stdio: "inherit",
    },
);
await copyAssets("src");
