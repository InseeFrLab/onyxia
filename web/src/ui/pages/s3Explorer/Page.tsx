import { useEffect } from "react";
import { routes, getRoute, session } from "ui/routes";
import { routeGroup } from "./route";
import { assert, type Equals } from "tsafe";
import { withLoader } from "ui/tools/withLoader";
import { enforceLogin } from "ui/shared/enforceLogin";
import { getCore, useCoreState, getCoreSync } from "core";
import { useEvt } from "evt/hooks";
import { S3ExplorerDialogs, type S3ExplorerDialogsProps } from "./dialogs";
import { useConst } from "powerhooks/useConst";
import { useDomRect } from "powerhooks/useDomRect";
import { Evt } from "evt";
import { S3UriBar } from "ui/shared/codex/S3UriBar";
import { DataGrid } from "ui/pages/dataExplorer/DataGrid";
import CircularProgress from "@mui/material/CircularProgress";
import { useStyles } from "tss";
import {
    S3BookmarksBar,
    type S3BookmarksBarProps
} from "ui/shared/codex/S3Bookmarks/S3BookmarksBar";
import { parseS3Uri, stringifyS3Uri, type S3Uri } from "core/tools/S3Uri";
import { Deferred } from "evt/tools/Deferred";
import { S3ProfileSelect } from "ui/shared/codex/S3ProfileSelect";
import { S3ExplorerMainView } from "ui/shared/codex/S3ExplorerMainView";
import { CommandBar } from "ui/shared/CommandBar";
import { S3BookmarksEntryPointList } from "ui/shared/codex/S3Bookmarks/S3BookmarksEntryPointItem";
import { PageHeader } from "onyxia-ui/PageHeader";
import { customIcons, getIconUrlByName } from "lazy-icons";
import { S3ContextActionButton } from "ui/shared/codex/S3ContextActionButton";
import { declareComponentKeys, useResolveLocalizedString, useTranslation } from "ui/i18n";
import { CodeTextEditor } from "ui/shared/textEditor/CodeTextEditor";
import { Icon } from "onyxia-ui/Icon";
import { Button } from "onyxia-ui/Button";
import { getFileBasenameFromUrl } from "core/tools/triggerBrowserDownload";

const Page = withLoader({
    loader,
    Component: S3Explorer
});
export default Page;

async function loader() {
    const core = await getCore();

    const route = getRoute();
    assert(routeGroup.has(route));

    const shouldEnforceLogin =
        core.functions.s3ExplorerUiController.getShouldEnforceLogin({
            routeParams: route.params
        });

    if (shouldEnforceLogin) {
        await enforceLogin();
    }

    const { routeParams_toSet } = core.functions.s3ExplorerUiController.load({
        routeParams: route.params
    });

    routes.s3Explorer(routeParams_toSet).replace();
}

function useRouteSync() {
    const {
        functions: { s3ExplorerUiController },
        evts: { evtS3ExplorerUiController }
    } = getCoreSync();

    useEffect(
        () =>
            session.listen(route => {
                if (routeGroup.has(route)) {
                    s3ExplorerUiController.notifyRouteParamsExternallyUpdated({
                        routeParams: route.params
                    });
                }
            }),
        []
    );

    useEvt(ctx => {
        evtS3ExplorerUiController.pipe(ctx).attach(
            action => action.action === "updateRoute",
            ({ routeParams, method }) => routes.s3Explorer(routeParams)[method]()
        );
    }, []);
}

function S3Explorer() {
    useRouteSync();

    const dialogProps = useConst(
        (): S3ExplorerDialogsProps => ({
            evtConfirmBucketCreationAttemptDialogOpen: new Evt(),
            evtConfirmOverwriteDialogOpen: new Evt(),
            evtConfirmCustomS3ConfigDeletionDialogOpen: new Evt(),
            evtCreateOrRenameBookmarkDialogOpen: new Evt(),
            evtDirectoryCreationDialogOpen: new Evt(),
            evtMoveDialogOpen: new Evt(),
            evtRenameDialogOpen: new Evt(),
            evtMakePrefixPublicDialogOpen: new Evt(),
            evtDisplayErrorDialogOpen: new Evt(),
            evtS3ProfileDialogOpen: new Evt(),
            evtS3ShareObjectDialogOpen: new Evt(),
            evtS3SharePrefixDialogOpen: new Evt(),
            evtS3FileRequestCreationDialogOpen: new Evt(),
            evtMaybeAcknowledgeConfigVolatilityDialogOpen: new Evt()
        })
    );

    const evtS3ExplorerMainViewAction = useConst(() =>
        Evt.create<"CHOSE FILES TO UPLOAD">()
    );

    const evtS3UriBarAction = useConst(() =>
        Evt.create<{
            action: "display copy feedback";
            s3Uri: S3Uri;
        }>()
    );

    const {
        functions: { s3ExplorerUiController },
        states: {
            s3ExplorerUiController: { getMainView }
        },
        evts: { evtS3ExplorerUiController }
    } = getCoreSync();

    useEvt(ctx => {
        evtS3ExplorerUiController
            .pipe(ctx)
            .attach(
                data => data.action === "ask confirmation for bucket creation attempt",
                ({ bucket, createBucket }) =>
                    dialogProps.evtConfirmBucketCreationAttemptDialogOpen.post({
                        bucket,
                        createBucket
                    })
            )
            .attach(
                data => data.action === "ask overwrite confirmation",
                ({ s3Uri, resolveResponse }) =>
                    dialogProps.evtConfirmOverwriteDialogOpen.post({
                        s3Uri,
                        resolveResponse
                    })
            )
            .attach(
                data => data.action === "display error",
                ({ errorMessage }) =>
                    dialogProps.evtDisplayErrorDialogOpen.post({
                        errorMessage
                    })
            );
    }, []);

    const mainView = useCoreState("s3ExplorerUiController", "mainView");
    const { resolveLocalizedString } = useResolveLocalizedString();
    const { t } = useTranslation({ S3Explorer });

    const { css, cx, theme } = useStyles();

    const { isUserLoggedIn } = useCoreState("userAuthentication", "main");

    const isCommandBarEnabled = (function useClosure() {
        const { isCommandBarEnabled } = useCoreState("userConfigs", "userConfigs");

        if (!isUserLoggedIn) {
            return false;
        }

        return isCommandBarEnabled;
    })();

    const {
        ref: ref_root,
        domRect: { height: rootHeight }
    } = useDomRect();

    const openBookmarkDialog = async (params: { s3Uri: S3Uri }) => {
        const { s3Uri } = params;
        const existingBookmark = mainView.bookmarks.items.find(
            item => stringifyS3Uri(item.s3Uri) === stringifyS3Uri(s3Uri)
        );

        if (existingBookmark?.isReadonly) {
            return;
        }

        const dResult = new Deferred<
            { doProceed: true; displayName: string } | { doProceed: false }
        >();

        dialogProps.evtCreateOrRenameBookmarkDialogOpen.post({
            s3Uri,
            currentDisplayName:
                existingBookmark?.displayName === undefined
                    ? undefined
                    : resolveLocalizedString(existingBookmark.displayName),
            resolveDoProceed: dResult.resolve
        });

        const result = await dResult.pr;

        if (!result.doProceed) {
            return;
        }

        s3ExplorerUiController.updateBookmarkDisplayName({
            s3Uri,
            displayName: result.displayName
        });
    };

    const toggleBookmarkFromDataView = (params: { s3Uri: S3Uri }) => {
        const { s3Uri } = params;
        const existingBookmark = mainView.bookmarks.items.find(
            item => stringifyS3Uri(item.s3Uri) === stringifyS3Uri(s3Uri)
        );

        if (existingBookmark !== undefined) {
            if (!existingBookmark.isReadonly) {
                s3ExplorerUiController.deleteBookmark({ s3Uri });
            }

            return;
        }

        openBookmarkDialog({ s3Uri });
    };

    const props_bookmarkBar = {
        items: mainView.bookmarks.items,
        activeItemS3Uri: mainView.bookmarks.activeItemS3Uri,
        getItemLink: ({ s3Uri }) => {
            const route = getRoute();
            assert(routeGroup.has(route));

            assert(mainView.profileSelect !== undefined);

            return routes.s3Explorer({
                ...route.params,
                s3UriWithoutScheme: stringifyS3Uri(s3Uri).slice("s3://".length),
                profile: mainView.profileSelect.selectedProfile.name
            }).link;
        },
        onDelete: isUserLoggedIn
            ? ({ s3Uri }) => {
                  assert(isUserLoggedIn);
                  s3ExplorerUiController.deleteBookmark({ s3Uri });
              }
            : undefined,
        onRename: isUserLoggedIn
            ? ({ s3Uri }) => openBookmarkDialog({ s3Uri })
            : undefined
    } satisfies S3BookmarksBarProps;

    const onDownload = (params: { s3Uris: S3Uri[] }) => {
        const { s3Uris } = params;

        const [s3Uri, ...rest] = s3Uris;

        assert(s3Uri !== undefined);

        if (rest.length === 0 && !s3Uri.isDelimiterTerminated) {
            s3ExplorerUiController.downloadObject({
                s3Uri
            });
            return;
        }

        s3ExplorerUiController.downloadAsZip({
            s3Uris
        });
    };

    const openDirectoryCreationDialog = async () => {
        assert(!mainView.directoryCreationButton.isDisabled);

        const dPrefixSegment = new Deferred<string | undefined>();

        dialogProps.evtDirectoryCreationDialogOpen.post({
            exclude: mainView.directoryCreationButton.exclude,
            resolveDoProceed: result => {
                dPrefixSegment.resolve(
                    result.doProceed ? result.prefixSegment : undefined
                );
            }
        });

        const prefixSegment = await dPrefixSegment.pr;

        if (prefixSegment === undefined) {
            return;
        }

        s3ExplorerUiController.createDirectory({ prefixSegment });
    };

    const openRenameDialog = ({ s3Uri }: { s3Uri: S3Uri }) => {
        const profileName = mainView.profileSelect?.selectedProfile.name;

        if (profileName === undefined) {
            return;
        }

        dialogProps.evtRenameDialogOpen.post({
            s3Uri,
            resolveDoProceed: result => {
                if (
                    !result.doProceed ||
                    getMainView().profileSelect?.selectedProfile.name !== profileName
                ) {
                    return;
                }

                void s3ExplorerUiController.rename({
                    s3Uri,
                    newBasename: result.newBasename
                });
            }
        });
    };

    const openMoveDialog = ({ s3Uris }: { s3Uris: S3Uri[] }) => {
        const profileName = mainView.profileSelect?.selectedProfile.name;
        const source = s3Uris[0];

        if (profileName === undefined || source === undefined) {
            return;
        }

        const location = mainView.uriBar.s3Uri?.s3Uri ?? source;
        const useParent =
            !location.isDelimiterTerminated ||
            s3Uris.some(s3Uri => stringifyS3Uri(s3Uri) === stringifyS3Uri(location));

        dialogProps.evtMoveDialogOpen.post({
            s3Uris,
            initialDestination: stringifyS3Uri({
                ...location,
                isDelimiterTerminated: true,
                keySegments: useParent
                    ? location.keySegments.slice(0, -1)
                    : location.keySegments
            }),
            loadDirectories: async directory => {
                const s3Uri = parseS3Uri({
                    value: directory,
                    delimiter: source.delimiter
                });
                assert(s3Uri.isDelimiterTerminated);
                const result = await s3ExplorerUiController.listFileOperationDestination({
                    profileName,
                    s3Uri
                });

                if (!result.isSuccess) {
                    throw new Error(
                        `${directory}: ${result.isKnownError ? result.errorCase : result.errorMessage}`
                    );
                }

                return result.prefixes.map(s3Uri => ({
                    name: s3Uri.keySegments.at(-1) ?? s3Uri.bucket,
                    uri: stringifyS3Uri(s3Uri)
                }));
            },
            resolveDoProceed: result => {
                if (
                    !result.doProceed ||
                    getMainView().profileSelect?.selectedProfile.name !== profileName
                ) {
                    return;
                }

                void s3ExplorerUiController.move({
                    s3Uris,
                    destinationS3Uri: result.destinationS3Uri
                });
            }
        });
    };

    const onRequestFiles = ({ s3Uri }: { s3Uri: S3Uri.TerminatedByDelimiter }) =>
        dialogProps.evtS3FileRequestCreationDialogOpen.post({
            s3Uri,
            onCreateEmptyFolder: () => {
                void openDirectoryCreationDialog();
            }
        });

    return (
        <>
            <S3ExplorerDialogs {...dialogProps} />
            <div
                ref={ref_root}
                className={css({
                    height: "100%",
                    position: "relative",
                    display: "flex",
                    flexDirection: "column"
                })}
            >
                <div
                    className={css({
                        display: "flex",
                        flexWrap: "nowrap",
                        alignItems: "flex-start",
                        gap: theme.spacing(3),
                        marginBottom: theme.spacing(2)
                    })}
                >
                    <div
                        className={css({
                            flex: "0 0 auto",
                            minWidth: 0
                        })}
                    >
                        <PageHeader
                            classes={{
                                root: css({ marginBottom: 0 }),
                                title: css({ paddingBottom: 3 })
                            }}
                            mainIcon={customIcons.filesSvgUrl}
                            title={t("page header title")}
                            helpTitle={undefined}
                            helpContent={<></>}
                            titleCollapseParams={{
                                behavior: "controlled",
                                isCollapsed: false
                            }}
                            helpCollapseParams={{
                                behavior: "controlled",
                                isCollapsed: true
                            }}
                        />
                    </div>

                    {isCommandBarEnabled && mainView.commandLogsEntries.length !== 0 && (
                        <div
                            className={css({
                                flex: 1,
                                minWidth: 0,
                                height:
                                    theme.typography.rootFontSizePx * 1.7 +
                                    2 * theme.spacing(2),
                                position: "relative"
                            })}
                        >
                            <CommandBar
                                classes={{
                                    root: css({
                                        position: "absolute",
                                        right: 0,
                                        width: "min(100%, 700px)",
                                        top: 0,
                                        zIndex: 1,
                                        transition: "opacity 750ms linear"
                                    }),
                                    rootWhenExpended: css({
                                        width: "min(100%, 1450px)",
                                        transition: "width 70ms linear"
                                    })
                                }}
                                entries={mainView.commandLogsEntries}
                                maxHeight={rootHeight - 30}
                                doCollapseOnClickAway={false}
                            />
                        </div>
                    )}
                </div>

                {(() => {
                    if (mainView.profileSelect === undefined) {
                        return (
                            <div
                                className={css({
                                    flex: 1,
                                    minHeight: 320,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: theme.spacing(1.5),
                                    padding: theme.spacing(4),
                                    textAlign: "center"
                                })}
                            >
                                <div
                                    className={css({
                                        width: 56,
                                        height: 56,
                                        borderRadius: 8,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        backgroundColor:
                                            theme.colors.useCases.surfaces.surface2
                                    })}
                                >
                                    <Icon
                                        icon={getIconUrlByName("Storage")}
                                        size="large"
                                    />
                                </div>
                                <div
                                    className={css({
                                        ...theme.typography.variants["label 1"].style,
                                        color: theme.colors.useCases.typography
                                            .textPrimary
                                    })}
                                >
                                    {t("no profile title")}
                                </div>
                                <div
                                    className={css({
                                        maxWidth: 520,
                                        color: theme.colors.useCases.typography
                                            .textSecondary,
                                        lineHeight: 1.6
                                    })}
                                >
                                    {t("no profile description")}
                                </div>
                                {isUserLoggedIn && (
                                    <Button
                                        className={css({ marginTop: theme.spacing(1) })}
                                        startIcon={getIconUrlByName("Add")}
                                        onClick={() =>
                                            dialogProps.evtS3ProfileDialogOpen.post(
                                                "create"
                                            )
                                        }
                                    >
                                        {t("create profile")}
                                    </Button>
                                )}
                            </div>
                        );
                    }

                    return (
                        <div
                            className={css({
                                flex: 1,
                                minHeight: 0,
                                display: "flex",
                                flexDirection: "column",
                                paddingRight: theme.spacing(3)
                            })}
                        >
                            <div
                                className={css({
                                    display: "flex",
                                    alignItems: "center",
                                    gap: theme.spacing(2),
                                    width: "100%",
                                    minWidth: 0
                                })}
                            >
                                <S3ContextActionButton
                                    icon={getIconUrlByName("ArrowBack")}
                                    label={t("back")}
                                    disabled={mainView.isBackButtonDisabled}
                                    onClick={s3ExplorerUiController.navigateBack}
                                />
                                <S3ContextActionButton
                                    icon={getIconUrlByName("Refresh")}
                                    label={t("refresh")}
                                    disabled={mainView.isReloadButtonDisabled}
                                    onClick={s3ExplorerUiController.reloadCurrentPrefix}
                                />
                                <S3ProfileSelect
                                    availableProfileNames={
                                        mainView.profileSelect.availableProfileNames
                                    }
                                    selectedProfile={
                                        mainView.profileSelect.selectedProfile
                                    }
                                    onSelectedProfileChange={
                                        s3ExplorerUiController.updateSelectedS3Profile
                                    }
                                    onEditProfile={() =>
                                        dialogProps.evtS3ProfileDialogOpen.post("detail")
                                    }
                                    onCreateNewProfile={
                                        isUserLoggedIn
                                            ? () => {
                                                  dialogProps.evtS3ProfileDialogOpen.post(
                                                      "create"
                                                  );
                                              }
                                            : undefined
                                    }
                                />
                                <S3UriBar
                                    className={css({
                                        flex: 1,
                                        minWidth: 0
                                    })}
                                    s3Uri={mainView.uriBar.s3Uri}
                                    hints={mainView.uriBar.hints}
                                    areHintsLoading={mainView.isListing}
                                    onS3UriChange={({ s3Uri, isHintSelection }) =>
                                        s3ExplorerUiController.listPrefix({
                                            s3Uri,
                                            debounce:
                                                !isHintSelection &&
                                                !s3Uri?.isDelimiterTerminated
                                        })
                                    }
                                    onToggleBookmark={
                                        !isUserLoggedIn ||
                                        (mainView.uriBar.bookmarkStatus.isBookmarked &&
                                            mainView.uriBar.bookmarkStatus.isReadonly)
                                            ? undefined
                                            : ({ s3Uri }) => {
                                                  assert(isUserLoggedIn);

                                                  const getDisplayName = () => {
                                                      const dResult = new Deferred<
                                                          | {
                                                                doProceed: true;
                                                                displayName: string;
                                                            }
                                                          | { doProceed: false }
                                                      >();

                                                      dialogProps.evtCreateOrRenameBookmarkDialogOpen.post(
                                                          {
                                                              s3Uri,
                                                              currentDisplayName:
                                                                  undefined,
                                                              resolveDoProceed:
                                                                  dResult.resolve
                                                          }
                                                      );

                                                      return dResult.pr;
                                                  };

                                                  s3ExplorerUiController.toggleIsS3UriBookmarked(
                                                      {
                                                          getDisplayName
                                                      }
                                                  );
                                              }
                                    }
                                    isBookmarked={
                                        mainView.uriBar.bookmarkStatus.isBookmarked
                                    }
                                    publicAccessAction={
                                        mainView.uriBar.publicAccessAction
                                    }
                                    onChangePrefixPolicy={async ({ action, s3Uri }) => {
                                        const dDoProceed = new Deferred<boolean>();

                                        dialogProps.evtMakePrefixPublicDialogOpen.post({
                                            s3Uri,
                                            action,
                                            resolveDoProceed: dDoProceed.resolve
                                        });

                                        if (!(await dDoProceed.pr)) {
                                            return;
                                        }

                                        s3ExplorerUiController.toggleS3UriPublicPrivatePolicy(
                                            { s3Uri }
                                        );
                                    }}
                                    shouldShowShareAction={
                                        mainView.uriBar.shouldShowShareAction
                                    }
                                    onSharePrefix={({ s3Uri }) => {
                                        assert(
                                            mainView.profileNameForSharing !== undefined
                                        );

                                        dialogProps.evtS3SharePrefixDialogOpen.post({
                                            s3Uri,
                                            anonymousProfileName:
                                                mainView.profileNameForSharing
                                        });
                                    }}
                                    shouldShowRequestFilesAction={
                                        mainView.uriBar.shouldShowRequestFilesAction
                                    }
                                    onRequestFiles={onRequestFiles}
                                    uploadFiles={{
                                        disabled: mainView.isUploadButtonDisabled,
                                        callback: () =>
                                            evtS3ExplorerMainViewAction.post(
                                                "CHOSE FILES TO UPLOAD"
                                            )
                                    }}
                                    createDirectory={{
                                        disabled:
                                            mainView.directoryCreationButton.isDisabled,
                                        callback: () => {
                                            void openDirectoryCreationDialog();
                                        }
                                    }}
                                    evtAction={evtS3UriBarAction}
                                    onDuplicate={s3Uri =>
                                        s3ExplorerUiController.duplicate({ s3Uri })
                                    }
                                    onMove={s3Uri => openMoveDialog({ s3Uris: [s3Uri] })}
                                    onRename={s3Uri => openRenameDialog({ s3Uri })}
                                />
                                <S3ContextActionButton
                                    icon={getIconUrlByName("UploadFileOutlined")}
                                    label={t("upload")}
                                    disabled={mainView.isUploadButtonDisabled}
                                    onClick={() =>
                                        evtS3ExplorerMainViewAction.post(
                                            "CHOSE FILES TO UPLOAD"
                                        )
                                    }
                                />
                                <S3ContextActionButton
                                    icon={getIconUrlByName("CreateNewFolderOutlined")}
                                    label={t("create new folder")}
                                    disabled={mainView.directoryCreationButton.isDisabled}
                                    onClick={() => {
                                        void openDirectoryCreationDialog();
                                    }}
                                />
                            </div>

                            {mainView.uriBar.s3Uri !== undefined && (
                                <S3BookmarksBar
                                    {...props_bookmarkBar}
                                    className={css({
                                        marginTop: theme.spacing(2),
                                        marginBottom: theme.spacing(2),
                                        minWidth: 0
                                    })}
                                />
                            )}

                            {mainView.uriBar.s3Uri === undefined && (
                                <S3BookmarksEntryPointList
                                    {...props_bookmarkBar}
                                    className={css({
                                        marginTop: theme.spacing(5),
                                        marginBottom: theme.spacing(2),
                                        minWidth: 0,
                                        flex: 1,
                                        overflow: "auto"
                                    })}
                                />
                            )}

                            {mainView.isListing &&
                                mainView.listedPrefix === undefined && (
                                    <div
                                        className={css({
                                            flex: 1,
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center"
                                        })}
                                    >
                                        <CircularProgress />
                                    </div>
                                )}

                            {mainView.listedPrefix !== undefined && (
                                <S3ExplorerMainView
                                    className={css({
                                        flex:
                                            mainView.listedPrefix.isErrored ||
                                            !mainView.listedPrefix.isFullyQualifiedUri
                                                ? 1
                                                : undefined
                                    })}
                                    isListing={mainView.isListing}
                                    listedPrefix={mainView.listedPrefix}
                                    profileNameForSharing={mainView.profileNameForSharing}
                                    canRequestFilesIfEmpty={
                                        mainView.uriBar.shouldShowRequestFilesAction
                                    }
                                    onNavigateBack={s3ExplorerUiController.navigateBack}
                                    onNavigate={({ s3Uri }) =>
                                        s3ExplorerUiController.listPrefix({
                                            s3Uri,
                                            debounce: false
                                        })
                                    }
                                    onPutObjects={s3ExplorerUiController.putObjects}
                                    onCreateDirectory={
                                        s3ExplorerUiController.createDirectory
                                    }
                                    onDelete={s3ExplorerUiController.delete}
                                    onDuplicate={({ s3Uris }) => {
                                        for (const s3Uri of s3Uris) {
                                            void s3ExplorerUiController.duplicate({
                                                s3Uri
                                            });
                                        }
                                    }}
                                    onMove={openMoveDialog}
                                    onRename={openRenameDialog}
                                    onDownload={onDownload}
                                    onChangePrefixPolicy={async ({ action, s3Uri }) => {
                                        const dDoProceed = new Deferred<boolean>();

                                        dialogProps.evtMakePrefixPublicDialogOpen.post({
                                            s3Uri,
                                            action,
                                            resolveDoProceed: doProceed => {
                                                dDoProceed.resolve(doProceed);
                                            }
                                        });

                                        if (!(await dDoProceed.pr)) {
                                            return;
                                        }

                                        s3ExplorerUiController.toggleS3UriPublicPrivatePolicy(
                                            { s3Uri }
                                        );
                                    }}
                                    onShareObject={({ s3Uri }) => {
                                        dialogProps.evtS3ShareObjectDialogOpen.post({
                                            s3Uri
                                        });
                                    }}
                                    onSharePrefix={({ s3Uri, anonymousProfileName }) =>
                                        dialogProps.evtS3SharePrefixDialogOpen.post({
                                            s3Uri,
                                            anonymousProfileName
                                        })
                                    }
                                    onRequestFiles={onRequestFiles}
                                    onBookmark={
                                        isUserLoggedIn
                                            ? toggleBookmarkFromDataView
                                            : undefined
                                    }
                                    bookmarkedS3Uris={mainView.bookmarks.items.map(
                                        item => item.s3Uri
                                    )}
                                    evtAction={evtS3ExplorerMainViewAction}
                                    isUploadDisabled={mainView.isUploadButtonDisabled}
                                    onDisplayCopyFeedback={({ s3Uri }) =>
                                        evtS3UriBarAction.post({
                                            action: "display copy feedback",
                                            s3Uri
                                        })
                                    }
                                />
                            )}
                            {mainView.objectRendering !== undefined &&
                                (() => {
                                    const { objectRendering } = mainView;

                                    const objectPreviewClassName = css({
                                        flex: 1,
                                        minHeight: 0,
                                        minWidth: 0,
                                        display: "flex",
                                        marginTop: theme.spacing(3),
                                        overflow: "hidden"
                                    });

                                    const objectPreviewFrameClassName = cx(
                                        objectPreviewClassName,
                                        css({
                                            justifyContent: "center",
                                            alignItems: "center",
                                            backgroundColor:
                                                theme.colors.useCases.surfaces.surface1,
                                            border: `1px solid ${theme.colors.useCases.surfaces.surface2}`,
                                            borderRadius: theme.spacing(1)
                                        })
                                    );

                                    const objectPreviewMaxHeight = Math.max(
                                        rootHeight - 240,
                                        240
                                    );

                                    switch (objectRendering.renderAs) {
                                        case "dataset":
                                            return (
                                                <DataExplorer
                                                    className={css({
                                                        flex: 1,
                                                        overflow: "hidden"
                                                    })}
                                                />
                                            );
                                        case "code":
                                            return (
                                                <div className={objectPreviewClassName}>
                                                    <CodeTextEditor
                                                        className={css({
                                                            flex: 1,
                                                            minWidth: 0,
                                                            overflow: "hidden"
                                                        })}
                                                        maxHeight={objectPreviewMaxHeight}
                                                        fallback={
                                                            <div
                                                                className={css({
                                                                    flex: 1,
                                                                    display: "flex",
                                                                    justifyContent:
                                                                        "center",
                                                                    alignItems: "center"
                                                                })}
                                                            >
                                                                <CircularProgress />
                                                            </div>
                                                        }
                                                        language={
                                                            objectRendering.language
                                                        }
                                                        value={objectRendering.code}
                                                        onChange={undefined}
                                                    />
                                                </div>
                                            );
                                        case "image":
                                            return (
                                                <div
                                                    className={
                                                        objectPreviewFrameClassName
                                                    }
                                                >
                                                    <img
                                                        className={css({
                                                            display: "block",
                                                            maxWidth: "100%",
                                                            maxHeight: "100%",
                                                            width: "auto",
                                                            height: "auto",
                                                            objectFit: "contain"
                                                        })}
                                                        src={objectRendering.url}
                                                        alt={getFileBasenameFromUrl(
                                                            objectRendering.url
                                                        )}
                                                    />
                                                </div>
                                            );
                                        case "video":
                                            return (
                                                <div
                                                    className={
                                                        objectPreviewFrameClassName
                                                    }
                                                >
                                                    <video
                                                        className={css({
                                                            display: "block",
                                                            maxWidth: "100%",
                                                            maxHeight: "100%",
                                                            width: "100%",
                                                            height: "100%",
                                                            objectFit: "contain"
                                                        })}
                                                        controls
                                                        playsInline
                                                        autoPlay
                                                        preload="metadata"
                                                        src={objectRendering.url}
                                                    />
                                                </div>
                                            );
                                        case "audio":
                                            return (
                                                <div
                                                    className={
                                                        objectPreviewFrameClassName
                                                    }
                                                >
                                                    <audio
                                                        className={css({
                                                            display: "block",
                                                            width: "min(100%, 640px)"
                                                        })}
                                                        controls
                                                        preload="metadata"
                                                        src={objectRendering.url}
                                                    />
                                                </div>
                                            );
                                        case "pdf":
                                            return (
                                                <div className={objectPreviewClassName}>
                                                    <iframe
                                                        className={css({
                                                            flex: 1,
                                                            minWidth: 0,
                                                            border: 0
                                                        })}
                                                        src={objectRendering.url}
                                                        title={getFileBasenameFromUrl(
                                                            objectRendering.url
                                                        )}
                                                    />
                                                </div>
                                            );
                                        case "download button":
                                            return (
                                                <div
                                                    className={
                                                        objectPreviewFrameClassName
                                                    }
                                                >
                                                    <button
                                                        type="button"
                                                        className={css({
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            gap: theme.spacing(2),
                                                            maxWidth: "min(100%, 420px)",
                                                            padding: theme.spacing(5),
                                                            border: 0,
                                                            borderRadius:
                                                                theme.spacing(1),
                                                            backgroundColor:
                                                                theme.colors.useCases
                                                                    .surfaces.surface2,
                                                            color: theme.colors.useCases
                                                                .typography.textPrimary,
                                                            cursor: "pointer",
                                                            ...theme.typography.variants[
                                                                "body 1"
                                                            ].style,
                                                            "&:hover": {
                                                                backgroundColor:
                                                                    theme.colors.useCases
                                                                        .surfaces
                                                                        .surface3,
                                                                color: theme.colors
                                                                    .useCases.typography
                                                                    .textFocus
                                                            },
                                                            "&:focus-visible": {
                                                                outline: `2px solid ${theme.colors.useCases.typography.textFocus}`,
                                                                outlineOffset: 2
                                                            }
                                                        })}
                                                        onClick={() =>
                                                            s3ExplorerUiController.downloadObject(
                                                                {
                                                                    s3Uri: objectRendering.s3Uri
                                                                }
                                                            )
                                                        }
                                                        aria-label={t("download file")}
                                                    >
                                                        <Icon
                                                            icon={getIconUrlByName(
                                                                "FileDownload"
                                                            )}
                                                            size="large"
                                                        />
                                                        <span>{t("download file")}</span>
                                                    </button>
                                                </div>
                                            );
                                        default:
                                            assert<Equals<typeof objectRendering, never>>;
                                    }
                                })()}
                        </div>
                    );
                })()}
            </div>
        </>
    );
}

function DataExplorer(props: { className?: string }) {
    const { className } = props;

    const { dataGridView } = useCoreState("dataExplorer", "view");

    const { cx, css, theme } = useStyles();

    if (dataGridView === undefined) {
        return (
            <div
                className={cx(
                    css({
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    }),
                    className
                )}
            >
                <CircularProgress />
            </div>
        );
    }

    return (
        <div
            className={cx(
                css({
                    marginTop: theme.spacing(3),
                    overflowY: "hidden",
                    overflowX: "auto"
                }),
                className
            )}
        >
            <DataGrid />
        </div>
    );
}

const { i18n } = declareComponentKeys<
    | "page header title"
    | "no profile title"
    | "no profile description"
    | "create profile"
    | "back"
    | "refresh"
    | "upload"
    | "create new folder"
    | "download file"
>()({ S3Explorer });
export type I18n = typeof i18n;
