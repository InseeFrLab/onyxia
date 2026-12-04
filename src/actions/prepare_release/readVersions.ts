
import { SemVer } from "../../tools/SemVer";
import * as fs from "fs";
import { join as pathJoin } from "path";
import { assert } from "tsafe/assert";
import YAML from "yaml";
import { gitClone } from "../../tools/gitClone";
import { Deferred } from "evt/tools/Deferred";
import { createLoggedExec } from "../../tools/exec";
import { helmChartDirBasename } from "../release_helm_chart";

export type Versions = {
    chartVersion: SemVer;
    apiVersion: SemVer;
    webVersion: SemVer;
    // Older releases may predate onboarding entirely.
    onboardingVersion?: SemVer;
};


export function readVersions(
    params: {
        repository: `${string}/${string}`
        gitRef: string;
        githubToken: string;
        log?: (message: string) => void;
    }
): Promise<Versions> {

    const { repository, gitRef, githubToken, log = () => { } } = params;

    const dVersions = new Deferred<Versions>();

    gitClone({
        log,
        "ref": gitRef,
        repository,
        "token": githubToken,
        "action": async ({ repoPath }) => {

            dVersions.resolve(await readVersionsFromRepo({ repoPath, log }));

            return { "doCommit": false };

        }
    }).catch(error => dVersions.reject(error));

    return dVersions.pr;

}

export async function readVersionsFromRepo(params: {
    repoPath: string;
    log?: (message: string) => void;
}): Promise<Versions> {

    const { repoPath, log = () => { } } = params;
    const { exec } = createLoggedExec({ log });

    await exec("git submodule update --init --recursive", { "cwd": repoPath });

    return {
        "webVersion": (() => {

            const value = JSON.parse(
                fs.readFileSync(pathJoin(repoPath, "web", "package.json"))
                    .toString("utf8")
            )["version"];

            assert(typeof value === "string");

            return SemVer.parse(value);

        })(),
        "chartVersion": (() => {

            const value = YAML.parse(
                fs.readFileSync(pathJoin(repoPath, helmChartDirBasename, "Chart.yaml"))
                    .toString("utf8")
            )["version"];

            assert(typeof value === "string");

            return SemVer.parse(value);

        })(),
        "apiVersion": await (async () => {

            const apiSubmoduleDirPath = pathJoin(repoPath, "api");

            const output = (await exec(`git tag --contains HEAD`, { "cwd": apiSubmoduleDirPath }))
                .split("\n")
                .map(x => x.trim())
                .filter(x => x !== "")
                [0];


            return SemVer.parse(output);

        })(),
        "onboardingVersion": await (async () => {

            const onboardingSubmoduleDirPath = pathJoin(repoPath, "onboarding");

            if (!fs.existsSync(pathJoin(onboardingSubmoduleDirPath, ".git"))) {
                // Releases before the submodule was added may already pin an image.
                const values = YAML.parse(fs.readFileSync(
                    pathJoin(repoPath, helmChartDirBasename, "values.yaml"), "utf8"
                ));
                const tag = values.onboarding?.image?.tag;

                if (tag === undefined) {
                    return undefined;
                }

                assert(typeof tag === "string");
                // Historical image pins omit the v prefix used by backend Git tags.
                return SemVer.parse(tag.startsWith("v") ? tag : `v${tag}`);
            }

            const tags = (await exec("git tag --points-at HEAD", { "cwd": onboardingSubmoduleDirPath }))
                .split("\n")
                .map(tag => tag.trim())
                .filter(tag => /^v?\d+\.\d+\.\d+(?:-rc\.\d+)?$/.test(tag));

            assert(tags.length === 1, "Onboarding must be pinned to exactly one semantic version release tag");

            return SemVer.parse(tags[0]);

        })()
    };

}
