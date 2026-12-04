import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readVersionsFromRepo } from "../src/actions/prepare_release/readVersions";
import { SemVer } from "../src/tools/SemVer";

async function main() {
    const tempDir = mkdtempSync(join(tmpdir(), "onyxia-versions-"));
    const repoPath = join(tempDir, "repo");
    const backendPath = join(tempDir, "backend");
    const apiPath = join(tempDir, "api");
    const git = (cwd: string, ...args: string[]) => execFileSync("git", args, {
        cwd,
        "encoding": "utf8",
        "stdio": ["ignore", "pipe", "pipe"]
    }).trim();
    const init = (cwd: string) => {
        mkdirSync(cwd);
        git(cwd, "init", "--initial-branch=main");
        git(cwd, "config", "user.name", "Test");
        git(cwd, "config", "user.email", "test@example.com");
    };

    try {
        init(repoPath);
        init(backendPath);
        init(apiPath);
        git(apiPath, "commit", "--allow-empty", "-m", "API release");
        git(apiPath, "tag", "v5.0.0");
        git(backendPath, "commit", "--allow-empty", "-m", "Onboarding release");
        git(backendPath, "tag", "-a", "v1.0.0", "-m", "1.0.0");

        git(repoPath, "-c", "protocol.file.allow=always", "submodule", "add", apiPath, "api");
        mkdirSync(join(repoPath, "web"));
        mkdirSync(join(repoPath, "helm-chart"));
        writeFileSync(join(repoPath, "web", "package.json"), '{"version":"5.10.1"}');
        writeFileSync(join(repoPath, "helm-chart", "Chart.yaml"), "version: 12.0.0\n");
        const valuesPath = join(repoPath, "helm-chart", "values.yaml");

        // Historical releases without onboarding, and without the new submodule.
        writeFileSync(valuesPath, "api:\n  image:\n    tag: v5.0.0\n");
        let versions = await readVersionsFromRepo({ repoPath });
        assert.equal(versions.onboardingVersion, undefined);
        assert.equal(versions.apiVersion.parsedFrom, "v5.0.0");

        writeFileSync(valuesPath, 'onboarding:\n  image:\n    tag: "1.0.0"\n');
        versions = await readVersionsFromRepo({ repoPath });
        assert.equal(versions.onboardingVersion?.parsedFrom, "v1.0.0");

        git(repoPath, "-c", "protocol.file.allow=always", "submodule", "add", backendPath, "onboarding");
        versions = await readVersionsFromRepo({ repoPath });
        assert.equal(versions.onboardingVersion?.parsedFrom, "v1.0.0");
        assert.equal(SemVer.stringify(versions.onboardingVersion!), "1.0.0");

        // The submodule is authoritative even when values.yaml still pins an older image.
        const onboardingPath = join(repoPath, "onboarding");
        git(onboardingPath, "-c", "user.name=Test", "-c", "user.email=test@example.com",
            "commit", "--allow-empty", "-m", "Candidate release");
        git(onboardingPath, "tag", "v1.1.0-rc.3");
        git(repoPath, "add", "onboarding");
        versions = await readVersionsFromRepo({ repoPath });
        assert.equal(versions.onboardingVersion?.parsedFrom, "v1.1.0-rc.3");

        // An untagged commit must not silently pick a future release containing it.
        git(onboardingPath, "tag", "-d", "v1.1.0-rc.3");
        await assert.rejects(readVersionsFromRepo({ repoPath }), /Onboarding must be pinned/);
    } finally {
        rmSync(tempDir, { "recursive": true, "force": true });
    }

    console.log("Repository version tests passed");
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
