import { memo, useState } from "react";
import type { Evt, UnpackEvt } from "evt";
import { useEvt } from "evt/hooks";
import { assert } from "tsafe/assert";
import { symToStr } from "tsafe/symToStr";
import type { S3Uri } from "core/tools/S3Uri";
import { DeleteSelectionDialog } from "ui/shared/codex/S3ExplorerMainView";

export type DeleteDirectoryDialogProps = {
    evtOpen: Evt<{
        s3Uri: S3Uri.TerminatedByDelimiter;
        publicAccessAction: "make public" | "make private" | undefined;
        resolveDoProceed: (result: { doProceed: boolean }) => void;
    }>;
};

export const DeleteDirectoryDialog = memo((props: DeleteDirectoryDialogProps) => {
    const { evtOpen } = props;
    const [state, setState] = useState<
        UnpackEvt<DeleteDirectoryDialogProps["evtOpen"]> | undefined
    >(undefined);

    useEvt(
        ctx => {
            evtOpen.attach(ctx, eventData => setState(eventData));
        },
        [evtOpen]
    );

    const close = (doProceed: boolean) => {
        assert(state !== undefined);
        setState(undefined);
        state.resolveDoProceed({ doProceed });
    };

    if (state === undefined) return null;

    return (
        <DeleteSelectionDialog
            state={{
                items: [
                    {
                        type: "prefix segment",
                        s3Uri: state.s3Uri,
                        displayName: state.s3Uri.keySegments.at(-1) ?? state.s3Uri.bucket,
                        publicAccessAction: state.publicAccessAction
                    }
                ]
            }}
            onClose={() => close(false)}
            onConfirm={() => close(true)}
        />
    );
});

DeleteDirectoryDialog.displayName = symToStr({ DeleteDirectoryDialog });
