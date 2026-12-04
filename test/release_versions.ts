import assert from "node:assert/strict";
import {
    determineReleaseCandidateChartVersion,
    determineStableTargetChartVersion,
    isReleaseCandidateRequested
} from "../src/actions/prepare_release/determineTargetChartVersion";
import { SemVer } from "../src/tools/SemVer";
import { generateReleaseMessageBody } from "../src/actions/prepare_release/generateReleaseMessageBody";
import { updateChartReadme } from "../src/actions/prepare_release/updateChartReadme";

function versions(params: {
    chart: string;
    web: string;
    api?: string;
    onboarding?: string;
}) {
    return {
        "chartVersion": SemVer.parse(params.chart),
        "webVersion": SemVer.parse(params.web),
        "apiVersion": SemVer.parse(params.api ?? "v0.30.0"),
        "onboardingVersion": params.onboarding === undefined ? undefined : SemVer.parse(params.onboarding)
    };
}

const previousReleaseVersions = versions({
    "chart": "11.5.1",
    "web": "5.5.2"
});

assert.equal(
    SemVer.stringify(
        determineReleaseCandidateChartVersion({
            previousReleaseVersions,
            "currentVersions": versions({
                "chart": "11.5.1",
                "web": "5.6.0-rc.1"
            })
        })
    ),
    "11.6.0-rc.1"
);

assert.equal(
    SemVer.stringify(
        determineReleaseCandidateChartVersion({
            previousReleaseVersions,
            "currentVersions": versions({
                "chart": "11.6.0-rc.1",
                "web": "5.6.0-rc.2"
            })
        })
    ),
    "11.6.0-rc.2"
);

assert.equal(
    SemVer.stringify(
        determineReleaseCandidateChartVersion({
            previousReleaseVersions,
            "currentVersions": versions({
                "chart": "11.6.0-rc.2",
                "web": "5.6.0-rc.1"
            })
        })
    ),
    "11.6.0-rc.2"
);

assert.equal(
    SemVer.stringify(
        determineReleaseCandidateChartVersion({
            previousReleaseVersions,
            "currentVersions": versions({
                "chart": "11.5.2-rc.1",
                "web": "5.5.2"
            })
        })
    ),
    "11.5.2-rc.1"
);

assert.equal(
    SemVer.stringify(
        determineStableTargetChartVersion({
            previousReleaseVersions,
            "currentVersions": versions({
                "chart": "11.6.0-rc.2",
                "web": "5.6.0"
            })
        })
    ),
    "11.6.0"
);

assert.equal(
    isReleaseCandidateRequested({
        previousReleaseVersions,
        "currentVersions": versions({
            "chart": "11.5.1",
            "web": "5.6.0-rc.1"
        })
    }),
    true
);

assert.equal(
    isReleaseCandidateRequested({
        previousReleaseVersions,
        "currentVersions": versions({
            "chart": "11.5.2-rc.1",
            "web": "5.5.2"
        })
    }),
    true
);

assert.equal(
    isReleaseCandidateRequested({
        previousReleaseVersions,
        "currentVersions": versions({
            "chart": "11.6.0-rc.1",
            "web": "5.6.0"
        })
    }),
    false
);

assert.equal(
    SemVer.stringify(
        determineReleaseCandidateChartVersion({
            previousReleaseVersions,
            "currentVersions": versions({
                "chart": "11.5.1",
                "web": "5.5.2",
                "api": "v0.31.0-rc.3"
            })
        })
    ),
    "11.6.0-rc.3"
);

const previousWithOnboarding = versions({
    "chart": "12.0.0",
    "web": "5.10.1",
    "onboarding": "1.0.0"
});

for (const [onboarding, expected] of [
    ["v1.0.0", "12.0.0"],
    ["v1.0.1", "12.0.1"],
    ["v1.1.0", "12.1.0"],
    ["v2.0.0", "13.0.0"]
]) {
    assert.equal(SemVer.stringify(determineStableTargetChartVersion({
        "previousReleaseVersions": previousWithOnboarding,
        "currentVersions": versions({ "chart": "12.0.0", "web": "5.10.1", onboarding })
    })), expected);
}

assert.throws(() => determineStableTargetChartVersion({
    "previousReleaseVersions": previousWithOnboarding,
    "currentVersions": versions({ "chart": "12.0.0", "web": "5.10.1", "onboarding": "v0.9.0" })
}), /Version regression/);

assert.equal(SemVer.stringify(determineStableTargetChartVersion({
    "previousReleaseVersions": previousWithOnboarding,
    "currentVersions": versions({ "chart": "13.0.0", "web": "5.10.1", "onboarding": "v1.0.1" })
})), "13.0.0");

const onboardingCandidate = versions({
    "chart": "12.0.0",
    "web": "5.10.1",
    "onboarding": "v1.1.0-rc.3"
});

assert.equal(isReleaseCandidateRequested({
    "previousReleaseVersions": previousWithOnboarding,
    "currentVersions": onboardingCandidate
}), true);

assert.equal(SemVer.stringify(determineReleaseCandidateChartVersion({
    "previousReleaseVersions": previousWithOnboarding,
    "currentVersions": onboardingCandidate
})), "12.1.0-rc.3");

assert.equal(SemVer.stringify(determineReleaseCandidateChartVersion({
    "previousReleaseVersions": previousWithOnboarding,
    "currentVersions": versions({
        "chart": "12.1.0-rc.5", "web": "5.11.0-rc.2", "api": "v0.31.0-rc.4", "onboarding": "v1.1.0-rc.3"
    })
})), "12.1.0-rc.5");

const stabilizedOnboarding = versions({
    "chart": "12.1.0-rc.3", "web": "5.10.1", "onboarding": "v1.1.0"
});

assert.equal(isReleaseCandidateRequested({
    "previousReleaseVersions": previousWithOnboarding,
    "currentVersions": stabilizedOnboarding
}), false);

assert.equal(SemVer.stringify(determineStableTargetChartVersion({
    "previousReleaseVersions": previousWithOnboarding,
    "currentVersions": stabilizedOnboarding
})), "12.1.0");

// First introduction and old maintenance branches must remain releasable.
assert.equal(SemVer.stringify(determineStableTargetChartVersion({
    previousReleaseVersions,
    "currentVersions": versions({ "chart": "12.0.0", "web": "5.5.2", "onboarding": "v1.0.0" })
})), "12.0.0");

const releaseParams = {
    "chartVersions": { "previous": SemVer.parse("12.0.0"), "new": SemVer.parse("13.0.0") },
    "webVersions": { "previous": SemVer.parse("5.10.1"), "new": SemVer.parse("5.10.1") },
    "apiVersions": { "previous": SemVer.parse("v5.0.0"), "new": SemVer.parse("v5.0.0") }
};

for (const [previous, next, description] of [
    ["1.0.0", "v1.0.0", "No bump since the previous release"],
    ["1.0.0", "v1.0.1", "Patch"],
    ["v1.0.0", "v1.1.0", "Minor"],
    ["v1.0.0", "v2.0.0", "**Major**"],
    [undefined, "v1.0.0", "New component"]
]) {
    const body = generateReleaseMessageBody({
        ...releaseParams,
        "onboardingVersions": {
            "previous": previous === undefined ? undefined : SemVer.parse(previous),
            "new": SemVer.parse(next!)
        }
    });
    const line = body.split("\n").find(line => line.includes("onyxia-onboarding"))!;
    assert.ok(line.includes("https://hub.docker.com/r/inseefrlab/onyxia-onboarding"));
    assert.ok(line.includes(`https://github.com/onyxia-datalab/onyxia-backend/tree/${next}/onboarding`));
    assert.ok(line.includes(`**[\`${next!.replace(/^v/, "")}\`]`));
    assert.ok(line.includes(description!));
}

assert.ok(!generateReleaseMessageBody(releaseParams).includes("onyxia-onboarding"));

const readmeText = "[Onboarding](https://github.com/onyxia-datalab/onyxia-backend/blob/v1.0.0/onboarding/README.md#environment-variables)";
assert.ok(updateChartReadme({
    readmeText,
    "apiVersionTag": "v5.0.0",
    "webVersionTag": "web-v5.10.1",
    "onboardingVersionTag": "v1.1.0-rc.3",
    "releaseVersion": SemVer.parse("12.1.0-rc.3")
}).includes("/blob/v1.1.0-rc.3/onboarding/README.md#environment-variables"));

console.log("Release version tests passed");
