import type { Thunks } from "core/bootstrap";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import * as s3ExplorerUiController from "core/usecases/s3ExplorerUiController";
import { parseS3Uri, stringifyS3Uri, type S3Uri } from "core/tools/S3Uri";
import { assert } from "tsafe/assert";
import { actions } from "./state";
import { selectors, privateSelectors } from "./selectors";
import { normalizeDirectory } from "./decoupledLogic/paths";

let nextRequestId = 0;

export const thunks = {
    load:
        (params: { s3Uris: S3Uri[] }) =>
        (...args) => {
            const [dispatch, getState] = args;
            assert(params.s3Uris.length > 0);
            const profile = s3ProfilesManagement.selectors.ambientS3Profile(getState());
            assert(profile !== undefined);
            dispatch(
                actions.loaded({
                    s3Uris: params.s3Uris,
                    profileName: profile.profileName
                })
            );
        },
    close:
        () =>
        (...args) => {
            const [dispatch] = args;
            dispatch(actions.closed());
        },
    navigate:
        (params: { directory: string | undefined }) =>
        (...args) => {
            const [dispatch, getState] = args;
            const state = privateSelectors.state(getState());
            if (
                state.stateDescription !== "open" ||
                !privateSelectors.isCurrentProfile(getState())
            )
                return;
            let directory: S3Uri.TerminatedByDelimiter | undefined;
            if (params.directory !== undefined) {
                if (
                    normalizeDirectory(params.directory, state.s3Uris[0].delimiter) ===
                    undefined
                )
                    return;
                const s3Uri = parseS3Uri({
                    value: params.directory,
                    delimiter: state.s3Uris[0].delimiter
                });
                if (!s3Uri.isDelimiterTerminated) return;
                directory = s3Uri;
            }
            dispatch(actions.directoryChanged({ directory }));
        },
    retryListing:
        () =>
        (...args) => {
            const [dispatch] = args;
            void dispatch(privateThunks.listDirectory());
        },
    startPathEditing:
        () =>
        (...args) => {
            const [dispatch, getState] = args;
            const state = privateSelectors.state(getState());
            if (state.stateDescription !== "open" || state.directory === undefined)
                return;
            dispatch(
                actions.pathInputChanged({ value: stringifyS3Uri(state.directory) })
            );
        },
    changePathInput:
        (params: { value: string }) =>
        (...args) => {
            const [dispatch, getState] = args;
            const state = privateSelectors.state(getState());
            if (state.stateDescription !== "open" || state.pathInput === undefined)
                return;
            dispatch(actions.pathInputChanged(params));
        },
    submitPathInput:
        () =>
        (...args) => {
            const [dispatch, getState] = args;
            const directory = privateSelectors.pathCandidate(getState());
            if (directory === undefined) return;
            dispatch(thunks.navigate({ directory: stringifyS3Uri(directory) }));
        },
    startDirectoryCreation:
        () =>
        (...args) => {
            const [dispatch, getState] = args;
            if (!selectors.mainView(getState())?.canCreateDirectory) return;
            dispatch(actions.newFolderNameChanged({ value: "" }));
        },
    changeNewFolderName:
        (params: { value: string }) =>
        (...args) => {
            const [dispatch, getState] = args;
            const state = privateSelectors.state(getState());
            if (state.stateDescription !== "open" || state.newFolderName === undefined)
                return;
            dispatch(actions.newFolderNameChanged(params));
        },
    cancelDirectoryCreation:
        () =>
        (...args) => {
            const [dispatch, getState] = args;
            if (privateSelectors.state(getState()).stateDescription !== "open") return;
            dispatch(actions.newFolderNameChanged({ value: undefined }));
        },
    createDirectory:
        () =>
        (...args) => {
            const [dispatch, getState] = args;
            const s3Uri = privateSelectors.newDirectory(getState());
            if (
                s3Uri === undefined ||
                !selectors.mainView(getState())?.canCreateDirectory
            )
                return;
            dispatch(actions.directoryCreated({ s3Uri }));
            dispatch(thunks.navigate({ directory: stringifyS3Uri(s3Uri) }));
        },
    confirm:
        () =>
        (...args) => {
            const [dispatch, getState] = args;
            const state = privateSelectors.state(getState());
            const mainView = selectors.mainView(getState());
            if (
                state.stateDescription !== "open" ||
                state.directory === undefined ||
                !mainView?.canConfirm
            )
                return;
            const { s3Uris, directory: destinationS3Uri } = state;
            dispatch(actions.closed());
            void dispatch(
                s3ExplorerUiController.protectedThunks.moveOrCopy({
                    s3Uris,
                    destinationS3Uri,
                    doDeleteSource: mainView.doDeleteSource
                })
            );
        }
} satisfies Thunks;

export const privateThunks = {
    listDirectory:
        () =>
        async (...args) => {
            const [dispatch, getState] = args;
            const state = privateSelectors.state(getState());
            if (
                state.stateDescription !== "open" ||
                state.directory === undefined ||
                !privateSelectors.isCurrentProfile(getState())
            )
                return;
            const { directory: s3Uri, profileName } = state;
            const requestId = ++nextRequestId;
            dispatch(actions.listingStarted({ requestId }));
            try {
                const s3Client = await dispatch(
                    s3ProfilesManagement.protectedThunks.getS3Client({ profileName })
                );
                const current = privateSelectors.state(getState());
                if (
                    current.stateDescription !== "open" ||
                    current.listing?.requestId !== requestId
                )
                    return;
                const result = await s3Client.listObjects({ s3Uri });
                if (!result.isSuccess)
                    throw new Error(
                        `Cannot list ${stringifyS3Uri(s3Uri)}: ${result.isKnownError ? result.errorCase : result.errorMessage}`
                    );
                dispatch(
                    actions.listingSucceeded({ requestId, directories: result.prefixes })
                );
            } catch (error) {
                dispatch(
                    actions.listingFailed({
                        requestId,
                        errorMessage:
                            error instanceof Error ? error.message : String(error)
                    })
                );
            }
        }
} satisfies Thunks;
