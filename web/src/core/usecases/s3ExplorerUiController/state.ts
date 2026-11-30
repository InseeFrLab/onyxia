import { assert, id } from "tsafe";
import { createUsecaseActions } from "clean-architecture";
import { type S3Uri, stringifyS3Uri, getIsInside } from "core/tools/S3Uri";
import { same } from "evt/tools/inDepth/same";
import type { BucketPolicies } from "./decoupledLogic/bucketPolicies";
import type { ObjectRendering } from "./decoupledLogic/objectRendering";
import type { S3Client } from "core/ports/S3Client";

//All explorer paths are expected to be absolute (start with /)

export type State = {
    commandLogsEntries: State.CommandLogsEntry[];
    uploads: State.Upload[];
    fileOperations: State.FileOperation[];
    deletions: State.Deletion[];
    listedPrefixByProfile: Record<string, State.ListedPrefix | undefined>;
    bucketPoliciesByBucket: Record<
        string,
        { bucketPolicies: BucketPolicies | undefined; profileName: string } | undefined
    >;
};

export namespace State {
    export type CommandLogsEntry = {
        cmdId: number;
        cmd: string;
        resp: string | undefined;
    };

    export type Upload = {
        profileName: string;
        s3Uri: S3Uri.NonTerminatedByDelimiter;
        size: number;
        completionPercent: number;
        uploadStartTime: number;
        erroredErrorMessage: string | undefined;
    };

    export type Deletion = {
        profileName: string;
        s3Uri: S3Uri;
    };

    /** One rename, copy, or move request, potentially covering many objects. */
    export type FileOperation =
        | FileOperation.Rename
        | FileOperation.Copy
        | FileOperation.Move;

    export namespace FileOperation {
        type Common = {
            operationId: string;
            profileName: string;
            operationStartTime: number;
            status: "running" | "completed" | "errored" | "canceled";
            /** Totals remain unknown until recursive enumeration finishes. */
            isListingComplete: boolean;
            objects: FileOperation.Object[];
            erroredErrorMessage: string | undefined;
        };

        export type Rename = Common & Request.Rename;

        export type Copy = Common & Request.Copy;

        export type Move = Common & Request.Move;

        export type Request = Request.Rename | Request.Copy | Request.Move;

        export namespace Request {
            type Common = {
                s3Uris: S3Uri[];
                destinationS3Uri: S3Uri.TerminatedByDelimiter;
            };

            export type Rename = {
                type: "rename";
                s3Uri: S3Uri;
                newBasename: string;
            };

            export type Copy = Common & {
                type: "copy";
            };

            export type Move = Common & {
                type: "move";
            };
        }

        export type Object = {
            sourceS3Uri: S3Uri.NonTerminatedByDelimiter;
            destinationS3Uri: S3Uri.NonTerminatedByDelimiter;
            size: number;
            copyCompletionPercent: number;
            /** For rename/move, true only after the source has also been deleted. */
            isCompleted: boolean;
            erroredErrorMessage: string | undefined;
        };
    }

    export type ListedPrefix = {
        next:
            | {
                  s3Uri: S3Uri;
                  error: ListedPrefix.Error | undefined;
              }
            | undefined;
        current:
            | {
                  s3Uri: S3Uri;
                  items: ListedPrefix.Item[];
                  objectRendering: undefined | ObjectRendering;
              }
            | undefined;
    };

    export namespace ListedPrefix {
        export type Error = S3Client.ListObjectsReturn.Error;

        export type Item = Item.Prefix | Item.Object;

        export namespace Item {
            export type Prefix = {
                type: "prefix";
                s3Uri: S3Uri.TerminatedByDelimiter;
            };

            export type Object = {
                type: "object";
                s3Uri: S3Uri.NonTerminatedByDelimiter;
                size: number;
                lastModified: number;
            };
        }
    }
}

export const name = "s3ExplorerUiController";

export const { reducer, actions } = createUsecaseActions({
    name,
    initialState: id<State>({
        commandLogsEntries: [],
        uploads: [],
        fileOperations: [],
        deletions: [],
        listedPrefixByProfile: {},
        bucketPoliciesByBucket: {}
    }),
    reducers: {
        fileOperationStarted: (
            state,
            {
                payload
            }: {
                payload: State.FileOperation.Request & {
                    operationId: string;
                    profileName: string;
                };
            }
        ) => {
            assert(
                !state.fileOperations.some(op => op.operationId === payload.operationId)
            );
            state.fileOperations.push({
                ...payload,
                operationStartTime: Date.now(),
                status: "running",
                isListingComplete: false,
                objects: [],
                erroredErrorMessage: undefined
            });
        },
        fileOperationObjectsListed: (
            state,
            {
                payload
            }: {
                payload: {
                    operationId: string;
                    objects: Pick<
                        State.FileOperation.Object,
                        "sourceS3Uri" | "destinationS3Uri" | "size"
                    >[];
                };
            }
        ) => {
            const { operationId, objects } = payload;

            const operation = state.fileOperations.find(
                operation => operation.operationId === operationId
            );
            assert(operation !== undefined);
            assert(operation.status === "running");
            assert(!operation.isListingComplete);
            const objectsBySource = new Map(
                operation.objects.map(object => [
                    stringifyS3Uri(object.sourceS3Uri),
                    object
                ])
            );

            for (const object of objects) {
                assert(Number.isSafeInteger(object.size) && object.size >= 0);
                const key = stringifyS3Uri(object.sourceS3Uri);
                const existing = objectsBySource.get(key);

                if (existing !== undefined) {
                    assert(same(existing.destinationS3Uri, object.destinationS3Uri));
                    assert(existing.size === object.size);
                    continue;
                }

                const entry: State.FileOperation.Object = {
                    ...object,
                    copyCompletionPercent: 0,
                    isCompleted: false,
                    erroredErrorMessage: undefined
                };
                operation.objects.push(entry);
                objectsBySource.set(key, entry);

                if (operation.type === "move" || operation.type === "rename") {
                    state.uploads
                        .filter(
                            upload =>
                                upload.profileName === operation.profileName &&
                                same(object.sourceS3Uri, upload.s3Uri) &&
                                upload.completionPercent === 100
                        )
                        .forEach(upload => {
                            const index = state.uploads.indexOf(upload);

                            assert(index !== -1);

                            state.uploads.splice(index, 1);
                        });
                }
            }
        },
        fileOperationListingCompleted: (
            state,
            { payload }: { payload: { operationId: string } }
        ) => {
            const operation = state.fileOperations.find(
                operation => operation.operationId === payload.operationId
            );
            assert(operation !== undefined);
            assert(operation.status === "running");
            assert(!operation.isListingComplete);
            operation.isListingComplete = true;
        },
        fileOperationObjectProgressReported: (
            state,
            {
                payload
            }: {
                payload: {
                    operationId: string;
                    sourceS3Uri: S3Uri.NonTerminatedByDelimiter;
                    completionPercent: number;
                };
            }
        ) => {
            const operation = state.fileOperations.find(
                operation => operation.operationId === payload.operationId
            );
            assert(operation !== undefined);
            assert(operation.status === "running");
            const object = operation.objects.find(object =>
                same(object.sourceS3Uri, payload.sourceS3Uri)
            );
            assert(object !== undefined);
            assert(!object.isCompleted && object.erroredErrorMessage === undefined);
            assert(
                Number.isFinite(payload.completionPercent) &&
                    payload.completionPercent >= object.copyCompletionPercent &&
                    payload.completionPercent <= 100
            );
            object.copyCompletionPercent = payload.completionPercent;
        },
        fileOperationObjectCompleted: (
            state,
            {
                payload
            }: {
                payload: {
                    operationId: string;
                    sourceS3Uri: S3Uri.NonTerminatedByDelimiter;
                };
            }
        ) => {
            const { operationId, sourceS3Uri } = payload;

            const operation = state.fileOperations.find(
                operation => operation.operationId === operationId
            );
            assert(operation !== undefined);
            assert(operation.status === "running");
            const object = operation.objects.find(object =>
                same(object.sourceS3Uri, sourceS3Uri)
            );
            assert(object !== undefined);
            assert(!object.isCompleted && object.erroredErrorMessage === undefined);
            assert(object.copyCompletionPercent === 100);
            object.isCompleted = true;
        },
        fileOperationObjectErrored: (
            state,
            {
                payload
            }: {
                payload: {
                    operationId: string;
                    sourceS3Uri: S3Uri.NonTerminatedByDelimiter;
                    erroredErrorMessage: string;
                };
            }
        ) => {
            const operation = state.fileOperations.find(
                operation => operation.operationId === payload.operationId
            );
            assert(operation !== undefined);
            assert(operation.status === "running");
            const object = operation.objects.find(object =>
                same(object.sourceS3Uri, payload.sourceS3Uri)
            );
            assert(object !== undefined);
            assert(!object.isCompleted && object.erroredErrorMessage === undefined);
            object.erroredErrorMessage = payload.erroredErrorMessage;
        },
        fileOperationCompleted: (
            state,
            { payload }: { payload: { operationId: string } }
        ) => {
            const operation = state.fileOperations.find(
                operation => operation.operationId === payload.operationId
            );
            assert(operation !== undefined);
            assert(operation.status === "running");
            assert(operation.isListingComplete);
            assert(
                operation.objects.every(
                    object =>
                        object.isCompleted || object.erroredErrorMessage !== undefined
                )
            );
            operation.status = operation.objects.some(
                object => object.erroredErrorMessage !== undefined
            )
                ? "errored"
                : "completed";
        },
        fileOperationErrored: (
            state,
            { payload }: { payload: { operationId: string; erroredErrorMessage: string } }
        ) => {
            const operation = state.fileOperations.find(
                operation => operation.operationId === payload.operationId
            );
            assert(operation !== undefined);
            assert(operation.status === "running");
            operation.status = "errored";
            operation.erroredErrorMessage = payload.erroredErrorMessage;
        },
        fileOperationCanceled: (
            state,
            { payload }: { payload: { operationId: string } }
        ) => {
            const operation = state.fileOperations.find(
                operation => operation.operationId === payload.operationId
            );
            assert(operation !== undefined);
            assert(operation.status === "running");
            operation.status = "canceled";
        },
        /** Dismiss finished feedback without discarding ongoing work. */
        fileOperationsFlushed: state => {
            state.fileOperations = state.fileOperations.filter(
                op => op.status === "running"
            );
        },
        bucketPoliciesUpdated: (
            state,
            {
                payload
            }: {
                payload: {
                    bucket: string;
                    profileName: string;
                    bucketPolicies: BucketPolicies | undefined;
                };
            }
        ) => {
            const { bucket, profileName, bucketPolicies } = payload;

            state.bucketPoliciesByBucket[bucket] = { profileName, bucketPolicies };
        },
        putObjectStarted: (
            state,
            {
                payload
            }: {
                payload: {
                    objects: {
                        profileName: string;
                        s3Uri: S3Uri.NonTerminatedByDelimiter;
                        size: number;
                    }[];
                };
            }
        ) => {
            const { objects } = payload;

            const uploads_errored = state.uploads.filter(
                upload => upload.erroredErrorMessage !== undefined
            );

            const now = Date.now();

            for (const { profileName, s3Uri, size } of objects) {
                retry_case: {
                    const upload_errored = uploads_errored.find(
                        upload_errored =>
                            upload_errored.profileName === profileName &&
                            same(upload_errored.s3Uri, s3Uri)
                    );

                    if (upload_errored === undefined) {
                        break retry_case;
                    }

                    upload_errored.completionPercent = 0;
                    upload_errored.erroredErrorMessage = undefined;
                    upload_errored.uploadStartTime = now;

                    continue;
                }

                state.uploads.push({
                    profileName,
                    s3Uri,
                    size,
                    completionPercent: 0,
                    uploadStartTime: now,
                    erroredErrorMessage: undefined
                });
            }
        },
        uploadFlushed: state => {
            state.uploads = [];
        },
        uploadCanceled: (
            state,
            {
                payload
            }: { payload: { profileName: string; s3Uri: S3Uri.NonTerminatedByDelimiter } }
        ) => {
            const { profileName, s3Uri } = payload;

            const upload_toDelete = state.uploads.find(
                upload => upload.profileName === profileName && same(upload.s3Uri, s3Uri)
            );

            assert(upload_toDelete !== undefined);
            assert(upload_toDelete.erroredErrorMessage === undefined);

            const i = state.uploads.indexOf(upload_toDelete);

            assert(i !== -1);

            state.uploads.splice(i, 1);
        },
        putObjectProgressReported: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    s3Uri: S3Uri.NonTerminatedByDelimiter;
                    completionPercent: number;
                };
            }
        ) => {
            const { profileName, s3Uri, completionPercent } = payload;

            const upload = state.uploads.find(
                upload => upload.profileName === profileName && same(upload.s3Uri, s3Uri)
            );

            assert(upload !== undefined);
            assert(upload.erroredErrorMessage === undefined);

            upload.erroredErrorMessage = undefined;
            upload.completionPercent = completionPercent;
        },
        putObjectErrored: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    s3Uri: S3Uri.NonTerminatedByDelimiter;
                    erroredErrorMessage: string;
                };
            }
        ) => {
            const { profileName, s3Uri, erroredErrorMessage } = payload;

            const upload = state.uploads.find(
                upload => upload.profileName === profileName && same(upload.s3Uri, s3Uri)
            );

            assert(upload !== undefined);
            assert(upload.erroredErrorMessage === undefined);
            assert(upload.completionPercent !== 100);

            upload.erroredErrorMessage = erroredErrorMessage;
        },
        listingCleared: (state, { payload }: { payload: { profileName: string } }) => {
            const { profileName } = payload;

            state.listedPrefixByProfile[profileName] = {
                current: undefined,
                next: undefined
            };
        },
        listingStarted: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    s3Uri: S3Uri;
                };
            }
        ) => {
            const { profileName, s3Uri } = payload;

            const listedPrefix = (state.listedPrefixByProfile[profileName] ??= {
                next: undefined,
                current: undefined
            });

            listedPrefix.next = {
                s3Uri,
                error: undefined
            };
        },
        listingCompletedSuccessfully: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    items: State.ListedPrefix.Item[];
                };
            }
        ) => {
            const { profileName, items } = payload;

            const listedPrefix = state.listedPrefixByProfile[profileName];

            assert(listedPrefix !== undefined);

            assert(
                listedPrefix.next !== undefined && listedPrefix.next.error === undefined
            );

            listedPrefix.current = {
                s3Uri: listedPrefix.next.s3Uri,
                items,
                objectRendering:
                    listedPrefix.current !== undefined &&
                    same(listedPrefix.current.s3Uri, listedPrefix.next.s3Uri)
                        ? listedPrefix.current.objectRendering
                        : undefined
            };

            listedPrefix.next = undefined;
        },
        listingCompletedSuccessfully_inferFromCurrentState: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    s3Uri: S3Uri;
                };
            }
        ) => {
            const { profileName, s3Uri } = payload;

            const listedPrefix = state.listedPrefixByProfile[profileName];

            assert(listedPrefix !== undefined);

            listedPrefix.next = undefined;

            assert(listedPrefix.current !== undefined);

            const { items } = listedPrefix.current;

            listedPrefix.current = {
                s3Uri,
                items: items.filter(item =>
                    stringifyS3Uri(item.s3Uri).startsWith(stringifyS3Uri(s3Uri))
                ),
                objectRendering: undefined
            };
        },
        objectRenderingSet: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    s3Uri: S3Uri.NonTerminatedByDelimiter;
                    objectRendering: ObjectRendering;
                };
            }
        ) => {
            const { profileName, s3Uri, objectRendering } = payload;

            const listedPrefix = state.listedPrefixByProfile[profileName];

            assert(listedPrefix !== undefined);

            assert(listedPrefix.current !== undefined);

            assert(same(listedPrefix.current.s3Uri, s3Uri));

            listedPrefix.current.objectRendering = objectRendering;
        },
        listingFailed: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    s3Uri: S3Uri;
                    error: State.ListedPrefix.Error;
                };
            }
        ) => {
            const { profileName, s3Uri, error } = payload;

            const listedPrefix = state.listedPrefixByProfile[profileName];

            assert(listedPrefix !== undefined);

            assert(
                listedPrefix.next !== undefined &&
                    listedPrefix.next.error === undefined &&
                    same(listedPrefix.next.s3Uri, s3Uri)
            );

            listedPrefix.next.error = error;
        },
        commandLogIssued: (
            state,
            {
                payload
            }: {
                payload: {
                    cmds: {
                        cmdId: number;
                        cmd: string;
                    }[];
                };
            }
        ) => {
            const { cmds } = payload;

            for (const { cmd, cmdId } of cmds) {
                state.commandLogsEntries.push({
                    cmdId,
                    cmd,
                    resp: undefined
                });
            }
        },
        commandLogCancelled: (
            state,
            {
                payload
            }: {
                payload: {
                    cmdId: number;
                };
            }
        ) => {
            const { cmdId } = payload;

            const index = state.commandLogsEntries.findIndex(
                entry => entry.cmdId === cmdId
            );

            assert(index >= 0);

            state.commandLogsEntries.splice(index, 1);
        },
        commandLogResponseReceived: (
            state,
            {
                payload
            }: {
                payload: {
                    cmdId: number;
                    resp: string;
                };
            }
        ) => {
            const { cmdId, resp } = payload;

            const entry = state.commandLogsEntries.find(entry => entry.cmdId === cmdId);

            assert(entry !== undefined);

            entry.resp = resp;
        },
        deletionStarted: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    s3Uri: S3Uri;
                };
            }
        ) => {
            const { profileName, s3Uri } = payload;

            state.deletions.push({
                profileName,
                s3Uri
            });

            {
                state.uploads
                    .filter(
                        upload =>
                            upload.profileName === profileName &&
                            (same(s3Uri, upload.s3Uri) ||
                                (s3Uri.isDelimiterTerminated &&
                                    getIsInside({
                                        s3UriPrefix: s3Uri,
                                        s3Uri: upload.s3Uri
                                    }).isInside)) &&
                            upload.completionPercent === 100
                    )
                    .forEach(upload => {
                        const index = state.uploads.indexOf(upload);

                        assert(index !== -1);

                        state.uploads.splice(index, 1);
                    });
            }
        },
        deletionCompleted: (
            state,
            {
                payload
            }: {
                payload: {
                    profileName: string;
                    s3Uri: S3Uri;
                };
            }
        ) => {
            const { profileName, s3Uri } = payload;

            const i = state.deletions.findIndex(
                deletion =>
                    deletion.profileName === profileName && same(deletion.s3Uri, s3Uri)
            );

            assert(i !== -1);

            state.deletions.splice(i, 1);
        }
    }
});
