import type { CreateEvt } from "core/bootstrap";
import { Evt } from "evt";
import { onlyIfChanged } from "evt/operators/onlyIfChanged";
import { privateSelectors, protectedSelectors, type RouteParams } from "./selectors";
import { Reflect, id } from "tsafe";
import { name, type State } from "./state";
import { AccessError } from "clean-architecture";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import { assert } from "tsafe";
import { actions } from "./state";
import {
    thunks,
    privateThunks,
    protectedThunks,
    evtAskOverwriteConfirmation,
    evtFileOperationConflict,
    evtDisplayError
} from "./thunks";
import { getIsInside } from "core/tools/S3Uri";
import * as dataExplorer from "core/usecases/dataExplorer";
import { stringifyS3Uri } from "core/tools/S3Uri";
import type { S3Uri } from "core/tools/S3Uri";
import { getObjectRendering } from "./decoupledLogic/objectRendering";
import { same } from "evt/tools/inDepth/same";
import { shellQuote } from "core/tools/shellQuote";

export type OverwriteConfirmationResponse =
    | OverwriteConfirmationResponse.Overwrite
    | OverwriteConfirmationResponse.Skip
    | OverwriteConfirmationResponse.Cancel;

export namespace OverwriteConfirmationResponse {
    type Common = {
        /** Apply this choice to remaining conflicts in the current operation. */
        doRememberChoice: boolean;
    };

    export type Overwrite = Common & {
        action: "overwrite";
    };

    export type Skip = Common & {
        action: "skip";
    };

    /** Cancel the whole operation, including objects that have not been processed yet. */
    export type Cancel = {
        action: "cancel";
    };
}

export type FileOperationConflict =
    | FileOperationConflict.Directory
    | FileOperationConflict.Object;

export namespace FileOperationConflict {
    type Common = {
        operationId: string;
        operationType: State.FileOperation.Request["type"];
    };

    export type Directory = Common & {
        type: "directory";
        sourceS3Uri: S3Uri.TerminatedByDelimiter;
        destinationS3Uri: S3Uri.TerminatedByDelimiter;
        /** Merge authorizes overwrites throughout this subtree, preserving destination-only objects. */
        resolveResponse: (response: Directory.Response) => void;
    };

    export namespace Directory {
        export type Response =
            | Response.Merge
            | OverwriteConfirmationResponse.Skip
            | OverwriteConfirmationResponse.Cancel;

        export namespace Response {
            export type Merge = {
                action: "merge";
                /** Apply to remaining directory conflicts in this operation only. */
                doRememberChoice: boolean;
            };
        }
    }

    export type Object = Common & {
        type: "object";
        sourceS3Uri: S3Uri.NonTerminatedByDelimiter;
        destinationS3Uri: S3Uri.NonTerminatedByDelimiter;
        /** Remembered choices apply to object conflicts, independently of directory choices. */
        resolveResponse: (response: OverwriteConfirmationResponse) => void;
    };
}

export const createEvt = (({ evtAction, dispatch, getState }) => {
    const evt = Evt.create<
        | {
              action: "updateRoute";
              method: "replace" | "push";
              routeParams: RouteParams;
          }
        | {
              action: "ask confirmation for bucket creation attempt";
              bucket: string;
              createBucket: () => Promise<{ isSuccess: boolean }>;
          }
        | {
              action: "ask overwrite confirmation";
              s3Uri: S3Uri.NonTerminatedByDelimiter;
              resolveResponse: (response: OverwriteConfirmationResponse) => void;
          }
        | {
              action: "ask file operation conflict resolution";
              conflict: FileOperationConflict;
          }
        | {
              action: "display error";
              errorMessage: string;
          }
    >();

    evtDisplayError.attach(({ errorMessage }) => {
        evt.post({
            action: "display error",
            errorMessage
        });
    });

    evtAskOverwriteConfirmation.attach(({ s3Uri, resolveResponse }) =>
        evt.post({
            action: "ask overwrite confirmation",
            s3Uri,
            resolveResponse
        })
    );

    evtFileOperationConflict.attach(conflict =>
        evt.post({ action: "ask file operation conflict resolution", conflict })
    );

    evtAction
        .pipe(action => action.usecaseName === name)
        .pipe(() => [privateSelectors.doesListedPrefixHaveFinishedUpload(getState())])
        .pipe(onlyIfChanged())
        .attach(
            doesListedPrefixHaveFinishedUpload => doesListedPrefixHaveFinishedUpload,
            () =>
                dispatch(
                    thunks.listPrefix({
                        s3Uri: privateSelectors.s3Uri(getState()),
                        debounce: false
                    })
                )
        );

    evtAction
        .pipe(action => action.usecaseName === name)
        .pipe(() => [privateSelectors.doesListedPrefixHaveOngoingUpload(getState())])
        .pipe(onlyIfChanged())
        .attach(
            doesListedPrefixHaveOngoingUpload => !doesListedPrefixHaveOngoingUpload,
            () =>
                dispatch(
                    thunks.listPrefix({
                        s3Uri: privateSelectors.s3Uri(getState()),
                        debounce: false
                    })
                )
        );

    evtAction
        .pipe(action => action.usecaseName === name)
        .pipe(() => [privateSelectors.objectRendering_computeMaterial(getState())])
        .pipe(onlyIfChanged())
        .attach(
            eventData => eventData !== undefined,
            async ({ profileName, s3Uri }) => {
                const objectRendering = await getObjectRendering({
                    s3Uri,
                    getDirectDownloadHttpUrl: () =>
                        dispatch(
                            protectedThunks.getObjectHttpUrl({
                                s3Uri,
                                validityDurationSecond_ifNotPublic: 3_600,
                                isForDirectDownload: false
                            })
                        )
                });

                {
                    const computeMaterial_new =
                        privateSelectors.objectRendering_computeMaterial(getState());

                    if (computeMaterial_new === undefined) {
                        return;
                    }

                    if (!same(computeMaterial_new, { profileName, s3Uri })) {
                        return;
                    }
                }

                dispatch(
                    actions.objectRenderingSet({
                        profileName,
                        s3Uri,
                        objectRendering
                    })
                );

                if (objectRendering.renderAs === "dataset") {
                    dispatch(
                        dataExplorer.thunks.load({
                            routeParams: {
                                source: stringifyS3Uri(s3Uri)
                            }
                        })
                    );
                }
            }
        );

    evtAction
        .pipe(action => action.usecaseName === name)
        .attach(
            action => {
                if (action.actionName !== "deletionCompleted") {
                    return false;
                }

                const profileName = privateSelectors.profileName(getState());

                if (profileName !== action.payload.profileName) {
                    return false;
                }

                const s3Uri = privateSelectors.s3Uri(getState());

                if (s3Uri === undefined) {
                    return false;
                }

                const { isTopLevel } = getIsInside({
                    s3UriPrefix: s3Uri,
                    s3Uri: action.payload.s3Uri
                });

                if (!isTopLevel) {
                    return false;
                }

                return true;
            },
            () => {
                dispatch(
                    thunks.listPrefix({
                        s3Uri: privateSelectors.s3Uri(getState()),
                        debounce: false
                    })
                );
            }
        );

    evtAction
        .pipe(action => action.usecaseName === "s3ProfilesManagement")
        .pipe(() => [
            s3ProfilesManagement.selectors.ambientS3Profile(getState())?.profileName
        ])
        .pipe(profileName => profileName !== undefined)
        .pipe(onlyIfChanged())
        .attach(() => {
            dispatch(
                thunks.listPrefix({
                    s3Uri: undefined,
                    debounce: false
                })
            );
        });

    evtAction
        .pipe(
            action =>
                action.usecaseName === name &&
                action.actionName === "listingCompletedSuccessfully"
        )
        .attach(() => {
            const bucket = (() => {
                const s3Uri = privateSelectors.s3Uri(getState());

                assert(s3Uri !== undefined);

                return s3Uri.bucket;
            })();

            const profileName = (() => {
                const profile =
                    s3ProfilesManagement.selectors.ambientS3Profile(getState());
                assert(profile !== undefined);

                return profile.profileName;
            })();

            {
                const wrap =
                    protectedSelectors.bucketPoliciesByBucket(getState())[bucket];

                if (wrap !== undefined && wrap.profileName === profileName) {
                    return;
                }
            }

            dispatch(privateThunks.updateBucketPolicy({ bucket, profileName }));
        });

    evtAction.$attach(
        action => {
            if (action.usecaseName !== name) {
                return null;
            }

            if (action.actionName !== "listingFailed") {
                return null;
            }

            if (
                !action.payload.error.isKnownError ||
                action.payload.error.errorCase !== "no such bucket"
            ) {
                return null;
            }

            const { profileName, s3Uri } = action.payload;

            const s3Profile = s3ProfilesManagement.selectors
                .s3Profiles(getState())
                .find(s3Profile => s3Profile.profileName === profileName);

            assert(s3Profile !== undefined);

            if (
                s3Profile.bookmarks.find(
                    bookmark =>
                        bookmark.isReadonly && bookmark.s3Uri.bucket === s3Uri.bucket
                ) === undefined
            ) {
                return null;
            }

            return [{ profileName, s3Uri }];
        },
        async ({ profileName, s3Uri }) => {
            evt.post({
                action: "ask confirmation for bucket creation attempt",
                bucket: s3Uri.bucket,
                createBucket: async () => {
                    const s3Client = await dispatch(
                        s3ProfilesManagement.protectedThunks.getS3Client({
                            profileName
                        })
                    );

                    const { bucket } = s3Uri;

                    const cmdId = Date.now();

                    dispatch(
                        actions.commandLogIssued({
                            cmds: [
                                {
                                    cmdId,
                                    cmd: `aws s3 mb ${shellQuote(`s3://${bucket}`)}${profileName === "default" ? "" : ` --profile ${shellQuote(profileName)}`}`
                                }
                            ]
                        })
                    );

                    const result = await s3Client.createBucket({ bucket });

                    dispatch(
                        actions.commandLogResponseReceived({
                            cmdId,
                            resp: result.isSuccess
                                ? `Bucket \`s3/${bucket}\` created`
                                : (() => {
                                      switch (result.errorCase) {
                                          case "already exist":
                                              return `Bucket \`s3/${bucket}\` already exists`;
                                          case "access denied":
                                              return `Access denied while creating \`s3/${bucket}\`: ${result.errorMessage}`;
                                          case "unknown":
                                              return `Failed to create \`s3/${bucket}\`: ${result.errorMessage}`;
                                      }
                                  })()
                        })
                    );

                    if (result.isSuccess) {
                        dispatch(thunks.listPrefix({ s3Uri, debounce: false }));
                    }

                    return { isSuccess: result.isSuccess };
                }
            });
        }
    );

    evtAction
        .pipe(() => {
            try {
                return [privateSelectors.routeParams(getState())];
            } catch (error) {
                // NOTE: If it's too early to get the route params, we skip.
                if (!(error instanceof AccessError)) {
                    throw error;
                }

                return null;
            }
        })
        .pipe(onlyIfChanged())
        .pipe([
            (routeParams, { routeParams: routeParams_prev }) => [
                {
                    routeParams,
                    method:
                        routeParams.s3UriWithoutScheme ===
                        routeParams_prev.s3UriWithoutScheme
                            ? "replace"
                            : "push"
                } as const
            ],
            {
                routeParams: id<RouteParams>({
                    s3UriWithoutScheme: ""
                }),
                method: Reflect<"push" | "replace">()
            }
        ])
        .attach(({ method, routeParams }) => {
            evt.post({
                action: "updateRoute",
                method,
                routeParams
            });
        });

    return evt;
}) satisfies CreateEvt;
