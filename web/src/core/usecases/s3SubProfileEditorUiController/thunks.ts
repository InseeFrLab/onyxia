import type { Thunks } from "core/bootstrap";
import { actions, name, type Access, type State } from "./state";
import { privateSelectors } from "./selectors";
import { assert } from "tsafe/assert";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import { same } from "evt/tools/inDepth/same";
import { parseS3Uri, stringifyS3Uri, type S3Uri } from "core/tools/S3Uri";
import { parseFolderS3UriInput } from "./decoupledLogic/parseFolderS3UriInput";

export const thunks = {
    /**
     * create: derive a sub profile from the ambient profile (an admin STS profile).
     * edit: edit the ambient profile (a sub profile).
     */
    load:
        (params: { mode: "create" | "edit" }) =>
        async (...args) => {
            const { mode } = params;

            const [dispatch, getState] = args;

            const s3Profile_ambient =
                s3ProfilesManagement.selectors.ambientS3Profile(getState());

            assert(s3Profile_ambient !== undefined);

            const s3Profile_sub = (() => {
                switch (mode) {
                    case "create":
                        return undefined;
                    case "edit":
                        assert(
                            s3Profile_ambient.origin ===
                                "sub profile created by user (or group project member)"
                        );
                        return s3Profile_ambient;
                }
            })();

            const s3Profile_parent = (() => {
                if (s3Profile_sub === undefined) {
                    return s3Profile_ambient;
                }

                const s3Profile_parent = s3ProfilesManagement.selectors
                    .s3Profiles(getState())
                    .find(
                        s3Profile =>
                            s3Profile.profileName === s3Profile_sub.parentProfileName
                    );

                assert(s3Profile_parent !== undefined);

                return s3Profile_parent;
            })();

            assert(s3Profile_parent.origin === "onyxia instance config (setup by admin)");
            assert(s3Profile_parent.paramsOfCreateS3Client.isStsEnabled);

            const suggestions: State.Suggestion[] = [];

            for (const { s3Uri, displayName } of s3Profile_parent.bookmarks) {
                if (suggestions.some(suggestion => same(suggestion.s3Uri, s3Uri))) {
                    continue;
                }

                suggestions.push({ s3Uri, displayName });
            }

            dispatch(
                actions.loaded({
                    mode,
                    parentProfileName: s3Profile_parent.profileName,
                    profileName: s3Profile_sub?.profileName ?? "",
                    grants: (s3Profile_sub?.grants ?? []).map(grant => ({
                        ...grant,
                        parentAccess: "checking"
                    })),
                    canReadEverything: s3Profile_sub?.canReadEverything ?? false,
                    customPolicyJson: s3Profile_sub?.customPolicyJson,
                    newGrantInput: "",
                    suggestions
                })
            );

            for (const { s3Uri } of getState()[name].grants) {
                dispatch(privateThunks.checkParentAccess({ s3Uri }));
            }
        },
    changeProfileName:
        (params: { profileName: string }) =>
        (...args) => {
            const { profileName } = params;
            const [dispatch] = args;
            dispatch(actions.profileNameChanged({ profileName }));
        },
    changeNewGrantInput:
        (params: { value: string }) =>
        (...args) => {
            const { value } = params;
            const [dispatch] = args;
            dispatch(actions.newGrantInputChanged({ value }));
        },
    /** Add the location being typed, or the given one (picked or suggested) */
    addGrant:
        (params: { s3UriStr: string | undefined }) =>
        async (...args) => {
            const [dispatch, getState] = args;

            const state = getState()[name];

            const s3Uri = parseFolderS3UriInput(params.s3UriStr ?? state.newGrantInput);

            if (s3Uri === undefined) {
                return;
            }

            if (state.grants.some(grant => same(grant.s3Uri, s3Uri))) {
                return;
            }

            dispatch(
                actions.grantAdded({
                    grant: {
                        s3Uri,
                        displayName: state.suggestions.find(suggestion =>
                            same(suggestion.s3Uri, s3Uri)
                        )?.displayName,
                        access: "read",
                        parentAccess: "checking"
                    }
                })
            );

            await dispatch(privateThunks.checkParentAccess({ s3Uri }));
        },
    removeGrant:
        (params: { grantIndex: number }) =>
        (...args) => {
            const { grantIndex } = params;
            const [dispatch] = args;
            dispatch(actions.grantRemoved({ grantIndex }));
        },
    changeGrantAccess:
        (params: { grantIndex: number; access: Access }) =>
        (...args) => {
            const { grantIndex, access } = params;
            const [dispatch] = args;
            dispatch(actions.grantAccessChanged({ grantIndex, access }));
        },
    changeCanReadEverything:
        (params: { canReadEverything: boolean }) =>
        (...args) => {
            const { canReadEverything } = params;
            const [dispatch] = args;
            dispatch(actions.canReadEverythingChanged({ canReadEverything }));
        },
    /** Pass undefined to go back to the policy generated from the grants */
    changeCustomPolicyJson:
        (params: { customPolicyJson: string | undefined }) =>
        (...args) => {
            const { customPolicyJson } = params;
            const [dispatch] = args;
            dispatch(actions.customPolicyJsonChanged({ customPolicyJson }));
        },
    /** For the folder picker, browses with the permissions of the parent profile */
    listSubFolders:
        (params: { s3UriStr: string }) =>
        async (
            ...args
        ): Promise<{ isSuccess: true; s3UriStrs: string[] } | { isSuccess: false }> => {
            const { s3UriStr } = params;

            const [dispatch, getState] = args;

            const s3Client = await dispatch(
                s3ProfilesManagement.protectedThunks.getS3Client({
                    profileName: getState()[name].parentProfileName
                })
            );

            const result = await s3Client.listObjects({
                s3Uri: parseS3Uri({ value: s3UriStr, delimiter: "/" })
            });

            if (!result.isSuccess) {
                return { isSuccess: false };
            }

            return {
                isSuccess: true,
                s3UriStrs: result.prefixes.map(stringifyS3Uri)
            };
        },
    submit:
        () =>
        async (...args) => {
            const [dispatch, getState] = args;

            const s3SubProfile_vault =
                privateSelectors.submittableS3SubProfile_vault(getState());

            assert(s3SubProfile_vault !== undefined);

            switch (getState()[name].mode) {
                case "create":
                    await dispatch(
                        s3ProfilesManagement.protectedThunks.createS3SubProfile({
                            s3SubProfile_vault: {
                                ...s3SubProfile_vault,
                                creationTime: Date.now()
                            }
                        })
                    );

                    dispatch(
                        s3ProfilesManagement.protectedThunks.changeAmbientProfile({
                            profileName: s3SubProfile_vault.profileName
                        })
                    );
                    break;
                case "edit":
                    await dispatch(
                        s3ProfilesManagement.protectedThunks.updateS3SubProfile({
                            s3SubProfile_vault
                        })
                    );
                    break;
            }
        }
} satisfies Thunks;

const privateThunks = {
    /**
     * A grant on a location the parent profile can't access has no effect
     * (the session policy can only restrict), so we warn the user.
     */
    checkParentAccess:
        (params: { s3Uri: S3Uri }) =>
        async (...args) => {
            const { s3Uri } = params;

            const [dispatch, getState] = args;

            const s3Client = await dispatch(
                s3ProfilesManagement.protectedThunks.getS3Client({
                    profileName: getState()[name].parentProfileName
                })
            );

            const result = await s3Client.listObjects({ s3Uri });

            dispatch(
                actions.parentAccessChecked({
                    s3Uri,
                    parentAccess: result.isSuccess ? "accessible" : "not accessible"
                })
            );
        }
} satisfies Thunks;
