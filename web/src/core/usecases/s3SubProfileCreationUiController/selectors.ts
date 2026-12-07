import type { State as RootState } from "core/bootstrap";
import { createSelector } from "clean-architecture";
import { name, type Access } from "./state";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import type { ProjectConfigs } from "core/usecases/projectManagement";
import { stringifyS3Uri } from "core/tools/S3Uri";
import type { LocalizedString } from "core/ports/OnyxiaApi";
import {
    buildSessionPolicy,
    SESSION_POLICY_MAX_LENGTH
} from "core/usecases/s3ProfilesManagement/decoupledLogic/buildSessionPolicy";

const state = (rootState: RootState) => rootState[name];

const profileName_trimmed = createSelector(state, state => state.profileName.trim());

const profileNameError = createSelector(
    profileName_trimmed,
    s3ProfilesManagement.selectors.s3Profiles,
    (
        profileName,
        s3Profiles
    ): "is required" | "profile name already used" | undefined => {
        if (profileName === "") {
            return "is required";
        }

        if (s3Profiles.some(s3Profile => s3Profile.profileName === profileName)) {
            return "profile name already used";
        }

        return undefined;
    }
);

const grants = createSelector(
    createSelector(state, state => state.candidates),
    (candidates): ProjectConfigs.S3SubProfile.Grant[] =>
        candidates
            .map(({ s3Uri, displayName, access }) =>
                access === "none" ? [] : [{ s3Uri, displayName, access }]
            )
            .flat()
);

const grantsError = createSelector(
    grants,
    (grants): "no location selected" | "too many locations" | undefined => {
        if (grants.length === 0) {
            return "no location selected";
        }

        if (buildSessionPolicy({ grants }).length > SESSION_POLICY_MAX_LENGTH) {
            return "too many locations";
        }

        return undefined;
    }
);

const submittableS3SubProfile_vault = createSelector(
    state,
    profileName_trimmed,
    profileNameError,
    grants,
    grantsError,
    (
        state,
        profileName,
        profileNameError,
        grants,
        grantsError
    ): Omit<ProjectConfigs.S3SubProfile, "creationTime"> | undefined => {
        if (profileNameError !== undefined || grantsError !== undefined) {
            return undefined;
        }

        return {
            profileName,
            parentProfileName: state.parentProfileName,
            grants
        };
    }
);

export type MainView = {
    parentProfileName: string;
    profileName: string;
    profileNameError: "is required" | "profile name already used" | undefined;
    locations: {
        s3UriStr: string;
        displayName: LocalizedString | undefined;
        access: Access;
    }[];
    locationsError: "no location selected" | "too many locations" | undefined;
    isFormSubmittable: boolean;
};

const main = createSelector(
    state,
    profileNameError,
    grantsError,
    submittableS3SubProfile_vault,
    (state, profileNameError, grantsError, submittableS3SubProfile_vault): MainView => ({
        parentProfileName: state.parentProfileName,
        profileName: state.profileName,
        profileNameError,
        locations: state.candidates.map(({ s3Uri, displayName, access }) => ({
            s3UriStr: stringifyS3Uri(s3Uri),
            displayName,
            access
        })),
        locationsError: grantsError,
        isFormSubmittable: submittableS3SubProfile_vault !== undefined
    })
);

export const selectors = { main };

export const privateSelectors = { submittableS3SubProfile_vault };
