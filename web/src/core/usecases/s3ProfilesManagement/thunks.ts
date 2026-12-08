import type { Thunks } from "core/bootstrap";
import { selectors } from "./selectors";
import * as projectManagement from "core/usecases/projectManagement";
import { assert } from "tsafe/assert";
import type { S3Client } from "core/ports/S3Client";
import structuredClone from "@ungap/structured-clone";
import { fnv1aHashToHex } from "core/tools/fnv1aHashToHex";
import { actions, type State } from "./state";
import type { S3Profile } from "./decoupledLogic/s3Profiles";
import type { OidcParams_Partial } from "core/ports/OnyxiaApi/OidcParams";
import type { S3Uri } from "core/tools/S3Uri";
import { same } from "evt/tools/inDepth/same";
import {
    parseUserConfigsS3BookmarksStr,
    serializeUserConfigsS3Bookmarks
} from "./decoupledLogic/userConfigsS3Bookmarks";
import * as userConfigs from "core/usecases/userConfigs";
import { removeDuplicates } from "evt/tools/reducers/removeDuplicates";

const globalContext = {
    prS3ClientByCacheKey: new Map<string, Promise<S3Client>>()
};

export const protectedThunks = {
    getS3Client:
        (params: { profileName: string }) =>
        async (...args): Promise<S3Client> => {
            const { profileName } = params;
            const [, getState, rootContext] = args;

            const s3Profile = (() => {
                const s3Profiles = selectors.s3Profiles(getState());

                const s3Config = s3Profiles.find(
                    s3Profile => s3Profile.profileName === profileName
                );
                assert(s3Config !== undefined);

                return s3Config;
            })();

            // NOTE: The params are part of the key so that editing a profile
            // (or recreating a sub profile with other grants) yields a new client.
            const cacheKey = fnv1aHashToHex(
                JSON.stringify([s3Profile.profileName, s3Profile.paramsOfCreateS3Client])
            );

            use_cached_s3Client: {
                const prS3Client = globalContext.prS3ClientByCacheKey.get(cacheKey);

                if (prS3Client === undefined) {
                    break use_cached_s3Client;
                }

                return prS3Client;
            }

            const prS3Client = (async () => {
                const { createS3Client } = await import("core/adapters/s3Client");
                const { getChildOidcClient } = await import("core/adapters/oidc");
                const { onyxiaApi } = rootContext;

                return createS3Client(
                    s3Profile.paramsOfCreateS3Client,
                    async oidcParams_partial => {
                        const { oidcParams } =
                            await onyxiaApi.getAvailableRegionsAndOidcParams();

                        assert(oidcParams !== undefined);

                        const oidc_s3 = await getChildOidcClient({
                            oidcParams_root: oidcParams,
                            oidcParams_override: oidcParams_partial,
                            disableDPoP: true
                        });

                        const doClearCachedS3Token_groupClaimValue: boolean =
                            await (async () => {
                                const { projects } = await onyxiaApi.getUserAndProjects();

                                const KEY = "onyxia:s3:projects-hash";

                                const hash = fnv1aHashToHex(JSON.stringify(projects));

                                if (
                                    !oidc_s3.isNewBrowserSession &&
                                    sessionStorage.getItem(KEY) === hash
                                ) {
                                    return false;
                                }

                                sessionStorage.setItem(KEY, hash);
                                return true;
                            })();

                        const doClearCachedS3Token_s3BookmarkClaimValue: boolean =
                            (() => {
                                const admin_bookmarks = selectors
                                    .s3Profiles(getState())
                                    .filter(
                                        s3Profile =>
                                            s3Profile.origin ===
                                            "onyxia instance config (setup by admin)"
                                    )
                                    .map(s3Profile => s3Profile.bookmarks)
                                    .flat()
                                    .filter(bookmark => bookmark.isReadonly);

                                const KEY = "onyxia:s3:resolvedAdminBookmarks-hash";

                                const hash = fnv1aHashToHex(
                                    JSON.stringify(admin_bookmarks)
                                );

                                if (
                                    !oidc_s3.isNewBrowserSession &&
                                    sessionStorage.getItem(KEY) === hash
                                ) {
                                    return false;
                                }

                                sessionStorage.setItem(KEY, hash);
                                return true;
                            })();

                        return {
                            oidc: oidc_s3,
                            doClearCachedS3Token:
                                doClearCachedS3Token_groupClaimValue ||
                                doClearCachedS3Token_s3BookmarkClaimValue
                        };
                    }
                );
            })();

            globalContext.prS3ClientByCacheKey.set(cacheKey, prS3Client);

            return prS3Client;
        },
    getAmbientS3ProfileAndClient:
        () =>
        async (
            ...args
        ): Promise<undefined | { s3Client: S3Client; s3Profile: S3Profile }> => {
            const [dispatch, getState] = args;

            const s3Profile = selectors.ambientS3Profile(getState());

            if (s3Profile === undefined) {
                return undefined;
            }

            const s3Client = await dispatch(
                protectedThunks.getS3Client({
                    profileName: s3Profile.profileName
                })
            );

            return { s3Client, s3Profile };
        },
    createOrUpdateS3Profile:
        (params: { s3Profile_vault: projectManagement.ProjectConfigs.S3Profile }) =>
        async (...args) => {
            const { s3Profile_vault } = params;

            const [dispatch, getState] = args;

            const s3Profiles_vault = structuredClone(
                projectManagement.protectedSelectors.projectConfigs(getState()).s3Profiles
            );

            const i = s3Profiles_vault.findIndex(
                s3Profile_vault_i =>
                    s3Profile_vault_i.creationTime === s3Profile_vault.creationTime
            );

            if (i === -1) {
                s3Profiles_vault.push(s3Profile_vault);
            } else {
                s3Profiles_vault[i] = s3Profile_vault;
            }

            assert(
                s3Profiles_vault
                    .map(s3Profile => s3Profile.profileName)
                    .reduce(...removeDuplicates<string>()).length ===
                    s3Profiles_vault.length
            );

            await dispatch(
                projectManagement.protectedThunks.updateConfigValue({
                    key: "s3Profiles",
                    value: s3Profiles_vault
                })
            );
        },
    createS3SubProfile:
        (params: { s3SubProfile_vault: projectManagement.ProjectConfigs.S3SubProfile }) =>
        async (...args) => {
            const { s3SubProfile_vault } = params;

            const [dispatch, getState] = args;

            assert(
                selectors
                    .s3Profiles(getState())
                    .find(
                        s3Profile =>
                            s3Profile.profileName === s3SubProfile_vault.profileName
                    ) === undefined
            );

            const s3SubProfiles_vault = structuredClone(
                projectManagement.protectedSelectors.projectConfigs(getState())
                    .s3SubProfiles
            );

            s3SubProfiles_vault.push(s3SubProfile_vault);

            await dispatch(
                projectManagement.protectedThunks.updateConfigValue({
                    key: "s3SubProfiles",
                    value: s3SubProfiles_vault
                })
            );
        },
    updateS3SubProfile:
        (params: {
            s3SubProfile_vault: Omit<
                projectManagement.ProjectConfigs.S3SubProfile,
                "creationTime" | "parentProfileName"
            >;
        }) =>
        async (...args) => {
            const { s3SubProfile_vault } = params;

            const [dispatch, getState] = args;

            const s3SubProfiles_vault = structuredClone(
                projectManagement.protectedSelectors.projectConfigs(getState())
                    .s3SubProfiles
            );

            const index = s3SubProfiles_vault.findIndex(
                ({ profileName }) => profileName === s3SubProfile_vault.profileName
            );

            assert(index !== -1);

            const s3SubProfile_vault_current = s3SubProfiles_vault[index];

            s3SubProfiles_vault[index] = {
                ...s3SubProfile_vault,
                creationTime: s3SubProfile_vault_current.creationTime,
                parentProfileName: s3SubProfile_vault_current.parentProfileName
            };

            await dispatch(
                projectManagement.protectedThunks.updateConfigValue({
                    key: "s3SubProfiles",
                    value: s3SubProfiles_vault
                })
            );
        },
    deleteS3Profile:
        (params: { profileName: string }) =>
        async (...args) => {
            const { profileName } = params;

            const [dispatch, getState] = args;

            delete_sub_profile: {
                const s3SubProfiles_vault = structuredClone(
                    projectManagement.protectedSelectors.projectConfigs(getState())
                        .s3SubProfiles
                );

                const i = s3SubProfiles_vault.findIndex(
                    s3SubProfile => s3SubProfile.profileName === profileName
                );

                if (i === -1) {
                    break delete_sub_profile;
                }

                s3SubProfiles_vault.splice(i, 1);

                await dispatch(
                    projectManagement.protectedThunks.updateConfigValue({
                        key: "s3SubProfiles",
                        value: s3SubProfiles_vault
                    })
                );

                // NOTE: Remove the bookmarks the user added to this sub profile so they
                // don't reappear on a future sub profile with the same name.
                {
                    const { s3BookmarksStr } =
                        userConfigs.selectors.userConfigs(getState());

                    if (s3BookmarksStr !== null) {
                        const userConfigs_s3Bookmarks = parseUserConfigsS3BookmarksStr({
                            userConfigs_s3BookmarksStr: s3BookmarksStr
                        });

                        const userConfigs_s3Bookmarks_new =
                            userConfigs_s3Bookmarks.filter(
                                bookmark => bookmark.profileName !== profileName
                            );

                        if (
                            userConfigs_s3Bookmarks_new.length !==
                            userConfigs_s3Bookmarks.length
                        ) {
                            await dispatch(
                                userConfigs.thunks.changeValue({
                                    key: "s3BookmarksStr",
                                    value: serializeUserConfigsS3Bookmarks({
                                        userConfigs_s3Bookmarks:
                                            userConfigs_s3Bookmarks_new
                                    })
                                })
                            );
                        }
                    }
                }

                return;
            }

            const s3Profiles_vault = structuredClone(
                projectManagement.protectedSelectors.projectConfigs(getState()).s3Profiles
            );

            const i = s3Profiles_vault.findIndex(
                s3Profile => s3Profile.profileName === profileName
            );

            assert(i !== -1);

            s3Profiles_vault.splice(i, 1);

            await dispatch(
                projectManagement.protectedThunks.updateConfigValue({
                    key: "s3Profiles",
                    value: s3Profiles_vault
                })
            );
        },
    createDeleteOrUpdateBookmark:
        (params: {
            profileName: string;
            s3Uri: S3Uri;
            action:
                | {
                      type: "create or update";
                      displayName: string | undefined;
                  }
                | {
                      type: "delete";
                  };
        }) =>
        async (...args) => {
            const { profileName, s3Uri, action } = params;

            const [dispatch, getState] = args;

            const s3Profiles = selectors.s3Profiles(getState());

            const s3Profile = s3Profiles.find(
                s3Profile => s3Profile.profileName === profileName
            );

            assert(s3Profile !== undefined);

            switch (s3Profile.origin) {
                case "created by user (or group project member)":
                    {
                        const s3Profiles_vault = structuredClone(
                            projectManagement.protectedSelectors.projectConfigs(
                                getState()
                            ).s3Profiles
                        );

                        const s3Profile_vault = s3Profiles_vault.find(
                            s3Profile_i =>
                                s3Profile_i.creationTime === s3Profile.creationTime
                        );

                        assert(s3Profile_vault !== undefined);

                        s3Profile_vault.bookmarks ??= [];

                        const index = s3Profile_vault.bookmarks.findIndex(bookmark =>
                            same(bookmark.s3Uri, s3Uri)
                        );

                        switch (action.type) {
                            case "create or update":
                                {
                                    const bookmark_new = {
                                        displayName: action.displayName,
                                        s3Uri
                                    };

                                    if (index === -1) {
                                        s3Profile_vault.bookmarks.push(bookmark_new);
                                    } else {
                                        s3Profile_vault.bookmarks[index] = bookmark_new;
                                    }
                                }
                                break;
                            case "delete":
                                {
                                    assert(index !== -1);

                                    s3Profile_vault.bookmarks.splice(index, 1);
                                }
                                break;
                        }

                        await dispatch(
                            projectManagement.protectedThunks.updateConfigValue({
                                key: "s3Profiles",
                                value: s3Profiles_vault
                            })
                        );
                    }
                    break;
                case "onyxia instance config (setup by admin)":
                case "sub profile created by user (or group project member)":
                    {
                        const { s3BookmarksStr } =
                            userConfigs.selectors.userConfigs(getState());

                        const userConfigs_s3Bookmarks =
                            s3BookmarksStr === null
                                ? []
                                : parseUserConfigsS3BookmarksStr({
                                      userConfigs_s3BookmarksStr: s3BookmarksStr
                                  });

                        const index = userConfigs_s3Bookmarks.findIndex(
                            entry =>
                                entry.profileName === s3Profile.profileName &&
                                same(entry.s3Uri, s3Uri)
                        );

                        switch (action.type) {
                            case "create or update":
                                {
                                    const bookmark_new = {
                                        profileName: s3Profile.profileName,
                                        displayName: action.displayName,
                                        s3Uri
                                    };

                                    if (index === -1) {
                                        userConfigs_s3Bookmarks.push(bookmark_new);
                                    } else {
                                        userConfigs_s3Bookmarks[index] = bookmark_new;
                                    }
                                }
                                break;
                            case "delete":
                                {
                                    assert(index !== -1);

                                    userConfigs_s3Bookmarks.splice(index, 1);
                                }
                                break;
                        }

                        await dispatch(
                            userConfigs.thunks.changeValue({
                                key: "s3BookmarksStr",
                                value: serializeUserConfigsS3Bookmarks({
                                    userConfigs_s3Bookmarks
                                })
                            })
                        );
                    }
                    break;
            }
        },
    changeAmbientProfile:
        (params: { profileName: string }) =>
        (...args) => {
            const { profileName } = params;

            const [dispatch, getState] = args;

            const s3Profiles = selectors.s3Profiles(getState());

            const doesProfileExist =
                s3Profiles.find(s3Profile => s3Profile.profileName === profileName) !==
                undefined;

            if (!doesProfileExist) {
                return { doesProfileExist };
            }

            dispatch(actions.ambientProfileChanged({ profileName }));

            return { doesProfileExist };
        },
    initialize:
        () =>
        async (...args) => {
            const [dispatch, , { onyxiaApi, s3Config, oidc }] = args;

            if (!oidc.isUserLoggedIn) {
                dispatch(
                    actions.initialized({
                        decodedIdTokens: undefined
                    })
                );
                return;
            }

            const getDecodedIdToken = async (params: {
                oidcParams_partial: OidcParams_Partial;
            }) => {
                const { oidcParams_partial } = params;

                const { getChildOidcClient } = await import("core/adapters/oidc");

                const { oidcParams } = await onyxiaApi.getAvailableRegionsAndOidcParams();

                assert(oidcParams !== undefined);

                const oidc = await getChildOidcClient({
                    oidcParams_root: oidcParams,
                    oidcParams_override: oidcParams_partial,
                    disableDPoP: true
                });

                const { idTokenClaims } = await oidc.getTokens();

                return idTokenClaims;
            };

            const oidcParams_arr = s3Config.entries
                .map(entry => entry.sts?.oidcParams)
                .filter(oidcParams => oidcParams !== undefined)
                .reduce(...removeDuplicates<OidcParams_Partial>(same));

            const decodedIdTokens: State["decodedIdTokens"] = await Promise.all(
                oidcParams_arr.map(async oidcParams => ({
                    oidcParams,
                    decodedIdToken: await getDecodedIdToken({
                        oidcParams_partial: oidcParams
                    })
                }))
            );

            dispatch(
                actions.initialized({
                    decodedIdTokens
                })
            );
        }
} satisfies Thunks;

export const thunks = {} satisfies Thunks;
