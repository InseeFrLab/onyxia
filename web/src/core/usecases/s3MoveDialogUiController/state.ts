import { createUsecaseActions } from "clean-architecture";
import { id } from "tsafe/id";
import { assert } from "tsafe/assert";
import { stringifyS3Uri, type S3Uri } from "core/tools/S3Uri";

export const name = "s3MoveDialogUiController";

export type State = State.Closed | State.Open;

export namespace State {
    export type Closed = { stateDescription: "closed" };

    export type Open = {
        stateDescription: "open";
        profileName: string;
        s3Uris: S3Uri[];
        directory: S3Uri.TerminatedByDelimiter | undefined;
        pathInput: string | undefined;
        newFolderName: string | undefined;
        virtualDirectories: Record<string, S3Uri.TerminatedByDelimiter[]>;
        listing:
            | {
                  requestId: number;
                  isLoading: boolean;
                  directories: S3Uri.TerminatedByDelimiter[];
                  errorMessage: string | undefined;
              }
            | undefined;
    };
}

export const { reducer, actions } = createUsecaseActions({
    name,
    initialState: id<State>(id<State.Closed>({ stateDescription: "closed" })),
    reducers: {
        loaded: (
            _state,
            { payload }: { payload: { s3Uris: S3Uri[]; profileName: string } }
        ) =>
            id<State.Open>({
                stateDescription: "open",
                ...payload,
                directory: undefined,
                pathInput: undefined,
                newFolderName: undefined,
                virtualDirectories: {},
                listing: undefined
            }),
        closed: () => id<State.Closed>({ stateDescription: "closed" }),
        directoryChanged: (
            state,
            {
                payload
            }: { payload: { directory: S3Uri.TerminatedByDelimiter | undefined } }
        ) => {
            assert(state.stateDescription === "open");
            state.directory = payload.directory;
            state.pathInput = undefined;
            state.newFolderName = undefined;
            state.listing = undefined;
        },
        pathInputChanged: (
            state,
            { payload }: { payload: { value: string | undefined } }
        ) => {
            assert(state.stateDescription === "open");
            state.pathInput = payload.value;
        },
        newFolderNameChanged: (
            state,
            { payload }: { payload: { value: string | undefined } }
        ) => {
            assert(state.stateDescription === "open");
            state.newFolderName = payload.value;
        },
        directoryCreated: (
            state,
            { payload }: { payload: { s3Uri: S3Uri.TerminatedByDelimiter } }
        ) => {
            assert(state.stateDescription === "open" && state.directory !== undefined);
            (state.virtualDirectories[stringifyS3Uri(state.directory)] ??= []).push(
                payload.s3Uri
            );
        },
        listingStarted: (state, { payload }: { payload: { requestId: number } }) => {
            assert(state.stateDescription === "open" && state.directory !== undefined);
            state.listing = {
                requestId: payload.requestId,
                isLoading: true,
                directories: [],
                errorMessage: undefined
            };
        },
        listingSucceeded: (
            state,
            {
                payload
            }: {
                payload: {
                    requestId: number;
                    directories: S3Uri.TerminatedByDelimiter[];
                };
            }
        ) => {
            if (
                state.stateDescription !== "open" ||
                state.listing?.requestId !== payload.requestId
            )
                return;
            state.listing.isLoading = false;
            state.listing.directories = payload.directories;
        },
        listingFailed: (
            state,
            { payload }: { payload: { requestId: number; errorMessage: string } }
        ) => {
            if (
                state.stateDescription !== "open" ||
                state.listing?.requestId !== payload.requestId
            )
                return;
            state.listing.isLoading = false;
            state.listing.errorMessage = payload.errorMessage;
        }
    }
});
