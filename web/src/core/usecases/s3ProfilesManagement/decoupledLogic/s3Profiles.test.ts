import { describe, it, expect } from "vitest";
import { createS3Profiles } from "./s3Profiles";
import type { S3Config } from "core/ports/OnyxiaApi/S3Config";
import type { OidcParams_Partial } from "core/ports/OnyxiaApi/OidcParams";
import { parseS3Uri } from "core/tools/S3Uri";
import { buildSessionPolicy } from "./buildSessionPolicy";
import { assert } from "tsafe/assert";

const oidcParams = {} as OidcParams_Partial;

const entry: S3Config.Entry = {
    url: "https://minio.example.com",
    pathStyleAccess: true,
    region: "us-east-1",
    sts: {
        url: undefined,
        durationSeconds: undefined,
        oidcParams,
        roles: [
            {
                isTemplated: false,
                profileName: "default",
                roleARN: "arn:role",
                roleSessionName: "session"
            }
        ]
    },
    anonymousProfileName: undefined,
    bookmarks: [
        {
            isTemplated: false,
            s3UriStr: "s3://user-jdoe/",
            title: "My bucket",
            forProfileNames: []
        }
    ]
};

const grants = [
    {
        displayName: "My bucket",
        s3Uri: parseS3Uri({ value: "s3://user-jdoe/data/", delimiter: "/" }),
        access: "read" as const
    }
];

describe("createS3Profiles - sub profiles", () => {
    it("derives the sub profile from its STS parent with a session policy", () => {
        const s3Profiles = createS3Profiles({
            onyxiaInstanceS3ConfigEntries: [entry],
            userData: {
                projectConfigs_s3Profiles: [],
                projectConfigs_s3SubProfiles: [
                    {
                        profileName: "ai-agent",
                        creationTime: 1,
                        parentProfileName: "default",
                        grants,
                        canReadEverything: undefined,
                        customPolicyJson: undefined
                    }
                ],
                userConfigs_s3BookmarksStr: null,
                decodedIdTokens: [{ oidcParams, decodedIdToken: {} }]
            }
        });

        const parent = s3Profiles.find(({ profileName }) => profileName === "default");
        const sub = s3Profiles.find(({ profileName }) => profileName === "ai-agent");

        assert(parent !== undefined && parent.paramsOfCreateS3Client.isStsEnabled);
        assert(sub !== undefined);
        assert(sub.origin === "sub profile created by user (or group project member)");

        expect(parent.paramsOfCreateS3Client.sessionPolicy).toBeUndefined();
        expect(sub.paramsOfCreateS3Client).toStrictEqual({
            ...parent.paramsOfCreateS3Client,
            sessionPolicy: buildSessionPolicy({ grants, canReadEverything: false })
        });
        expect(sub.bookmarks).toStrictEqual([
            { displayName: "My bucket", s3Uri: grants[0].s3Uri, isReadonly: true }
        ]);
    });

    it("drops a sub profile whose parent is no longer available", () => {
        const s3Profiles = createS3Profiles({
            onyxiaInstanceS3ConfigEntries: [entry],
            userData: {
                projectConfigs_s3Profiles: [],
                projectConfigs_s3SubProfiles: [
                    {
                        profileName: "orphan",
                        creationTime: 1,
                        parentProfileName: "removed-by-admin",
                        grants,
                        canReadEverything: undefined,
                        customPolicyJson: undefined
                    }
                ],
                userConfigs_s3BookmarksStr: null,
                decodedIdTokens: [{ oidcParams, decodedIdToken: {} }]
            }
        });

        expect(s3Profiles.map(({ profileName }) => profileName)).toStrictEqual([
            "default"
        ]);
    });

    it("uses the custom policy and exposes no grant bookmark", () => {
        const s3Profiles = createS3Profiles({
            onyxiaInstanceS3ConfigEntries: [entry],
            userData: {
                projectConfigs_s3Profiles: [],
                projectConfigs_s3SubProfiles: [
                    {
                        profileName: "custom",
                        creationTime: 1,
                        parentProfileName: "default",
                        grants,
                        canReadEverything: undefined,
                        customPolicyJson: '{ "Statement": [{ "Effect": "Allow" }] }'
                    }
                ],
                userConfigs_s3BookmarksStr: null,
                decodedIdTokens: [{ oidcParams, decodedIdToken: {} }]
            }
        });

        const sub = s3Profiles.find(({ profileName }) => profileName === "custom");

        assert(sub !== undefined && sub.paramsOfCreateS3Client.isStsEnabled);

        expect(sub.paramsOfCreateS3Client.sessionPolicy).toBe(
            '{"Statement":[{"Effect":"Allow"}]}'
        );
        expect(sub.bookmarks).toStrictEqual([]);
    });
});
