import type { Thunks } from "core/bootstrap";
import { assert, type Equals, is } from "tsafe/assert";
import * as aiProvidersManagements from "core/usecases/aiProvidersManagements";
import * as gitAccountUiController from "core/usecases/gitAccountUiController";
import * as gitForgesManagement from "core/usecases/gitForgesManagement";
import { emptyAiContext } from "core/usecases/aiProvidersManagements/decoupledLogic";
import {
    collectServiceCredentialsMarkers,
    replaceServiceCredentialsMarkers
} from "core/usecases/gitForgesManagement/decoupledLogic/serviceCredentialsMarkers";
import * as deploymentRegionManagement from "core/usecases/deploymentRegionManagement";
import * as projectManagement from "core/usecases/projectManagement";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import * as userProfileForm from "core/usecases/userProfileForm";
import { parseUrl } from "core/tools/parseUrl";
import * as secretExplorer from "../secretExplorer";
import { actions } from "./state";
import { generateRandomPassword } from "core/tools/generateRandomPassword";
import { protectedSelectors, privateSelectors } from "./selectors";
import { Evt } from "evt";
import type { StringifyableAtomic, Stringifyable } from "core/tools/Stringifyable";
import type { XOnyxiaContext, JSONSchema } from "core/ports/OnyxiaApi";
import type { GitForgesConfig } from "core/ports/OnyxiaApi/GitForgesConfig";
import { createUsecaseContextApi } from "clean-architecture";
import {
    computeHelmValues,
    coerceHelmValuesPatch,
    type FormFieldValue
} from "./decoupledLogic";
import { computeRootForm } from "./decoupledLogic";
import type { DeepPartial } from "core/tools/DeepPartial";
import { stringifyS3Uri } from "core/tools/S3Uri";

type RestorableServiceConfig = projectManagement.ProjectConfigs.RestorableServiceConfig;

type RestorableServiceConfigLike = {
    catalogId: string;
    chartName: string;
    chartVersion: string | undefined;
    friendlyName: string | undefined;
    isShared: boolean | undefined;
    s3ProfileName: string | undefined;
    helmValuesPatch:
        | {
              path: (string | number)[];
              value: StringifyableAtomic | undefined;
          }[]
        | undefined;
    // NOTE: When defined, the launcher is in "upgrade" mode for this release.
    helmReleaseName: string | undefined;
};

{
    type Got = RestorableServiceConfigLike;
    type Expected = {
        [Key in keyof RestorableServiceConfig]: Key extends "chartName"
            ? RestorableServiceConfig[Key]
            : Key extends "catalogId"
              ? RestorableServiceConfig[Key]
              : RestorableServiceConfig[Key] | undefined;
    } & {
        helmReleaseName: string | undefined;
    };

    assert<Equals<Got, Expected>>;
}

export const thunks = {
    initialize:
        (params: {
            restorableConfig: RestorableServiceConfigLike;
            autoLaunch: boolean;
        }) =>
        (...args): { cleanup: () => void } => {
            const [dispatch, getState, rootContext] = args;
            const { onyxiaApi, evtAction } = rootContext;

            // NOTE: To check after every async operation, if true, stop everything.
            let getIsCanceled: () => boolean;
            // NOTE: This is for enabling the UI to cancel initialization.
            let cleanup: () => void;

            // NOTE: All this plumbing is to make the initialization process cancellable
            // and to make sure that if initialize is called multiple times each new call
            // cancels the previous ones.
            {
                let evtCleanupInitialize: Evt<void>;

                if (getIsContextSet(rootContext)) {
                    evtCleanupInitialize = getContext(rootContext).evtCleanupInitialize;
                    evtCleanupInitialize.post();
                } else {
                    evtCleanupInitialize = Evt.create();
                    setContext(rootContext, {
                        evtCleanupInitialize,
                        doInjectPersonalInfos: false,
                        reComputeHelmValues: () => {
                            assert(false, "premature call");
                        }
                    });
                }

                const ctx = Evt.newCtx();

                evtCleanupInitialize.attachOnce(() => ctx.done());

                ctx.evtDoneOrAborted.attachOnce(() =>
                    dispatch(actions.resetToNotInitialized())
                );

                evtAction.attachOnce(
                    event =>
                        event.usecaseName === "projectManagement" &&
                        event.actionName === "projectChanged",
                    ctx,
                    () => {
                        dispatch(
                            thunks.initialize({
                                ...params,
                                autoLaunch: false
                            })
                        );
                    }
                );

                cleanup = () => {
                    evtCleanupInitialize.post();
                };

                getIsCanceled = () => ctx.completionStatus !== undefined;
            }

            (async () => {
                const {
                    restorableConfig: {
                        catalogId,
                        chartName,
                        chartVersion: chartVersion_pinned,
                        friendlyName,
                        isShared,
                        s3ProfileName: s3ProfileName_pinned,
                        helmValuesPatch,
                        helmReleaseName: helmReleaseName_pinned
                    },
                    autoLaunch
                } = params;

                const {
                    catalogName,
                    catalogRepositoryUrl,
                    chartIconUrl,
                    chartVersion_default,
                    chartVersion,
                    availableChartVersions
                } = await dispatch(
                    privateThunks.getChartInfos({
                        catalogId,
                        chartName,
                        chartVersion_pinned
                    })
                );

                if (getIsCanceled()) {
                    return;
                }

                const {
                    helmDependencies,
                    helmValuesSchema: helmValuesSchema_orUndefined,
                    helmChartSourceUrls,
                    helmValuesYaml
                } = await onyxiaApi.getHelmChartDetails({
                    catalogId,
                    chartName,
                    chartVersion
                });

                const hasHelmValuesSchema = helmValuesSchema_orUndefined !== undefined;

                const helmValuesSchema: JSONSchema = helmValuesSchema_orUndefined ?? {
                    type: "object",
                    properties: {}
                };

                if (getIsCanceled()) {
                    return;
                }

                const doInjectPersonalInfos =
                    projectManagement.selectors.canInjectPersonalInfos(getState());

                const { s3ProfileName, s3ProfileName_default } = (() => {
                    const s3Profiles = s3ProfilesManagement.selectors
                        .s3Profiles(getState())
                        .filter(s3Config =>
                            doInjectPersonalInfos
                                ? true
                                : s3Config.origin ===
                                  "created by user (or group project member)"
                        );

                    const s3ProfileName_default = (
                        s3Profiles.find(
                            s3Profile => s3Profile.profileName === "default"
                        ) ??
                        s3Profiles.find(
                            s3Profile =>
                                s3Profile.origin ===
                                "onyxia instance config (setup by admin)"
                        ) ??
                        s3Profiles.find(() => true)
                    )?.profileName;

                    const s3ProfileName = (() => {
                        use_pinned_s3_profile: {
                            if (s3ProfileName_pinned === undefined) {
                                break use_pinned_s3_profile;
                            }
                            const s3Config = s3Profiles.find(
                                s3Profile =>
                                    s3Profile.profileName === s3ProfileName_pinned
                            );
                            if (s3Config === undefined) {
                                break use_pinned_s3_profile;
                            }
                            return s3Config.profileName;
                        }

                        return s3ProfileName_default;
                    })();

                    return { s3ProfileName, s3ProfileName_default };
                })();

                const xOnyxiaContext = await dispatch(
                    protectedThunks.getXOnyxiaContext({
                        s3ProfileName,
                        doInjectPersonalInfos
                    })
                );

                if (getIsCanceled()) {
                    return;
                }

                const infoAmountInHelmValues = hasHelmValuesSchema
                    ? "user provided"
                    : "include values.yaml defaults";

                const {
                    helmValues: helmValues_default,
                    helmValuesSchema_forDataTextEditor,
                    isChartUsingS3
                } = computeHelmValues({
                    helmValuesSchema,
                    xOnyxiaContext,
                    helmValuesYaml,
                    infoAmountInHelmValues
                });

                {
                    const context = getContext(rootContext);

                    context.doInjectPersonalInfos = doInjectPersonalInfos;

                    context.reComputeHelmValues = ({
                        infoAmountInHelmValues,
                        xOnyxiaContext
                    }) => {
                        const { helmValues: helmValues_default } = computeHelmValues({
                            helmValuesSchema,
                            xOnyxiaContext,
                            helmValuesYaml,
                            infoAmountInHelmValues
                        });

                        return { helmValues_default };
                    };
                }

                const friendlyName_default = chartName;

                const isShared_default = (() => {
                    const project =
                        projectManagement.protectedSelectors.currentProject(getState());

                    if (project.group === undefined) {
                        // NOTE: Not applicable
                        return undefined;
                    }

                    return false;
                })();

                dispatch(
                    actions.initialized({
                        readyState: {
                            catalogId,
                            chartName,
                            helmReleaseName_pinned,
                            chartVersion,
                            chartVersion_default,
                            xOnyxiaContext,
                            xOnyxiaContext_autocompleteOptions: dispatch(
                                privateThunks.getXOnyxiaContext_autocompleteOptions()
                            ),

                            friendlyName: friendlyName ?? friendlyName_default,
                            friendlyName_default,
                            isShared:
                                isShared_default === undefined
                                    ? undefined
                                    : (isShared ?? isShared_default),
                            isShared_default,
                            s3Config: !isChartUsingS3
                                ? { isChartUsingS3: false }
                                : {
                                      isChartUsingS3: true,
                                      s3ProfileName,
                                      s3ProfileName_default
                                  },
                            helmDependencies,

                            helmValuesSchema,
                            helmValues_default,
                            helmValuesYaml,

                            helmValuesSchema_forDataTextEditor: hasHelmValuesSchema
                                ? helmValuesSchema_forDataTextEditor
                                : undefined,

                            chartIconUrl,
                            catalogRepositoryUrl,
                            catalogName,
                            k8sRandomSubdomain: xOnyxiaContext.k8s.randomSubdomain,
                            helmChartSourceUrls,
                            availableChartVersions,
                            infoAmountInHelmValues
                        },
                        helmValuesPatch: coerceHelmValuesPatch({
                            helmValuesPatch: helmValuesPatch ?? [],
                            helmValuesSchema
                        })
                    })
                );

                if (!autoLaunch) {
                    return;
                }

                const helmValues = protectedSelectors.helmValues(getState());

                assert(helmValues !== null);

                // NOTE: The authorization popup would be blocked without a click, the
                // user launches from the form.
                if (
                    dispatch(
                        gitForgesManagement.thunks.getIsServiceAuthorizationPopupRequired(
                            {
                                markers: collectServiceCredentialsMarkers(helmValues)
                            }
                        )
                    )
                ) {
                    return;
                }

                dispatch(thunks.launch());
            })();

            return { cleanup };
        },
    changeInfoAmountInHelmValues:
        (params: {
            infoAmountInHelmValues: "user provided" | "include values.yaml defaults";
        }) =>
        (...args) => {
            const { infoAmountInHelmValues } = params;

            const [dispatch, getState, rootContext] = args;

            const { reComputeHelmValues } = getContext(rootContext);

            const xOnyxiaContext = privateSelectors.xOnyxiaContext(getState());

            assert(xOnyxiaContext !== null);

            const { helmValues_default } = reComputeHelmValues({
                infoAmountInHelmValues,
                xOnyxiaContext
            });

            const restorableConfig = privateSelectors.restorableConfig(getState());

            assert(restorableConfig !== null);

            dispatch(
                actions.infoAmountInHelmValuesChanged({
                    helmValues_default,
                    helmValuesPatch: restorableConfig.helmValuesPatch,
                    infoAmountInHelmValues
                })
            );
        },
    restoreAllDefault:
        () =>
        (...args) => {
            const [dispatch, getState] = args;

            const restorableConfig = privateSelectors.restorableConfig(getState());

            assert(restorableConfig !== null);

            dispatch(
                thunks.initialize({
                    restorableConfig: {
                        catalogId: restorableConfig.catalogId,
                        chartName: restorableConfig.chartName,
                        chartVersion: undefined,
                        friendlyName: undefined,
                        helmValuesPatch: undefined,
                        isShared: undefined,
                        s3ProfileName: undefined,
                        helmReleaseName: undefined
                    },
                    autoLaunch: false
                })
            );
        },
    changeChartVersion:
        (params: { chartVersion: string }) =>
        async (...args) => {
            const { chartVersion } = params;

            const [dispatch, getState] = args;

            const restorableConfig = privateSelectors.restorableConfig(getState());

            assert(restorableConfig !== null);

            if (restorableConfig.chartVersion === chartVersion) {
                // NOTE: No changes, skip.
                return;
            }

            dispatch(
                thunks.initialize({
                    restorableConfig: {
                        ...restorableConfig,
                        chartVersion,
                        helmReleaseName:
                            privateSelectors.helmReleaseName_pinned(getState()) ??
                            undefined
                    },
                    autoLaunch: false
                })
            );
        },
    changeS3Profile:
        (params: { s3ProfileName: string }) =>
        async (...args) => {
            const [dispatch, getState] = args;

            const { s3ProfileName } = params;

            const restorableConfig = privateSelectors.restorableConfig(getState());

            assert(restorableConfig !== null);

            if (restorableConfig.s3ProfileName === s3ProfileName) {
                // NOTE: No changes, skip.
                return;
            }

            dispatch(
                thunks.initialize({
                    restorableConfig: {
                        ...restorableConfig,
                        s3ProfileName,
                        helmReleaseName:
                            privateSelectors.helmReleaseName_pinned(getState()) ??
                            undefined
                    },
                    autoLaunch: false
                })
            );
        },
    changeFormFieldValue:
        (params: {
            formFieldValue: FormFieldValue;
            isAutocompleteOptionSelection: boolean;
        }) =>
        (...args) => {
            const [dispatch, getState] = args;

            const { formFieldValue, isAutocompleteOptionSelection } = params;

            if (isAutocompleteOptionSelection) {
                assert(
                    formFieldValue.fieldType === "text field",
                    [
                        "At the time of writing this assertion we only support",
                        "autocomplete on text field but his might no longer be the case"
                    ].join(" ")
                );

                dispatch(
                    actions.formFieldValueChanged_autocompleteSelection({
                        helmValuesPath: formFieldValue.helmValuesPath,
                        optionValue: formFieldValue.value
                    })
                );

                return;
            }

            const rootForm = privateSelectors.rootForm(getState());

            assert(rootForm !== null);

            dispatch(actions.formFieldValueChanged({ formFieldValue, rootForm }));
        },
    onAutocompletePanelOpen:
        (params: { helmValuesPath: (string | number)[] }) =>
        async (...args) => {
            const { helmValuesPath } = params;

            const [dispatch] = args;

            dispatch(
                actions.autocompletePanelOpened({
                    helmValuesPath
                })
            );
        },
    changeFriendlyName:
        (friendlyName: string) =>
        (...args) => {
            const [dispatch] = args;

            dispatch(actions.friendlyNameChanged({ friendlyName }));
        },
    addArrayItem:
        (params: { helmValuesPath: (string | number)[] }) =>
        (...args) => {
            const { helmValuesPath } = params;

            const [dispatch] = args;

            dispatch(actions.arrayItemAdded({ helmValuesPath }));
        },
    removeArrayItem:
        (params: { helmValuesPath: (string | number)[]; index: number }) =>
        (...args) => {
            const { helmValuesPath, index } = params;

            const [dispatch] = args;

            dispatch(actions.arrayItemRemoved({ helmValuesPath, index }));
        },
    changeIsShared:
        (params: { isShared: boolean }) =>
        (...args) => {
            const { isShared } = params;

            const [dispatch] = args;

            dispatch(actions.isSharedChanged({ isShared }));
        },
    changeHelmValues:
        (params: { helmValues: Record<string, Stringifyable> }) =>
        (...args) => {
            const { helmValues } = params;

            const [dispatch] = args;

            dispatch(actions.helmValuesChanged({ helmValues }));
        },
    /**
     * Connects a forge from the form, which then has to get its credentials. Must be
     * dispatched synchronously from the click handler: the popup is opened before
     * anything is awaited. Never rejects, how it went is in gitAccountUiController.
     */
    signInToGitForge:
        (params: { forgeId: string }) =>
        async (...args): Promise<void> => {
            const { forgeId } = params;

            const [dispatch, getState] = args;

            await dispatch(gitAccountUiController.thunks.signIn({ forgeId }));

            const isConnected = gitForgesManagement.selectors
                .connectedForges(getState())
                ?.some(forge => forge.forgeId === forgeId);

            if (isConnected) {
                await dispatch(privateThunks.refreshGitContext());
            }
        },
    /**
     * Saves the forge edited in the manage dialog opened from the form. Once it gets
     * connected, the form gets its credentials. Never rejects, how it went is in
     * gitAccountUiController.
     */
    saveGitForge:
        (params: {
            type: GitForgesConfig.ForgeType;
            url: string;
            displayName: string;
            personalAccessToken: string;
        }) =>
        async (...args): Promise<void> => {
            const [dispatch, getState] = args;

            await dispatch(gitAccountUiController.thunks.saveManagedForge(params));

            // NOTE: Not by the id read before saving: a new url gives a new id.
            if (
                gitAccountUiController.protectedSelectors.manageForgeError(getState()) !==
                undefined
            ) {
                return;
            }

            await dispatch(privateThunks.refreshGitContext());
        },
    /**
     * Removes, from the form, the saved token of a forge or a forge the user
     * added. Its credentials are then taken out of the helm values.
     */
    removeGitCredentials:
        (params: { forgeId: string; isAddedByUser: boolean }) =>
        async (...args): Promise<void> => {
            const { forgeId, isAddedByUser } = params;

            const [dispatch] = args;

            await dispatch(
                isAddedByUser
                    ? gitAccountUiController.thunks.removeForge({ forgeId })
                    : gitAccountUiController.thunks.removePersonalAccessToken({
                          forgeId
                      })
            );

            await dispatch(privateThunks.refreshGitContext());
        },
    launch:
        () =>
        async (...args) => {
            const [dispatch, getState, { onyxiaApi }] = args;

            const helmReleaseName = privateSelectors.helmReleaseName(getState());
            const helmReleaseName_pinned =
                privateSelectors.helmReleaseName_pinned(getState());
            // NOTE: Not the markers a shared link may have put elsewhere.
            const helmValues_withMarkers = protectedSelectors.helmValues(getState());
            const restorableConfig = privateSelectors.restorableConfig(getState());

            assert(helmReleaseName !== null);
            assert(helmReleaseName_pinned !== null);
            assert(helmValues_withMarkers !== null);
            assert(restorableConfig !== null);

            // NOTE: Before any await, it may open a popup (OAuth authorization of the
            // service), see getServiceGitCredentials.
            const prGitCredentials = dispatch(
                gitForgesManagement.thunks.getServiceGitCredentials({
                    serviceName: helmReleaseName,
                    markers: collectServiceCredentialsMarkers(helmValues_withMarkers)
                })
            );

            dispatch(actions.launchStarted());

            const gitCredentials = await prGitCredentials;

            if (!gitCredentials.isSuccess) {
                dispatch(
                    actions.launchFailedOnGitCredentials({
                        gitCredentialsError: gitCredentials.error
                    })
                );
                return;
            }

            // NOTE: Only in what is sent, the form's state keeps the markers.
            const helmValues = replaceServiceCredentialsMarkers({
                value: helmValues_withMarkers,
                valueByMarker: gitCredentials.valueByMarker
            });

            const launchParams = {
                helmReleaseName,
                catalogId: restorableConfig.catalogId,
                chartName: restorableConfig.chartName,
                chartVersion: restorableConfig.chartVersion,
                friendlyName: restorableConfig.friendlyName,
                isShared: restorableConfig.isShared,
                values: helmValues
            };

            if (helmReleaseName_pinned !== undefined) {
                await onyxiaApi.helmUpgrade(launchParams);
            } else {
                await onyxiaApi.helmInstall(launchParams);
            }

            dispatch(actions.launchCompleted());
        },
    additionalValidation:
        (params: { helmValues_candidate: Record<string, Stringifyable> }) =>
        (...args) => {
            const { helmValues_candidate } = params;

            const [, getState] = args;

            const wrap =
                privateSelectors.paramsOfComputeRootForm_butHelmValues(getState());

            assert(wrap !== null);

            try {
                computeRootForm({
                    ...wrap,
                    helmValues: helmValues_candidate
                });
            } catch (error) {
                assert(is<Error>(error));

                return { isValid: false as const, errorMsg: error.message };
            }

            return { isValid: true as const };
        }
} satisfies Thunks;

const { getContext, setContext, getIsContextSet } = createUsecaseContextApi<{
    evtCleanupInitialize: Evt<void>;
    doInjectPersonalInfos: boolean;
    reComputeHelmValues: (params: {
        infoAmountInHelmValues: "user provided" | "include values.yaml defaults";
        xOnyxiaContext: XOnyxiaContext;
    }) => { helmValues_default: Record<string, Stringifyable> };
}>();

export const protectedThunks = {
    getXOnyxiaContext:
        (params: { s3ProfileName: string | undefined; doInjectPersonalInfos: boolean }) =>
        async (...args): Promise<XOnyxiaContext> => {
            const { s3ProfileName, doInjectPersonalInfos } = params;

            const [
                dispatch,
                getState,
                { paramsOfBootstrapCore, secretsManager, onyxiaApi, oidc }
            ] = args;

            const { user } = await onyxiaApi.getUserAndProjects();

            const region =
                deploymentRegionManagement.selectors.currentDeploymentRegion(getState());

            const servicePassword =
                projectManagement.selectors.servicePassword(getState());

            const project =
                projectManagement.protectedSelectors.currentProject(getState());

            assert(oidc.isUserLoggedIn);

            const {
                idTokenClaims: decodedIdToken,
                accessToken,
                refreshToken
            } = await oidc.getTokens();

            const name = (() => {
                if (user.familyName === undefined && user.firstName === undefined) {
                    return user.username;
                }

                if (user.familyName === undefined) {
                    assert(user.firstName !== undefined);
                    return user.firstName;
                }

                return `${user.familyName} ${user.firstName}`;
            })();

            const s3_array: XOnyxiaContext["s3_array"] =
                s3ProfileName === undefined
                    ? []
                    : (
                          await (() =>
                              Promise.all(
                                  s3ProfilesManagement.selectors
                                      .s3Profiles(getState())
                                      .map(
                                          async (
                                              s3Profile
                                          ): Promise<
                                              XOnyxiaContext["s3_array"][number]
                                          > => {
                                              const { host = "", port = 443 } =
                                                  s3Profile.paramsOfCreateS3Client.url !==
                                                  ""
                                                      ? parseUrl(
                                                            s3Profile
                                                                .paramsOfCreateS3Client
                                                                .url
                                                        )
                                                      : {};

                                              const s3: XOnyxiaContext["s3"] = {
                                                  profileName: s3Profile.profileName,
                                                  AWS_ACCESS_KEY_ID: undefined,
                                                  AWS_SECRET_ACCESS_KEY: undefined,
                                                  AWS_SESSION_TOKEN: undefined,
                                                  AWS_DEFAULT_REGION:
                                                      s3Profile.paramsOfCreateS3Client
                                                          .region ?? "us-east-1",
                                                  AWS_S3_ENDPOINT: host,
                                                  port,
                                                  pathStyleAccess:
                                                      s3Profile.paramsOfCreateS3Client
                                                          .pathStyleAccess,
                                                  isAnonymous: true,
                                                  bookmarks: s3Profile.bookmarks.map(
                                                      bookmark =>
                                                          stringifyS3Uri(bookmark.s3Uri)
                                                  )
                                              };

                                              if (
                                                  s3Profile.paramsOfCreateS3Client
                                                      .isStsEnabled
                                              ) {
                                                  const s3Client = await dispatch(
                                                      s3ProfilesManagement.protectedThunks.getS3Client(
                                                          {
                                                              profileName:
                                                                  s3Profile.profileName
                                                          }
                                                      )
                                                  );

                                                  const tokens = await s3Client.getToken({
                                                      doForceRenew: false
                                                  });

                                                  assert(tokens !== undefined);

                                                  s3.AWS_ACCESS_KEY_ID =
                                                      tokens.accessKeyId;
                                                  s3.AWS_SECRET_ACCESS_KEY =
                                                      tokens.secretAccessKey;
                                                  s3.AWS_SESSION_TOKEN =
                                                      tokens.sessionToken;
                                                  s3.isAnonymous = false;
                                              } else if (
                                                  s3Profile.paramsOfCreateS3Client
                                                      .credentials !== undefined
                                              ) {
                                                  s3.AWS_ACCESS_KEY_ID =
                                                      s3Profile.paramsOfCreateS3Client.credentials.accessKeyId;
                                                  s3.AWS_SECRET_ACCESS_KEY =
                                                      s3Profile.paramsOfCreateS3Client.credentials.secretAccessKey;
                                                  s3.AWS_SESSION_TOKEN =
                                                      s3Profile.paramsOfCreateS3Client.credentials.sessionToken;
                                                  s3.isAnonymous = false;
                                              }

                                              return s3;
                                          }
                                      )
                              ))()
                      ).sort((a, b) => {
                          if (a.profileName === b.profileName) {
                              return 0;
                          }

                          if (a.profileName === "default") {
                              return -1;
                          }

                          if (b.profileName === "default") {
                              return 1;
                          }

                          return 0;
                      });

            const xOnyxiaContext: XOnyxiaContext = {
                user: {
                    idep: user.username,
                    name,
                    email: user.email,
                    password: servicePassword,
                    ip: !doInjectPersonalInfos ? "0.0.0.0" : await onyxiaApi.getIp(),
                    darkMode: paramsOfBootstrapCore.getIsDarkModeEnabled(),
                    lang: paramsOfBootstrapCore.getCurrentLang(),
                    decodedIdToken,
                    accessToken,
                    refreshToken: refreshToken ?? "",
                    profile: !dispatch(userProfileForm.thunks.getIsEnabled())
                        ? undefined
                        : userProfileForm.protectedSelectors.userProfileValues_autoInjected(
                              getState()
                          )
                },
                service: {
                    oneTimePassword: generateRandomPassword()
                },
                project: {
                    id: project.id,
                    password: servicePassword,
                    basic: btoa(
                        unescape(encodeURIComponent(`${project.id}:${servicePassword}`))
                    )
                },
                git: !doInjectPersonalInfos
                    ? {
                          enabled: false,
                          forges: []
                      }
                    : await dispatch(gitForgesManagement.thunks.getGitContext()),
                vault: await (async () => {
                    const { vault } = region;

                    if (vault === undefined) {
                        return undefined;
                    }

                    return {
                        VAULT_ADDR: vault.url,
                        VAULT_TOKEN: !doInjectPersonalInfos
                            ? undefined
                            : (await secretsManager.getToken()).token,
                        VAULT_MOUNT: vault.kvEngine,
                        VAULT_TOP_DIR: dispatch(
                            secretExplorer.protectedThunks.getHomeDirectoryPath()
                        )
                    };
                })(),
                s3:
                    s3ProfileName === undefined
                        ? undefined
                        : (() => {
                              const s3 = s3_array.find(
                                  s3 => s3.profileName === s3ProfileName
                              );
                              assert(s3 !== undefined);
                              return s3;
                          })(),
                s3_array,
                region: {
                    defaultIpProtection: region.defaultIpProtection,
                    defaultNetworkPolicy: region.defaultNetworkPolicy,
                    allowedURIPattern: region.allowedURIPatternForUserDefinedInitScript,
                    kafka: region.kafka,
                    from: region.from,
                    tolerations: region.tolerations,
                    nodeSelector: region.nodeSelector,
                    startupProbe: region.startupProbe,
                    sliders: region.sliders,
                    resources: region.resources,
                    customValues: region.customValues ?? {},
                    openshiftSCC: region.openshiftSCC
                },
                k8s: {
                    domain: region.kubernetesClusterDomain,
                    ingressClassName: region.ingressClassName,
                    ingress: region.ingress,
                    route: region.route,
                    istio: region.istio,
                    randomSubdomain: `${Math.floor(Math.random() * 1000000)}`,
                    initScriptUrl: region.initScriptUrl,
                    useCertManager: region.certManager?.useCertManager,
                    certManagerClusterIssuer: region.certManager?.certManagerClusterIssuer
                },
                ai: !doInjectPersonalInfos
                    ? emptyAiContext
                    : await dispatch(aiProvidersManagements.thunks.getAiContext()),
                proxyInjection: region.proxyInjection,
                packageRepositoryInjection: region.packageRepositoryInjection,
                certificateAuthorityInjection: region.certificateAuthorityInjection
            };

            return xOnyxiaContext;
        }
} satisfies Thunks;

export const privateThunks = {
    /**
     * `.git` of the context is read when the launcher opens: recomputed when a forge
     * gets connected from the form, what the user changed in the form is kept.
     */
    refreshGitContext:
        () =>
        async (...args): Promise<void> => {
            const [dispatch, getState, rootContext] = args;

            const { doInjectPersonalInfos, reComputeHelmValues } =
                getContext(rootContext);

            if (!doInjectPersonalInfos) {
                return;
            }

            const git = await dispatch(gitForgesManagement.thunks.getGitContext());

            const xOnyxiaContext = privateSelectors.xOnyxiaContext(getState());

            // NOTE: The user may have left the launcher in the meantime.
            if (xOnyxiaContext === null) {
                return;
            }

            const infoAmountInHelmValues =
                privateSelectors.infoAmountInHelmValues(getState());
            const restorableConfig = privateSelectors.restorableConfig(getState());

            assert(infoAmountInHelmValues !== null);
            assert(restorableConfig !== null);

            const { helmValues_default } = reComputeHelmValues({
                infoAmountInHelmValues,
                xOnyxiaContext: { ...xOnyxiaContext, git }
            });

            dispatch(
                actions.gitContextChanged({
                    git,
                    helmValues_default,
                    helmValuesPatch: restorableConfig.helmValuesPatch
                })
            );
        },
    getXOnyxiaContext_autocompleteOptions:
        () =>
        (...args) => {
            const [dispatch, getState] = args;

            const xOnyxiaContext_autocompleteOptions: DeepPartial<XOnyxiaContext> = {};

            if (dispatch(userProfileForm.thunks.getIsEnabled())) {
                (xOnyxiaContext_autocompleteOptions.user ??= {}).profile =
                    userProfileForm.protectedSelectors.userProfileValues_nonAutoInjected(
                        getState()
                    );
            }

            return xOnyxiaContext_autocompleteOptions;
        },
    getChartInfos:
        (params: {
            catalogId: string;
            chartName: string;
            chartVersion_pinned: string | undefined;
        }) =>
        async (...args) => {
            const [, , { onyxiaApi }] = args;

            const { catalogId, chartName, chartVersion_pinned } = params;

            const [{ catalogs, chartsByCatalogId }, availableChartVersions] =
                await Promise.all([
                    onyxiaApi.getCatalogsAndCharts(),
                    onyxiaApi.getChartAvailableVersions({ catalogId, chartName })
                ] as const);

            const catalog = catalogs.find(({ id }) => id === catalogId);

            assert(catalog !== undefined);

            const chart = chartsByCatalogId[catalogId].find(
                ({ name }) => name === chartName
            );

            assert(chart !== undefined);

            const chartVersion_default = (() => {
                // NOTE: We assume that version are sorted from the most recent to the oldest.
                // We do not wat to automatically select prerelease or beta version (version that contains "-"
                // like 1.3.4-rc.0 or 1.2.3-beta.2 ).
                const chartVersion = availableChartVersions.find(
                    version => !version.includes("-")
                );

                if (chartVersion === undefined) {
                    const v = availableChartVersions[0];
                    assert(v !== undefined);
                    return v;
                }

                return chartVersion;
            })();

            const chartVersion = (() => {
                if (chartVersion_pinned !== undefined) {
                    if (
                        availableChartVersions.find(
                            version => version === chartVersion_pinned
                        ) === undefined
                    ) {
                        console.log(
                            [
                                `No ${chartVersion_pinned} version found for ${chartName} in ${catalog.repositoryUrl}.`,
                                `Falling back to default version ${chartVersion_default}`
                            ].join("\n")
                        );

                        return chartVersion_default;
                    }

                    return chartVersion_pinned;
                }

                return chartVersion_default;
            })();

            return {
                catalogName: catalog.name,
                catalogRepositoryUrl: catalog.repositoryUrl,
                chartIconUrl: chart.iconUrl,
                chartVersion_default,
                chartVersion,
                availableChartVersions
            };
        }
} satisfies Thunks;
