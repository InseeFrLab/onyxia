// Downloads the assets that are too heavy to be tracked with git (the videos)
// and installs them in the project. Runs as part of the postinstall script.
//
// The assets are hosted as a zip file attached to a GitHub release whose sole
// purpose is to host assets. The zip mirrors the layout of this directory, for example:
//   src/assets/video/catalog.mp4
//
// To publish a new version of the assets: upload www.onyxia.sh_v<n+1>.zip to the
// release and bump ASSETS_VERSION below.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";

const ASSETS_VERSION = 1;

const zipUrl = `https://github.com/InseeFrLab/onyxia/releases/download/v0.0.0/www.onyxia.sh_v${ASSETS_VERSION}.zip`;

const projectDirPath = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Records which version is installed so the download is skipped when up to date.
const versionFilePath = join(projectDirPath, "src", "assets", "video", ".assets-version");

const installedVersion = await readFile(versionFilePath, "utf8").then(
    content => content.trim(),
    () => undefined
);

if (installedVersion === `${ASSETS_VERSION}`) {
    process.exit(0);
}

console.log(`Downloading ${zipUrl}`);

const response = await fetch(zipUrl);

if (!response.ok) {
    throw new Error(`Failed to download ${zipUrl}: ${response.status}`);
}

const files = unzipSync(new Uint8Array(await response.arrayBuffer()));

for (const [relativePath, content] of Object.entries(files)) {
    // Directory entry
    if (relativePath.endsWith("/")) {
        continue;
    }

    const filePath = resolve(projectDirPath, relativePath);

    if (!filePath.startsWith(projectDirPath + sep)) {
        throw new Error(`Refusing to extract ${relativePath} outside of the project`);
    }

    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, content);

    console.log(`Installed ${relativePath}`);
}

await writeFile(versionFilePath, `${ASSETS_VERSION}\n`);
