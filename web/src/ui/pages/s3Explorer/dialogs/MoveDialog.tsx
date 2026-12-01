import { memo, useState } from "react";
import type { Evt, UnpackEvt } from "evt";
import { useEvt } from "evt/hooks";
import { assert } from "tsafe/assert";
import { symToStr } from "tsafe/symToStr";
import { parseS3Uri, stringifyS3Uri, type S3Uri } from "core/tools/S3Uri";
import type { S3BookmarksEntryPointListProps } from "ui/shared/codex/S3Bookmarks/S3BookmarksEntryPointItem";
import { useResolveLocalizedString } from "ui/i18n";
import {
    S3FileOperationDestinationDialog,
    type S3FileOperationDestinationDialogProps
} from "ui/shared/codex/S3FileOperations";

export type MoveDialogResult =
    | { doProceed: true; destinationS3Uri: S3Uri.TerminatedByDelimiter }
    | { doProceed: false };

export type MoveDialogProps = {
    evtOpen: Evt<{
        s3Uris: S3Uri[];
        bookmarks: S3BookmarksEntryPointListProps["items"];
        loadDirectories: S3FileOperationDestinationDialogProps["loadDirectories"];
        resolveDoProceed: (result: MoveDialogResult) => void;
    }>;
};

export const MoveDialog = memo((props: MoveDialogProps) => {
    const { evtOpen } = props;
    const { resolveLocalizedString } = useResolveLocalizedString();
    const [state, setState] = useState<UnpackEvt<MoveDialogProps["evtOpen"]> | undefined>(
        undefined
    );

    useEvt(
        ctx => {
            evtOpen.attach(ctx, eventData => {
                assert(eventData.s3Uris.length > 0);
                setState(eventData);
            });
        },
        [evtOpen]
    );

    const close = (result: MoveDialogResult) => {
        assert(state !== undefined);
        setState(undefined);
        state.resolveDoProceed(result);
    };

    if (state === undefined) {
        return null;
    }

    const delimiter = state.s3Uris[0].delimiter;

    return (
        <S3FileOperationDestinationDialog
            isOpen
            itemCount={state.s3Uris.length}
            bookmarks={state.bookmarks
                .filter(
                    bookmark =>
                        bookmark.s3Uri.isDelimiterTerminated &&
                        state.s3Uris.every(
                            source => source.bucket === bookmark.s3Uri.bucket
                        )
                )
                .map(bookmark => {
                    const uri = stringifyS3Uri(bookmark.s3Uri);

                    return {
                        uri,
                        name:
                            bookmark.displayName === undefined
                                ? uri
                                : resolveLocalizedString(bookmark.displayName).trim() ||
                                  uri,
                        isReadonly: bookmark.isReadonly
                    };
                })}
            delimiter={delimiter}
            sources={state.s3Uris.map(s3Uri => ({
                uri: stringifyS3Uri(s3Uri),
                isDirectory: s3Uri.isDelimiterTerminated
            }))}
            loadDirectories={state.loadDirectories}
            onClose={() => close({ doProceed: false })}
            onConfirm={directory => {
                const destinationS3Uri = parseS3Uri({ value: directory, delimiter });
                assert(destinationS3Uri.isDelimiterTerminated);
                close({ doProceed: true, destinationS3Uri });
            }}
        />
    );
});

MoveDialog.displayName = symToStr({ MoveDialog });
