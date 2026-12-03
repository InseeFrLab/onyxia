import { memo, useState } from "react";
import type { Evt, UnpackEvt } from "evt";
import { useEvt } from "evt/hooks";
import { symToStr } from "tsafe/symToStr";
import type { S3Uri } from "core/tools/S3Uri";
import { getCore, getCoreSync, useCoreState } from "core";
import { withLoader } from "ui/tools/withLoader";
import { S3FileOperationDestinationDialog } from "ui/shared/codex/S3FileOperations";

export type MoveDialogProps = {
    evtOpen: Evt<{ s3Uris: S3Uri[] }>;
};

export const MoveDialog = memo((props: MoveDialogProps) => {
    const { evtOpen } = props;
    const [state, setState] = useState<UnpackEvt<MoveDialogProps["evtOpen"]> | undefined>(
        undefined
    );

    useEvt(
        ctx => {
            evtOpen.attach(ctx, eventData => setState(eventData));
        },
        [evtOpen]
    );

    return state === undefined ? null : (
        <Body s3Uris={state.s3Uris} onClose={() => setState(undefined)} />
    );
});

MoveDialog.displayName = symToStr({ MoveDialog });

const Body = withLoader<{ s3Uris: S3Uri[]; onClose: () => void }>({
    loader: async ({ s3Uris }) => {
        const core = await getCore();
        core.functions.s3MoveDialogUiController.load({ s3Uris });
    },
    FallbackComponent: () => null,
    Component: ({ onClose }) => {
        const mainView = useCoreState("s3MoveDialogUiController", "mainView");
        const {
            functions: { s3MoveDialogUiController },
            evts: { evtS3MoveDialogUiController }
        } = getCoreSync();

        useEvt(
            ctx => {
                evtS3MoveDialogUiController.attach(ctx, onClose);
            },
            [onClose]
        );

        if (mainView === undefined) return null;

        return (
            <S3FileOperationDestinationDialog
                {...mainView}
                isOpen
                onNavigate={directory => s3MoveDialogUiController.navigate({ directory })}
                onStartPathEditing={s3MoveDialogUiController.startPathEditing}
                onPathInputChange={value =>
                    s3MoveDialogUiController.changePathInput({ value })
                }
                onSubmitPathInput={s3MoveDialogUiController.submitPathInput}
                onStartDirectoryCreation={s3MoveDialogUiController.startDirectoryCreation}
                onNewFolderNameChange={value =>
                    s3MoveDialogUiController.changeNewFolderName({ value })
                }
                onCancelDirectoryCreation={
                    s3MoveDialogUiController.cancelDirectoryCreation
                }
                onCreateDirectory={s3MoveDialogUiController.createDirectory}
                onRetry={s3MoveDialogUiController.retryListing}
                onConfirm={s3MoveDialogUiController.confirm}
                onClose={s3MoveDialogUiController.close}
            />
        );
    }
});
