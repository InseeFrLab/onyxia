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
import * as userConfigs from "core/usecases/userConfigs";
import { getRootContext } from "core/rootContext";
import { assert } from "tsafe";
import { stringifyS3Uri } from "core/tools/S3Uri";
import type { LocalizedString } from "core/ports/OnyxiaApi";

const state = (rootState: RootState) => rootState[name];

/** Sub profiles can only be created and edited in beta mode (still used and deleted otherwise) */
const isBetaModeEnabled = (rootState: RootState): boolean => {
    const { oidc } = getRootContext();

    if (!oidc.isUserLoggedIn) {
        return false;
    }

    return userConfigs.selectors.userConfigs(rootState).isBetaModeEnabled;
};

export type MainView = {
    availableProfileNames: string[];
    profileName: string;
    endpointUrl: string;
    defaultRegion: string | undefined;
    isEditable: boolean;
    isSubProfile: boolean;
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
              canReadEverything: boolean;
              /** Pretty printed */
              customPolicyJson: string | undefined;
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
    isBetaModeEnabled,
    (state, s3Profile, availableProfileNames, isBetaModeEnabled): MainView => {
        assert(s3Profile !== undefined);

        return {
            availableProfileNames,
            profileName: s3Profile.profileName,
            endpointUrl: s3Profile.paramsOfCreateS3Client.url,
            defaultRegion: s3Profile.paramsOfCreateS3Client.region,
            isEditable: (() => {
                switch (s3Profile.origin) {
                    case "created by user (or group project member)":
                        return true;
                    case "sub profile created by user (or group project member)":
                        return isBetaModeEnabled;
                    case "onyxia instance config (setup by admin)":
                        return false;
                }
            })(),
            isSubProfile:
                s3Profile.origin ===
                "sub profile created by user (or group project member)",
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
                isBetaModeEnabled &&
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
                          ),
                          canReadEverything: s3Profile.canReadEverything,
                          customPolicyJson:
                              s3Profile.customPolicyJson === undefined
                                  ? undefined
                                  : prettyPrintJson(s3Profile.customPolicyJson)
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

function prettyPrintJson(json: string): string {
    try {
        return JSON.stringify(JSON.parse(json), null, 2);
    } catch {
        return json;
    }
}
