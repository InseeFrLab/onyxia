import type { State as RootState } from "core/bootstrap";
import { name } from "./state";
import { createSelector } from "clean-architecture";
import {
    getCodeSnippet,
    technologies,
    type CodeSnippet,
    type Technology
} from "./decoupledLogic/codeSnippets";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import { assert } from "tsafe";
import { stringifyS3Uri } from "core/tools/S3Uri";
import type { LocalizedString } from "core/ports/OnyxiaApi";

const state = (rootState: RootState) => rootState[name];

export type MainView = {
    availableProfileNames: string[];
    profileName: string;
    endpointUrl: string;
    defaultRegion: string | undefined;
    isEditable: boolean;
    isDeletable: boolean;
    canCreateSubProfile: boolean;
    subProfileGrants:
        | {
              parentProfileName: string;
              grants: {
                  s3UriStr: string;
                  displayName: LocalizedString | undefined;
                  access: "read" | "read-write";
              }[];
          }
        | undefined;
    availableTechnologies: readonly Technology[];
    technology: Technology;
    codeSnippet: CodeSnippet;
    accessCredentials:
        | {
              areTokensBeingRenewed: boolean;
              areTokensRenewable: boolean;
              accessKeyId: string;
              secretAccessKey: string;
              sessionToken: string | undefined;
              expirationTime: number | undefined;
          }
        | undefined;
};

const mainView = createSelector(
    state,
    s3ProfilesManagement.selectors.ambientS3Profile,
    createSelector(s3ProfilesManagement.selectors.s3Profiles, s3Profiles =>
        s3Profiles.map(s3Profile => s3Profile.profileName)
    ),
    (state, s3Profile, availableProfileNames): MainView => {
        assert(s3Profile !== undefined);

        return {
            availableProfileNames,
            profileName: s3Profile.profileName,
            endpointUrl: s3Profile.paramsOfCreateS3Client.url,
            defaultRegion: s3Profile.paramsOfCreateS3Client.region,
            isEditable: s3Profile.origin === "created by user (or group project member)",
            isDeletable: (() => {
                switch (s3Profile.origin) {
                    case "created by user (or group project member)":
                    case "sub profile created by user (or group project member)":
                        return true;
                    case "onyxia instance config (setup by admin)":
                        return false;
                }
            })(),
            canCreateSubProfile:
                s3Profile.origin === "onyxia instance config (setup by admin)" &&
                s3Profile.paramsOfCreateS3Client.isStsEnabled,
            subProfileGrants:
                s3Profile.origin ===
                "sub profile created by user (or group project member)"
                    ? {
                          parentProfileName: s3Profile.parentProfileName,
                          grants: s3Profile.grants.map(
                              ({ s3Uri, displayName, access }) => ({
                                  s3UriStr: stringifyS3Uri(s3Uri),
                                  displayName,
                                  access
                              })
                          )
                      }
                    : undefined,
            availableTechnologies: technologies,
            accessCredentials:
                state.accessCredentials === undefined
                    ? undefined
                    : {
                          ...state.accessCredentials,
                          areTokensRenewable:
                              s3Profile.paramsOfCreateS3Client.isStsEnabled
                      },
            technology: state.technology,
            codeSnippet: getCodeSnippet({
                accessCredentials: state.accessCredentials,
                defaultRegion: s3Profile.paramsOfCreateS3Client.region,
                endpointUrl: s3Profile.paramsOfCreateS3Client.url,
                profileName: s3Profile.profileName,
                technology: state.technology
            })
        };
    }
);

export const selectors = { mainView };

export const privateSelectors = {
    areTokensBeingRenewed: createSelector(
        state,
        state =>
            state.accessCredentials !== undefined &&
            state.accessCredentials.areTokensBeingRenewed
    )
};
