import { memo, useState } from "react";
import type { Evt, UnpackEvt } from "evt";
import { useEvt } from "evt/hooks";
import { assert } from "tsafe/assert";
import { symToStr } from "tsafe/symToStr";
import type { S3Uri } from "core/tools/S3Uri";
import { S3RenameDialog } from "ui/shared/codex/S3FileOperations";

export type RenameDialogResult =
    | { doProceed: true; newBasename: string }
    | { doProceed: false };

export type RenameDialogProps = {
    evtOpen: Evt<{
        s3Uri: S3Uri;
        resolveDoProceed: (result: RenameDialogResult) => void;
    }>;
};

export const RenameDialog = memo((props: RenameDialogProps) => {
    const { evtOpen } = props;
    const [state, setState] = useState<
        UnpackEvt<RenameDialogProps["evtOpen"]> | undefined
    >(undefined);

    useEvt(
        ctx => {
            evtOpen.attach(ctx, eventData => setState(eventData));
        },
        [evtOpen]
    );

    const close = (result: RenameDialogResult) => {
        assert(state !== undefined);
        setState(undefined);
        state.resolveDoProceed(result);
    };

    if (state === undefined) {
        return null;
    }

    return (
        <S3RenameDialog
            isOpen
            name={state.s3Uri.keySegments.at(-1) ?? ""}
            isDirectory={state.s3Uri.isDelimiterTerminated}
            delimiter={state.s3Uri.delimiter}
            onClose={() => close({ doProceed: false })}
            onConfirm={newBasename => close({ doProceed: true, newBasename })}
        />
    );
});

RenameDialog.displayName = symToStr({ RenameDialog });
