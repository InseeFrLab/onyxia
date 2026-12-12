import { useEffect, useState } from "react";
import { useTranslation, useResolveLocalizedString, declareComponentKeys } from "ui/i18n";
import { tss } from "tss";
import { useCoreState, getCoreSync } from "core";
import { useConstCallback } from "powerhooks/useConstCallback";
import { useDomRect } from "powerhooks/useDomRect";
import { useConst } from "powerhooks/useConst";
import { routes, useRoute, getPreviousRouteName } from "ui/routes";
import { routeGroup } from "./route";
import { useSplashScreen } from "onyxia-ui";
import { useEvt } from "evt/hooks";
import { env } from "env";
import { assert, type Equals, type Param0, isAmong } from "tsafe";
import { Deferred } from "evt/tools/Deferred";
import { Evt, type UnpackEvt } from "evt";
import { LauncherDialogs, type Props as LauncherDialogsProps } from "./LauncherDialogs";
import { CommandBar } from "ui/shared/CommandBar";
import { saveAs } from "file-saver";
import { LauncherMainCard } from "./LauncherMainCard";
import {
    MaybeAcknowledgeConfigVolatilityDialog,
    type MaybeAcknowledgeConfigVolatilityDialogProps
} from "ui/shared/MaybeAcknowledgeConfigVolatilityDialog";
import type { LabeledHelmChartSourceUrls } from "core/usecases/launcher/selectors";
import { RootFormComponent } from "./RootFormComponent/RootFormComponent";
import type { FormCallbacks } from "./RootFormComponent/FormCallbacks";
import { arrRemoveDuplicates } from "evt/tools/reducers/removeDuplicates";
import { same } from "evt/tools/inDepth/same";
import { DataTextEditor } from "ui/shared/textEditor/DataTextEditor";
import { useSessionState } from "ui/tools/useSessionState";
import { z } from "zod";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import { getIsAtomic } from "core/tools/Stringifyable";
import { withLoader } from "ui/tools/withLoader";
import { enforceLogin } from "ui/shared/enforceLogin";

const Page = withLoader({
    loader: enforceLogin,
    Component: Launcher
});
export default Page;

function Launcher() {
    const route = useRoute();
    assert(routeGroup.has(route));

    const { t } = useTranslation({ Launcher });

    const {
        evtAcknowledgeSharingOfConfigConfirmDialogOpen,
        evtAutoLaunchDisabledDialogOpen,
        evtNoLongerBookmarkedDialogOpen,
        evtGitCredentialsErrorDialogOpen,
        evtMaybeAcknowledgeConfigVolatilityDialogOpen
    } = useConst(() => ({
        evtAcknowledgeSharingOfConfigConfirmDialogOpen:
            Evt.create<
                UnpackEvt<
                    LauncherDialogsProps["evtAcknowledgeSharingOfConfigConfirmDialogOpen"]
                >
            >(),
        evtAutoLaunchDisabledDialogOpen:
            Evt.create<
                UnpackEvt<LauncherDialogsProps["evtAutoLaunchDisabledDialogOpen"]>
            >(),
        evtNoLongerBookmarkedDialogOpen:
            Evt.create<
                UnpackEvt<LauncherDialogsProps["evtNoLongerBookmarkedDialogOpen"]>
            >(),
        evtGitCredentialsErrorDialogOpen:
            Evt.create<
                UnpackEvt<LauncherDialogsProps["evtGitCredentialsErrorDialogOpen"]>
            >(),
        evtMaybeAcknowledgeConfigVolatilityDialogOpen:
            Evt.create<MaybeAcknowledgeConfigVolatilityDialogProps["evtOpen"]>()
    }));

    const {
        isReady,
        friendlyName,
        isShared,
        chartName,
        chartVersion,
        availableChartVersions,
        restorableConfig,
        rootForm,
        willOverwriteExistingConfigOnSave,
        isRestorableConfigSaved,
        isDefaultConfiguration,
        catalogName,
        chartIconUrl,
        launchScript,
        commandLogsEntries,
        groupProjectName,
        s3ProfileSelect,
        labeledHelmChartSourceUrls,
        helmValues,
        helmValuesSchema_forDataTextEditor,
        infoAmountInHelmValues,
        helmReleaseName_pinned
    } = useCoreState("launcher", "mainView");

    const {
        functions: { launcher, restorableConfigManagement, k8sCodeSnippets },
        evts: { evtLauncher }
    } = getCoreSync();

    const { showSplashScreen, hideSplashScreen } = useSplashScreen();

    useEffect(() => {
        showSplashScreen({ enableTransparency: true });

        let autoLaunch = route.params.autoLaunch ?? false;

        disable_auto_launch: {
            if (!autoLaunch) {
                break disable_auto_launch;
            }

            if (!env.DISABLE_AUTO_LAUNCH) {
                break disable_auto_launch;
            }

            if (isAmong(["myServices", "home"], getPreviousRouteName())) {
                break disable_auto_launch;
            }

            evtAutoLaunchDisabledDialogOpen.postAsyncOnceHandled();

            autoLaunch = false;
        }

        const { cleanup } = launcher.initialize({
            restorableConfig: {
                catalogId: route.params.catalogId,
                chartName: route.params.chartName,
                chartVersion: route.params.version,
                friendlyName: route.params.name,
                isShared: route.params.shared,
                s3ProfileName: route.params.s3,
                helmValuesPatch: route.params.helmValuesPatch,
                helmReleaseName: route.params.upgrade
            },
            autoLaunch
        });

        return cleanup;
    }, []);

    useEffect(() => {
        if (!isReady) {
            return;
        }

        const {
            catalogId,
            chartName,
            chartVersion,
            friendlyName,
            isShared,
            s3ProfileName,
            helmValuesPatch,
            ...rest
        } = restorableConfig;

        // eslint-disable-next-line @typescript-eslint/no-empty-object-type
        assert<Equals<typeof rest, {}>>();

        routes[route.name]({
            catalogId,
            chartName,
            version: chartVersion,
            name: friendlyName,
            shared: isShared,
            s3: s3ProfileName,
            helmValuesPatch,
            upgrade: route.params.upgrade
        }).replace();
    }, [restorableConfig]);

    useEvt(
        ctx =>
            evtLauncher
                .pipe(ctx)
                .attach(
                    event => event.eventName === "initialized",
                    () => hideSplashScreen()
                )
                .attach(
                    event => event.eventName === "launchStarted",
                    () => showSplashScreen({ enableTransparency: true })
                )
                .attach(
                    event => event.eventName === "launchCompleted",
                    ({ helmReleaseName }) => {
                        hideSplashScreen();
                        routes
                            .myServices({ autoOpenHelmReleaseName: helmReleaseName })
                            .push();
                    }
                )
                .attach(
                    event => event.eventName === "launchFailedOnGitCredentials",
                    ({ gitCredentialsError }) => {
                        hideSplashScreen();
                        evtGitCredentialsErrorDialogOpen.post(gitCredentialsError);
                    }
                ),
        []
    );

    const onRequestCancel = useConstCallback(() =>
        routes.catalog({ catalogId: route.params.catalogId }).push()
    );

    const onRequestCopyLaunchUrl = useConstCallback(() =>
        navigator.clipboard.writeText(
            window.location.origin +
                routes.launcher({
                    ...route.params,
                    autoLaunch: true
                }).link.href
        )
    );

    const onRequestToggleBookmark = useConstCallback(async () => {
        assert(restorableConfig !== undefined);

        if (isRestorableConfigSaved) {
            restorableConfigManagement.deleteRestorableConfig({
                restorableConfigRef: restorableConfig
            });
        } else {
            {
                const dDoProceed = new Deferred<boolean>();

                evtMaybeAcknowledgeConfigVolatilityDialogOpen.post({
                    resolve: ({ doProceed }) => dDoProceed.resolve(doProceed)
                });

                if (!(await dDoProceed.pr)) {
                    return;
                }
            }

            if (groupProjectName !== undefined) {
                const doProceed = new Deferred<boolean>();

                evtAcknowledgeSharingOfConfigConfirmDialogOpen.post({
                    groupProjectName,
                    resolveDoProceed: doProceed.resolve
                });

                if (!(await doProceed.pr)) {
                    return;
                }
            }

            restorableConfigManagement.saveRestorableConfig({ restorableConfig });
        }
    });

    const onChartVersionChange = useConstCallback((chartVersion: string) =>
        launcher.changeChartVersion({ chartVersion })
    );

    const {
        ref: ref_root,
        domRect: { height: rootHeight }
    } = useDomRect();

    const {
        ref: ref_dataTextEditorWrapper,
        domRect: { height: height_dataTextEditorWrapper }
    } = useDomRect();

    const { myServicesSavedConfigsExtendedLink, projectS3ConfigLink } = useConst(() => ({
        myServicesSavedConfigsExtendedLink: routes.myServices({
            isSavedConfigsExtended: true
        }).link,
        projectS3ConfigLink: routes.s3Explorer_root().link
    }));

    const { resolveLocalizedString } = useResolveLocalizedString({
        labelWhenMismatchingLanguage: true
    });

    const { erroredFormFields, onFieldErrorChange, removeAllErroredFormFields } =
        (function useClosure() {
            const [erroredFormFields, setErroredFormFields] = useState<
                (string | number)[][]
            >([]);

            const onFieldErrorChange = useConstCallback(
                ({
                    helmValuesPath,
                    hasError
                }: Param0<FormCallbacks["onFieldErrorChange"]>) => {
                    const erroredFormFields_new = [...erroredFormFields];

                    if (hasError) {
                        erroredFormFields_new.push(helmValuesPath);
                        arrRemoveDuplicates(erroredFormFields_new, (a, b) => same(a, b));
                    } else {
                        const index = erroredFormFields_new.findIndex(erroredFormField =>
                            same(erroredFormField, helmValuesPath)
                        );

                        if (index === -1) {
                            return;
                        }

                        erroredFormFields_new.splice(index, 1);
                    }

                    setErroredFormFields(erroredFormFields_new);
                }
            );

            const removeAllErroredFormFields = useConstCallback(
                (params: { startingWithHelmValuesPath: (string | number)[] }) => {
                    const { startingWithHelmValuesPath } = params;

                    const erroredFormFields_new = erroredFormFields.filter(
                        erroredFormField => {
                            if (
                                erroredFormField.length <
                                startingWithHelmValuesPath.length
                            ) {
                                return true;
                            }

                            for (let i = 0; i < startingWithHelmValuesPath.length; i++) {
                                if (
                                    erroredFormField[i] !== startingWithHelmValuesPath[i]
                                ) {
                                    return true;
                                }
                            }

                            return false;
                        }
                    );

                    setErroredFormFields(erroredFormFields_new);
                }
            );

            return { erroredFormFields, onFieldErrorChange, removeAllErroredFormFields };
        })();

    const onRemove = useConstCallback<FormCallbacks["onRemove"]>(
        ({ helmValuesPath, index }) => {
            removeAllErroredFormFields({ startingWithHelmValuesPath: helmValuesPath });

            launcher.removeArrayItem({ helmValuesPath, index });
        }
    );

    const onIsAutoInjectedChange = useConstCallback(() => {
        assert(false);
    });

    const [isDataEditorModeEnabled, setIsDataEditorModeEnabled] = useSessionState({
        initialValue: !isReady ? false : helmValuesSchema_forDataTextEditor === undefined,
        stateUniqueId: `isDataEditorModeEnabled:${route.params.catalogId}:${route.params.chartName}`,
        zState: z.boolean()
    });

    const { classes } = useStyles({
        isCommandBarEnabled: commandLogsEntries !== undefined,
        isDataEditorModeEnabled,
        hasForm: helmValuesSchema_forDataTextEditor !== undefined
    });

    const [dataTextEditorErrorMsg, setDataTextEditorErrorMsg] = useState<
        string | undefined
    >(undefined);

    if (!isReady) {
        return null;
    }

    return (
        <>
            <div ref={ref_root} className={classes.root}>
                {commandLogsEntries !== undefined && (
                    <CommandBar
                        classes={{
                            root: classes.commandBar,
                            rootWhenExpended: classes.commandBarWhenExpended
                        }}
                        maxHeight={rootHeight - 30}
                        entries={commandLogsEntries}
                        downloadButton={{
                            tooltipTitle: t("download as script"),
                            onClick: () =>
                                saveAs(
                                    new Blob([launchScript.content], {
                                        type: "text/plain;charset=utf-8"
                                    }),
                                    launchScript.fileBasename
                                )
                        }}
                        helpDialog={{
                            body: t("api logs help body", {
                                k8CredentialsHref: !k8sCodeSnippets.getIsAvailable()
                                    ? undefined
                                    : routes.account({
                                          tabId: "k8sCodeSnippets"
                                      }).href,
                                myServicesHref: routes.myServices().href,
                                interfacePreferenceHref: routes.account({
                                    tabId: "user-interface"
                                }).href
                            })
                        }}
                        doCollapseOnClickAway={true}
                    />
                )}
                <LauncherMainCard
                    className={classes.mainCard}
                    chartName={chartName}
                    chartSourceLinksNode={t("sources", {
                        helmChartName: chartName,
                        helmChartRepositoryName: resolveLocalizedString(catalogName),
                        labeledHelmChartSourceUrls
                    })}
                    chartIconUrl={chartIconUrl}
                    willOverwriteExistingConfigOnSave={willOverwriteExistingConfigOnSave}
                    isBookmarked={isRestorableConfigSaved}
                    chartVersion={chartVersion}
                    availableChartVersions={availableChartVersions}
                    onChartVersionChange={onChartVersionChange}
                    catalogName={catalogName}
                    labeledHelmChartSourceUrls={labeledHelmChartSourceUrls}
                    myServicesSavedConfigsExtendedLink={
                        myServicesSavedConfigsExtendedLink
                    }
                    onRequestToggleBookmark={onRequestToggleBookmark}
                    helmReleaseName_pinned={helmReleaseName_pinned}
                    friendlyName={friendlyName}
                    onFriendlyNameChange={launcher.changeFriendlyName}
                    isSharedWrap={
                        isShared === undefined
                            ? undefined
                            : {
                                  isShared,
                                  onIsSharedValueChange: launcher.changeIsShared
                              }
                    }
                    onRequestLaunch={launcher.launch}
                    onRequestCancel={onRequestCancel}
                    onRequestRestoreAllDefault={
                        isDefaultConfiguration ? undefined : launcher.restoreAllDefault
                    }
                    onRequestCopyLaunchUrl={
                        isDefaultConfiguration || env.DISABLE_AUTO_LAUNCH
                            ? undefined
                            : onRequestCopyLaunchUrl
                    }
                    s3ProfileSelect={
                        s3ProfileSelect === undefined
                            ? undefined
                            : {
                                  projectS3ConfigLink,
                                  selectedProfileName:
                                      s3ProfileSelect.selectedProfileName,
                                  availableProfileNames:
                                      s3ProfileSelect.availableProfileNames,
                                  onSelectedS3ConfigChange: ({ profileName }) =>
                                      launcher.changeS3Profile({
                                          s3ProfileName: profileName
                                      })
                              }
                    }
                    erroredFormFields={erroredFormFields}
                    dataTextEditorErrorMsg={dataTextEditorErrorMsg}
                />
                {helmValuesSchema_forDataTextEditor !== undefined && (
                    <>
                        <RadioGroup
                            className={classes.modeSwitch}
                            value={isDataEditorModeEnabled ? "editor" : "form"}
                            onChange={event =>
                                setIsDataEditorModeEnabled(
                                    event.target.value === "editor"
                                )
                            }
                        >
                            <FormControlLabel
                                value="form"
                                control={
                                    <Radio
                                        disabled={dataTextEditorErrorMsg !== undefined}
                                    />
                                }
                                label={t("form")}
                            />
                            <FormControlLabel
                                value="editor"
                                control={<Radio />}
                                label={t("editor")}
                            />
                        </RadioGroup>

                        <div className={classes.rootFormWrapper}>
                            <RootFormComponent
                                className={classes.rootForm}
                                rootForm={rootForm}
                                callbacks={{
                                    onAdd: launcher.addArrayItem,
                                    onChange: launcher.changeFormFieldValue,
                                    onRemove,
                                    onFieldErrorChange,
                                    onAutocompletePanelOpen:
                                        launcher.onAutocompletePanelOpen,
                                    onIsAutoInjectedChange
                                }}
                            />
                        </div>
                    </>
                )}

                <div
                    ref={ref_dataTextEditorWrapper}
                    className={classes.dataTextEditorWrapper}
                >
                    <DataTextEditor
                        key={infoAmountInHelmValues}
                        className={classes.dataTextEditor}
                        value={helmValues}
                        jsonSchema={helmValuesSchema_forDataTextEditor}
                        maxHeight={height_dataTextEditorWrapper}
                        onChange={helmValues => {
                            assert(!(helmValues instanceof Array));
                            assert(helmValues !== null);
                            assert(typeof helmValues === "object");
                            launcher.changeHelmValues({ helmValues });
                        }}
                        onErrorMsgChanged={errorMsg =>
                            setDataTextEditorErrorMsg(errorMsg)
                        }
                        additionalValidation={helmValues_candidate => {
                            assert(
                                !getIsAtomic(helmValues_candidate) &&
                                    !(helmValues_candidate instanceof Array)
                            );

                            return launcher.additionalValidation({
                                helmValues_candidate
                            });
                        }}
                        allDefaults={{
                            isChecked:
                                infoAmountInHelmValues === "include values.yaml defaults",
                            onIsCheckedChange: isChecked => {
                                launcher.changeInfoAmountInHelmValues({
                                    infoAmountInHelmValues: isChecked
                                        ? "include values.yaml defaults"
                                        : "user provided"
                                });
                            }
                        }}
                        isJson5Enabled={false}
                    />
                </div>
            </div>
            <LauncherDialogs
                evtAcknowledgeSharingOfConfigConfirmDialogOpen={
                    evtAcknowledgeSharingOfConfigConfirmDialogOpen
                }
                evtAutoLaunchDisabledDialogOpen={evtAutoLaunchDisabledDialogOpen}
                evtNoLongerBookmarkedDialogOpen={evtNoLongerBookmarkedDialogOpen}
                evtGitCredentialsErrorDialogOpen={evtGitCredentialsErrorDialogOpen}
            />
            <MaybeAcknowledgeConfigVolatilityDialog
                evtOpen={evtMaybeAcknowledgeConfigVolatilityDialogOpen}
            />
        </>
    );
}

const { i18n } = declareComponentKeys<
    | {
          K: "sources";
          P: {
              helmChartName: string;
              helmChartRepositoryName: JSX.Element;
              labeledHelmChartSourceUrls: LabeledHelmChartSourceUrls;
          };
          R: JSX.Element;
      }
    | "download as script"
    | {
          K: "api logs help body";
          P: {
              k8CredentialsHref: string | undefined;
              myServicesHref: string;
              interfacePreferenceHref: string;
          };
          R: JSX.Element;
      }
    | "form"
    | "editor"
>()({ Launcher });
export type I18n = typeof i18n;

const useStyles = tss
    .withParams<{
        isCommandBarEnabled: boolean;
        isDataEditorModeEnabled: boolean;
        hasForm: boolean;
    }>()
    .withName({ Launcher })
    .create(({ theme, isCommandBarEnabled, isDataEditorModeEnabled, hasForm }) => {
        const MAX_WIDTH = 1250;

        return {
            root: {
                height: "100%",
                paddingTop: !isCommandBarEnabled
                    ? 0
                    : theme.typography.rootFontSizePx * 1.7 +
                      2 * theme.spacing(2) +
                      theme.spacing(2),
                position: "relative",
                display: "flex",
                flexDirection: "column"
            },
            commandBar: {
                position: "absolute",
                right: 0,
                width: "min(100%, 1250px)",
                top: 0,
                zIndex: 1,
                transition: "opacity 750ms linear"
            },
            commandBarWhenExpended: {
                width: "min(100%, 1450px)",
                transition: "width 70ms linear"
            },
            mainCard: {
                maxWidth: MAX_WIDTH
            },
            modeSwitch: {
                display: "flex",
                flexDirection: "row",
                ...theme.spacing.topBottom("margin", 3)
            },
            rootFormWrapper: {
                flex: 1,
                overflow: "auto",
                display: isDataEditorModeEnabled ? "none" : undefined
            },
            dataTextEditorWrapper: {
                display: isDataEditorModeEnabled ? undefined : "none",
                flex: 1,
                overflow: "visible",
                position: "relative",
                marginTop: !hasForm ? theme.spacing(3) : undefined
            },
            dataTextEditor: {
                position: "absolute",
                width: "100%",
                overflow: "visible"
            },
            rootForm: {
                maxWidth: MAX_WIDTH
            }
        };
    });
