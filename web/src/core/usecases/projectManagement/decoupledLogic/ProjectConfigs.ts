import { assert, type Equals } from "tsafe/assert";
import type * as userConfigs from "core/usecases/userConfigs";
import type { StringifyableAtomic } from "core/tools/Stringifyable";
import { z } from "zod";
import { id } from "tsafe/id";
import type { OptionalIfCanBeUndefined } from "core/tools/OptionalIfCanBeUndefined";
import { zStringifyableAtomic } from "core/tools/Stringifyable";
import { type S3Uri, zS3Uri } from "core/tools/S3Uri";
import { type LocalizedString, zLocalizedString } from "core/ports/OnyxiaApi/Language";

export type ProjectConfigs = {
    __modelVersion: 2;
    servicePassword: string;
    restorableServiceConfigs: ProjectConfigs.RestorableServiceConfig[];
    s3Profiles: ProjectConfigs.S3Profile[];
    s3SubProfiles: ProjectConfigs.S3SubProfile[];
    clusterNotificationCheckoutTime: number;
};

export namespace ProjectConfigs {
    export type S3Profile = {
        profileName: string;
        creationTime: number;
        url: string;
        region: string | undefined;
        pathStyleAccess: boolean;
        credentials:
            | {
                  accessKeyId: string;
                  secretAccessKey: string;
                  sessionToken: string | undefined;
              }
            | undefined;
        bookmarks: S3Profile.Bookmark[] | undefined;
    };

    export namespace S3Profile {
        export type Bookmark = {
            displayName: string | undefined;
            s3Uri: S3Uri;
        };
    }

    /**
     * A profile derived from an STS profile setup by the admin.
     * It assumes the same role but with a session policy restricting
     * access to the selected locations.
     */
    export type S3SubProfile = {
        profileName: string;
        creationTime: number;
        parentProfileName: string;
        grants: S3SubProfile.Grant[];
        /** Grants read access to everything the parent profile can read */
        canReadEverything: boolean | undefined;
        /**
         * Session policy written by the user (advanced mode).
         * When defined, grants and canReadEverything are ignored.
         */
        customPolicyJson: string | undefined;
    };

    export namespace S3SubProfile {
        export type Grant = {
            displayName: LocalizedString | undefined;
            s3Uri: S3Uri;
            access: "read" | "read-write";
        };
    }

    export type RestorableServiceConfig = {
        friendlyName: string;
        isShared: boolean | undefined;
        catalogId: string;
        chartName: string;
        chartVersion: string;
        s3ProfileName: string | undefined;
        helmValuesPatch: {
            path: (string | number)[];
            value: StringifyableAtomic | undefined;
        }[];
    };
}

// NOTE: Make sure there's no overlap between userConfigs and projectConfigs as they share the same vault dir.
assert<Equals<keyof ProjectConfigs & keyof userConfigs.UserConfigs, never>>(true);

const zHelmValuesPatch = (() => {
    type TargetType = ProjectConfigs.RestorableServiceConfig["helmValuesPatch"][number];

    const zTargetType = z.object({
        path: z.array(z.union([z.string(), z.number()])),
        value: z.union([zStringifyableAtomic, z.undefined()])
    });

    assert<Equals<z.infer<typeof zTargetType>, OptionalIfCanBeUndefined<TargetType>>>();

    // @ts-expect-error
    return id<z.ZodType<TargetType>>(zTargetType);
})();

const zRestorableServiceConfig = (() => {
    type TargetType = ProjectConfigs.RestorableServiceConfig;

    const zTargetType = z.object({
        friendlyName: z.string(),
        isShared: z.union([z.boolean(), z.undefined()]),
        catalogId: z.string(),
        chartName: z.string(),
        chartVersion: z.string(),
        s3ProfileName: z.union([z.string(), z.undefined()]),
        helmValuesPatch: z.array(zHelmValuesPatch)
    });

    assert<Equals<z.infer<typeof zTargetType>, OptionalIfCanBeUndefined<TargetType>>>();

    // @ts-expect-error
    return id<z.ZodType<TargetType>>(zTargetType);
})();

const zS3Credentials = (() => {
    type TargetType = Exclude<ProjectConfigs.S3Profile["credentials"], undefined>;

    const zTargetType = z.object({
        accessKeyId: z.string(),
        secretAccessKey: z.string(),
        sessionToken: z.union([z.string(), z.undefined()])
    });

    assert<Equals<z.infer<typeof zTargetType>, OptionalIfCanBeUndefined<TargetType>>>();

    // @ts-expect-error
    return id<z.ZodType<TargetType>>(zTargetType);
})();

const zS3ConfigBookmark = (() => {
    type TargetType = ProjectConfigs.S3Profile.Bookmark;

    const zTargetType = z.object({
        displayName: z.union([z.string(), z.undefined()]),
        s3Uri: zS3Uri
    });

    assert<Equals<z.infer<typeof zTargetType>, OptionalIfCanBeUndefined<TargetType>>>();

    // @ts-expect-error
    return id<z.ZodType<TargetType>>(zTargetType);
})();

const zS3Profile = (() => {
    type TargetType = ProjectConfigs.S3Profile;

    const zTargetType = z.object({
        creationTime: z.number(),
        profileName: z.string(),
        url: z.string(),
        region: z.union([z.string(), z.undefined()]),
        pathStyleAccess: z.boolean(),
        credentials: z.union([zS3Credentials, z.undefined()]),
        bookmarks: z.union([z.array(zS3ConfigBookmark), z.undefined()])
    });

    assert<Equals<z.infer<typeof zTargetType>, OptionalIfCanBeUndefined<TargetType>>>;

    // @ts-expect-error
    return id<z.ZodType<TargetType>>(zTargetType);
})();

const zS3SubProfileGrant = (() => {
    type TargetType = ProjectConfigs.S3SubProfile.Grant;

    const zTargetType = z.object({
        displayName: z.union([zLocalizedString, z.undefined()]),
        s3Uri: zS3Uri,
        access: z.enum(["read", "read-write"])
    });

    assert<Equals<z.infer<typeof zTargetType>, OptionalIfCanBeUndefined<TargetType>>>();

    // @ts-expect-error
    return id<z.ZodType<TargetType>>(zTargetType);
})();

const zS3SubProfile = (() => {
    type TargetType = ProjectConfigs.S3SubProfile;

    const zTargetType = z.object({
        profileName: z.string(),
        creationTime: z.number(),
        parentProfileName: z.string(),
        grants: z.array(zS3SubProfileGrant),
        canReadEverything: z.union([z.boolean(), z.undefined()]),
        customPolicyJson: z.union([z.string(), z.undefined()])
    });

    assert<Equals<z.infer<typeof zTargetType>, OptionalIfCanBeUndefined<TargetType>>>();

    // @ts-expect-error
    return id<z.ZodType<TargetType>>(zTargetType);
})();

export const zProjectConfigs = (() => {
    type TargetType = ProjectConfigs;

    const zTargetType = z.object({
        __modelVersion: z.literal(2),
        servicePassword: z.string(),
        restorableServiceConfigs: z.array(zRestorableServiceConfig),
        s3Profiles: z.array(zS3Profile),
        s3SubProfiles: z.array(zS3SubProfile),
        clusterNotificationCheckoutTime: z.number()
    });

    assert<Equals<z.infer<typeof zTargetType>, TargetType>>();

    return id<z.ZodType<TargetType>>(zTargetType);
})();
