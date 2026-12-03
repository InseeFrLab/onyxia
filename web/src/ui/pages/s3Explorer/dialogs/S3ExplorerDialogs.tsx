import {
    ConfirmCustomS3ConfigDeletionDialog,
    type Props as ConfirmCustomS3ConfigDeletionDialogProps
} from "./ConfirmCustomS3ConfigDeletionDialog";
import { S3ProfileDialog, type S3ProfileDialogProps } from "./S3ProfileDialog";
import {
    ConfirmBucketCreationAttemptDialog,
    type ConfirmBucketCreationAttemptDialogProps
} from "./ConfirmBucketCreationAttemptDialog";
import {
    ConfirmOverwriteDialog,
    type ConfirmOverwriteDialogProps
} from "./ConfirmOverwriteDialog";
import {
    CreateOrRenameBookmarkDialog,
    type CreateOrRenameBookmarkDialogProps
} from "./CreateOrRenameBookmarkDialog";
import {
    DirectoryCreationDialog,
    type DirectoryCreationDialogProps
} from "./DirectoryCreationDialog";
import { MoveDialog, type MoveDialogProps } from "./MoveDialog";
import { RenameDialog, type RenameDialogProps } from "./RenameDialog";
import {
    DeleteDirectoryDialog,
    type DeleteDirectoryDialogProps
} from "./DeleteDirectoryDialog";
import {
    MakePrefixPublicDialog,
    type MakePrefixPublicDialogProps
} from "./MakePrefixPublicDialog";
import { DisplayErrorDialog, type DisplayErrorDialogProps } from "./DisplayErrorDialog";
import {
    S3ShareObjectDialog,
    type S3ShareObjectDialogProps
} from "./S3ShareObjectDialog";
import {
    S3SharePrefixDialog,
    type S3SharePrefixDialogProps
} from "./S3SharePrefixDialog";
import {
    S3FileRequestCreationDialog,
    type S3FileRequestCreationDialogProps
} from "./S3FileRequestCreationDialog";
import {
    MaybeAcknowledgeConfigVolatilityDialog,
    type MaybeAcknowledgeConfigVolatilityDialogProps
} from "ui/shared/MaybeAcknowledgeConfigVolatilityDialog";

export type S3ExplorerDialogsProps = {
    evtConfirmCustomS3ConfigDeletionDialogOpen: ConfirmCustomS3ConfigDeletionDialogProps["evtOpen"];
    evtS3ProfileDialogOpen: S3ProfileDialogProps["evtOpen"];
    evtConfirmBucketCreationAttemptDialogOpen: ConfirmBucketCreationAttemptDialogProps["evtOpen"];
    evtConfirmOverwriteDialogOpen: ConfirmOverwriteDialogProps["evtOpen"];
    evtCreateOrRenameBookmarkDialogOpen: CreateOrRenameBookmarkDialogProps["evtOpen"];
    evtDirectoryCreationDialogOpen: DirectoryCreationDialogProps["evtOpen"];
    evtMoveDialogOpen: MoveDialogProps["evtOpen"];
    evtRenameDialogOpen: RenameDialogProps["evtOpen"];
    evtDeleteDirectoryDialogOpen: DeleteDirectoryDialogProps["evtOpen"];
    evtMakePrefixPublicDialogOpen: MakePrefixPublicDialogProps["evtOpen"];
    evtDisplayErrorDialogOpen: DisplayErrorDialogProps["evtOpen"];
    evtS3ShareObjectDialogOpen: S3ShareObjectDialogProps["evtOpen"];
    evtS3SharePrefixDialogOpen: S3SharePrefixDialogProps["evtOpen"];
    evtS3FileRequestCreationDialogOpen: S3FileRequestCreationDialogProps["evtOpen"];
    evtMaybeAcknowledgeConfigVolatilityDialogOpen: MaybeAcknowledgeConfigVolatilityDialogProps["evtOpen"];
};

export function S3ExplorerDialogs(props: S3ExplorerDialogsProps) {
    const {
        evtConfirmCustomS3ConfigDeletionDialogOpen,
        evtS3ProfileDialogOpen,
        evtConfirmBucketCreationAttemptDialogOpen,
        evtConfirmOverwriteDialogOpen,
        evtCreateOrRenameBookmarkDialogOpen,
        evtDirectoryCreationDialogOpen,
        evtMoveDialogOpen,
        evtRenameDialogOpen,
        evtDeleteDirectoryDialogOpen,
        evtMakePrefixPublicDialogOpen,
        evtDisplayErrorDialogOpen,
        evtS3ShareObjectDialogOpen,
        evtS3SharePrefixDialogOpen,
        evtS3FileRequestCreationDialogOpen,
        evtMaybeAcknowledgeConfigVolatilityDialogOpen
    } = props;

    return (
        <>
            <ConfirmCustomS3ConfigDeletionDialog
                evtOpen={evtConfirmCustomS3ConfigDeletionDialogOpen}
            />
            <S3ProfileDialog evtOpen={evtS3ProfileDialogOpen} />
            <ConfirmBucketCreationAttemptDialog
                evtOpen={evtConfirmBucketCreationAttemptDialogOpen}
            />
            <ConfirmOverwriteDialog evtOpen={evtConfirmOverwriteDialogOpen} />
            <CreateOrRenameBookmarkDialog evtOpen={evtCreateOrRenameBookmarkDialogOpen} />
            <DirectoryCreationDialog evtOpen={evtDirectoryCreationDialogOpen} />
            <MoveDialog evtOpen={evtMoveDialogOpen} />
            <RenameDialog evtOpen={evtRenameDialogOpen} />
            <DeleteDirectoryDialog evtOpen={evtDeleteDirectoryDialogOpen} />
            <MakePrefixPublicDialog evtOpen={evtMakePrefixPublicDialogOpen} />
            <DisplayErrorDialog evtOpen={evtDisplayErrorDialogOpen} />
            <S3ShareObjectDialog evtOpen={evtS3ShareObjectDialogOpen} />
            <S3SharePrefixDialog evtOpen={evtS3SharePrefixDialogOpen} />
            <S3FileRequestCreationDialog evtOpen={evtS3FileRequestCreationDialogOpen} />
            <MaybeAcknowledgeConfigVolatilityDialog
                evtOpen={evtMaybeAcknowledgeConfigVolatilityDialogOpen}
            />
        </>
    );
}
