import type { State as RootState } from "core/bootstrap";
import { createSelector } from "clean-architecture";
import { name, type Access, type ParentAccess } from "./state";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import type { ProjectConfigs } from "core/usecases/projectManagement";
import { stringifyS3Uri } from "core/tools/S3Uri";
import { same } from "evt/tools/inDepth/same";
import type { LocalizedString } from "core/ports/OnyxiaApi";
import {
    buildSessionPolicy,
    getCustomPolicyJsonError,
    getSubProfileSessionPolicy,
    SESSION_POLICY_MAX_LENGTH
} from "core/usecases/s3ProfilesManagement/decoupledLogic/buildSessionPolicy";
import { parseFolderS3UriInput } from "./decoupledLogic/parseFolderS3UriInput";

const state = (rootState: RootState) => rootState[name];

export type ProfileNameError = "is required" | "profile name already used";

export type PolicyError =
    | "no permission"
    | "invalid json"
    | "missing statement"
    | "policy too long";

export type NewGrantError = "invalid location" | "location already added";

const profileName_trimmed = createSelector(state, state => state.profileName.trim());

const profileNameError = createSelector(
    state,
    profileName_trimmed,
    s3ProfilesManagement.selectors.s3Profiles,
    (state, profileName, s3Profiles): ProfileNameError | undefined => {
        if (state.mode === "edit") {
            return undefined;
        }

        if (profileName === "") {
            return "is required";
        }

        if (s3Profiles.some(s3Profile => s3Profile.profileName === profileName)) {
            return "profile name already used";
        }

        return undefined;
    }
);

const grants_vault = createSelector(
    createSelector(state, state => state.grants),
    (grants): ProjectConfigs.S3SubProfile.Grant[] =>
        grants.map(({ s3Uri, displayName, access }) => ({ s3Uri, displayName, access }))
);

const sessionPolicy = createSelector(state, grants_vault, (state, grants) =>
    getSubProfileSessionPolicy({
        grants,
        canReadEverything: state.canReadEverything,
        customPolicyJson: state.customPolicyJson
    })
);

const policyError = createSelector(
    state,
    grants_vault,
    sessionPolicy,
    (state, grants, sessionPolicy): PolicyError | undefined => {
        if (state.customPolicyJson === undefined) {
            if (grants.length === 0 && !state.canReadEverything) {
                return "no permission";
            }
        } else {
            const error = getCustomPolicyJsonError(state.customPolicyJson);

            if (error !== undefined) {
                return error;
            }
        }

        if (sessionPolicy.length > SESSION_POLICY_MAX_LENGTH) {
            return "policy too long";
        }

        return undefined;
    }
);

const newGrant_s3Uri = createSelector(state, state =>
    parseFolderS3UriInput(state.newGrantInput)
);

const newGrantError = createSelector(
    state,
    newGrant_s3Uri,
    (state, s3Uri): NewGrantError | undefined => {
        if (state.newGrantInput.trim() === "") {
            return undefined;
        }

        if (s3Uri === undefined) {
            return "invalid location";
        }

        if (state.grants.some(grant => same(grant.s3Uri, s3Uri))) {
            return "location already added";
        }

        return undefined;
    }
);

const submittableS3SubProfile_vault = createSelector(
    state,
    profileName_trimmed,
    profileNameError,
    grants_vault,
    policyError,
    (
        state,
        profileName,
        profileNameError,
        grants,
        policyError
    ): Omit<ProjectConfigs.S3SubProfile, "creationTime"> | undefined => {
        if (profileNameError !== undefined || policyError !== undefined) {
            return undefined;
        }

        return {
            profileName,
            parentProfileName: state.parentProfileName,
            grants,
            canReadEverything: state.canReadEverything,
            customPolicyJson: state.customPolicyJson
        };
    }
);

export type MainView = {
    mode: "create" | "edit";
    parentProfileName: string;
    profileName: string;
    profileNameError: ProfileNameError | undefined;
    grants: {
        s3UriStr: string;
        displayName: LocalizedString | undefined;
        access: Access;
        parentAccess: ParentAccess;
    }[];
    canReadEverything: boolean;
    isCustomPolicy: boolean;
    /** The custom policy, or the one generated from the grants (pretty printed) */
    policyJson: string;
    policyLength: number;
    policyMaxLength: number;
    policyError: PolicyError | undefined;
    newGrant: {
        value: string;
        error: NewGrantError | undefined;
        isAddable: boolean;
    };
    suggestions: {
        s3UriStr: string;
        displayName: LocalizedString | undefined;
    }[];
    isFormSubmittable: boolean;
};

const main = createSelector(
    state,
    profileNameError,
    grants_vault,
    sessionPolicy,
    policyError,
    newGrant_s3Uri,
    newGrantError,
    submittableS3SubProfile_vault,
    (
        state,
        profileNameError,
        grants,
        sessionPolicy,
        policyError,
        newGrant_s3Uri,
        newGrantError,
        submittableS3SubProfile_vault
    ): MainView => ({
        mode: state.mode,
        parentProfileName: state.parentProfileName,
        profileName: state.profileName,
        profileNameError,
        grants: state.grants.map(({ s3Uri, displayName, access, parentAccess }) => ({
            s3UriStr: stringifyS3Uri(s3Uri),
            displayName,
            access,
            parentAccess
        })),
        canReadEverything: state.canReadEverything,
        isCustomPolicy: state.customPolicyJson !== undefined,
        policyJson:
            state.customPolicyJson ??
            JSON.stringify(
                JSON.parse(
                    buildSessionPolicy({
                        grants,
                        canReadEverything: state.canReadEverything
                    })
                ),
                null,
                2
            ),
        policyLength: sessionPolicy.length,
        policyMaxLength: SESSION_POLICY_MAX_LENGTH,
        policyError,
        newGrant: {
            value: state.newGrantInput,
            error: newGrantError,
            isAddable: newGrant_s3Uri !== undefined && newGrantError === undefined
        },
        suggestions: state.suggestions
            .filter(({ s3Uri }) => !state.grants.some(grant => same(grant.s3Uri, s3Uri)))
            .map(({ s3Uri, displayName }) => ({
                s3UriStr: stringifyS3Uri(s3Uri),
                displayName
            })),
        isFormSubmittable: submittableS3SubProfile_vault !== undefined
    })
);

export const selectors = { main };

export const privateSelectors = { submittableS3SubProfile_vault };
