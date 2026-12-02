import { createSelector } from "clean-architecture";
import type { State as RootState } from "core/bootstrap";
import type { LocalizedString } from "core/ports/OnyxiaApi";
import { parseS3Uri, stringifyS3Uri, type S3Uri } from "core/tools/S3Uri";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import { name, type State } from "./state";
import {
    directoryBreadcrumbs,
    isDestinationInSourceBucket,
    isForbiddenDestination,
    normalizeDirectory
} from "./decoupledLogic/paths";

const state = (rootState: RootState): State => rootState[name];

export type MainView = {
    itemCount: number;
    directory: string | undefined;
    delimiter: string;
    bookmarkGroups: {
        type: "bookmarks" | "storage locations";
        items: {
            displayName: LocalizedString | undefined;
            uri: string;
            isReadonly: boolean;
        }[];
    }[];
    breadcrumbs: { label: string; uri: string }[];
    parentDirectory: string | undefined;
    directories: { name: string; uri: string }[];
    pathInput: { value: string; isValid: boolean } | undefined;
    newFolderName: { value: string; isValid: boolean; hasError: boolean } | undefined;
    isLoading: boolean;
    listingError: string | undefined;
    isForbiddenDestination: boolean;
    canCreateDirectory: boolean;
    canConfirm: boolean;
};

const isCurrentProfile = createSelector(
    state,
    s3ProfilesManagement.selectors.ambientS3Profile,
    (state, profile) =>
        state.stateDescription === "open" && state.profileName === profile?.profileName
);

const directories = createSelector(state, (state): S3Uri.TerminatedByDelimiter[] => {
    if (state.stateDescription !== "open" || state.directory === undefined) return [];
    return [
        ...(state.listing?.directories ?? []),
        ...(state.virtualDirectories[stringifyS3Uri(state.directory)] ?? [])
    ]
        .filter(
            (directory, i, all) =>
                all.findIndex(
                    other => stringifyS3Uri(other) === stringifyS3Uri(directory)
                ) === i
        )
        .sort((a, b) =>
            (a.keySegments.at(-1) ?? "").localeCompare(b.keySegments.at(-1) ?? "")
        );
});

const pathCandidate = createSelector(
    state,
    (state): S3Uri.TerminatedByDelimiter | undefined => {
        if (state.stateDescription !== "open" || state.pathInput === undefined)
            return undefined;
        const delimiter = state.s3Uris[0].delimiter;
        const directory = normalizeDirectory(state.pathInput, delimiter);
        if (
            directory === undefined ||
            !isDestinationInSourceBucket({
                directory,
                sources: state.s3Uris.map(s3Uri => ({ uri: stringifyS3Uri(s3Uri) }))
            })
        )
            return undefined;
        const s3Uri = parseS3Uri({ value: directory, delimiter });
        return s3Uri.isDelimiterTerminated ? s3Uri : undefined;
    }
);

const newDirectory = createSelector(
    state,
    directories,
    (state, directories): S3Uri.TerminatedByDelimiter | undefined => {
        if (
            state.stateDescription !== "open" ||
            state.directory === undefined ||
            state.newFolderName === undefined
        )
            return undefined;
        const name = state.newFolderName.trim();
        if (
            name === "" ||
            name.includes(state.directory.delimiter) ||
            name.includes("/") ||
            directories.some(directory => directory.keySegments.at(-1) === name)
        )
            return undefined;
        return {
            ...state.directory,
            keySegments: [...state.directory.keySegments, name]
        };
    }
);

const mainView = createSelector(
    state,
    s3ProfilesManagement.selectors.ambientS3Profile,
    isCurrentProfile,
    directories,
    pathCandidate,
    newDirectory,
    (
        state,
        profile,
        isCurrentProfile,
        directories,
        pathCandidate,
        newDirectory
    ): MainView | undefined => {
        if (state.stateDescription !== "open") return undefined;
        const delimiter = state.s3Uris[0].delimiter;
        const directory =
            state.directory === undefined ? undefined : stringifyS3Uri(state.directory);
        const bookmarks = (isCurrentProfile ? (profile?.bookmarks ?? []) : [])
            .filter(
                bookmark =>
                    bookmark.s3Uri.isDelimiterTerminated &&
                    state.s3Uris.every(source => source.bucket === bookmark.s3Uri.bucket)
            )
            .map(bookmark => ({
                displayName: bookmark.displayName,
                uri: stringifyS3Uri(bookmark.s3Uri),
                isReadonly: bookmark.isReadonly
            }));
        const bookmarkGroups: MainView["bookmarkGroups"] = [
            {
                type: "bookmarks",
                items: bookmarks.filter(bookmark => !bookmark.isReadonly)
            },
            {
                type: "storage locations",
                items: bookmarks.filter(bookmark => bookmark.isReadonly)
            }
        ];
        const isLoading =
            directory !== undefined &&
            (state.listing === undefined || state.listing.isLoading);
        const listingError = state.listing?.errorMessage;
        const isForbidden =
            directory !== undefined &&
            isForbiddenDestination({
                directory,
                delimiter,
                sources: state.s3Uris.map(s3Uri => ({
                    uri: stringifyS3Uri(s3Uri),
                    isDirectory: s3Uri.isDelimiterTerminated
                }))
            });
        const canCreateDirectory =
            isCurrentProfile &&
            directory !== undefined &&
            !isLoading &&
            listingError === undefined &&
            state.pathInput === undefined;
        return {
            itemCount: state.s3Uris.length,
            directory,
            delimiter,
            bookmarkGroups: bookmarkGroups.filter(group => group.items.length > 0),
            breadcrumbs:
                directory === undefined ? [] : directoryBreadcrumbs(directory, delimiter),
            parentDirectory:
                state.directory === undefined || state.directory.keySegments.length === 0
                    ? undefined
                    : stringifyS3Uri({
                          ...state.directory,
                          keySegments: state.directory.keySegments.slice(0, -1)
                      }),
            directories: directories.map(s3Uri => ({
                name: s3Uri.keySegments.at(-1) ?? s3Uri.bucket,
                uri: stringifyS3Uri(s3Uri)
            })),
            pathInput:
                state.pathInput === undefined
                    ? undefined
                    : { value: state.pathInput, isValid: pathCandidate !== undefined },
            newFolderName:
                state.newFolderName === undefined
                    ? undefined
                    : {
                          value: state.newFolderName,
                          isValid: newDirectory !== undefined,
                          hasError:
                              state.newFolderName.trim() !== "" &&
                              newDirectory === undefined
                      },
            isLoading,
            listingError,
            isForbiddenDestination: isForbidden,
            canCreateDirectory,
            canConfirm:
                canCreateDirectory && !isForbidden && state.newFolderName === undefined
        };
    }
);

export const selectors = { mainView };
export const privateSelectors = { state, isCurrentProfile, pathCandidate, newDirectory };
