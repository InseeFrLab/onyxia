import CircularProgress from "@mui/material/CircularProgress";
import { alpha } from "@mui/material/styles";
import { Dialog } from "onyxia-ui/legacy-Dialog";
import { Button } from "onyxia-ui/legacy-Button";
import { IconButton } from "onyxia-ui/legacy-IconButton";
import { Icon } from "onyxia-ui/Icon";
import bucketIcon from "ui/assets/svg/S3UriBucket.svg";
import { getIconUrlByName } from "lazy-icons";
import { tss } from "tss";
import {
    declareComponentKeys,
    useTranslation,
    useResolveLocalizedString,
    type LocalizedString
} from "ui/i18n";
import {
    S3DialogItemSummary,
    S3DialogTextInput,
    useS3DialogClasses
} from "ui/shared/codex/S3DialogPrimitives";

export type S3FileOperationDestinationDialogProps = {
    className?: string;
    isOpen: boolean;
    itemCount: number;
    doDeleteSource: boolean;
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
    onNavigate: (directory: string | undefined) => void;
    onStartPathEditing: () => void;
    onPathInputChange: (value: string) => void;
    onSubmitPathInput: () => void;
    onStartDirectoryCreation: () => void;
    onNewFolderNameChange: (value: string) => void;
    onCancelDirectoryCreation: () => void;
    onCreateDirectory: () => void;
    onRetry: () => void;
    onConfirm: () => void;
    onClose: () => void;
};

export function S3FileOperationDestinationDialog(
    props: S3FileOperationDestinationDialogProps
) {
    const {
        className,
        isOpen,
        itemCount,
        doDeleteSource,
        directory,
        delimiter,
        bookmarkGroups,
        breadcrumbs,
        parentDirectory,
        directories,
        pathInput,
        newFolderName,
        isLoading,
        listingError,
        isForbiddenDestination,
        canCreateDirectory,
        canConfirm,
        onNavigate,
        onStartPathEditing,
        onPathInputChange,
        onSubmitPathInput,
        onStartDirectoryCreation,
        onNewFolderNameChange,
        onCancelDirectoryCreation,
        onCreateDirectory,
        onRetry,
        onConfirm,
        onClose
    } = props;
    const { classes, cx } = useStyles();
    const dialogClasses = useS3DialogClasses();
    const { t } = useTranslation({ S3FileOperationDestinationDialog });
    const { resolveLocalizedString } = useResolveLocalizedString();
    const getBookmarkName = (
        bookmark: S3FileOperationDestinationDialogProps["bookmarkGroups"][number]["items"][number]
    ) =>
        bookmark.displayName === undefined
            ? bookmark.uri
            : resolveLocalizedString(bookmark.displayName).trim() || bookmark.uri;

    return (
        <Dialog
            className={cx(dialogClasses.paper, classes.root, className)}
            maxWidth={false}
            muiDialogClasses={{ root: dialogClasses.overlayRoot }}
            classes={{
                title: cx(dialogClasses.title, classes.title),
                body: dialogClasses.body,
                buttons: classes.buttons
            }}
            isOpen={isOpen}
            onClose={onClose}
            showCloseButton={true}
            title={t(doDeleteSource ? "move title" : "copy title", {
                count: itemCount
            })}
            body={
                <div className={classes.body}>
                    <div className={classes.path}>
                        {directory === undefined ? (
                            <>
                                <span className={classes.homeControl}>
                                    <Icon icon={getIconUrlByName("HomeOutlined")} />
                                </span>
                                <span className={classes.entryPointHint}>
                                    {t("choose storage location")}
                                </span>
                            </>
                        ) : pathInput !== undefined ? (
                            <div className={classes.editPath}>
                                <S3DialogTextInput
                                    label={t("destination path")}
                                    value={pathInput.value}
                                    onChange={onPathInputChange}
                                    autoFocus
                                    error={
                                        pathInput.isValid ? undefined : t("invalid path")
                                    }
                                    onEnterKeyDown={onSubmitPathInput}
                                />
                                <Button
                                    variant="secondary"
                                    disabled={!pathInput.isValid}
                                    onClick={onSubmitPathInput}
                                >
                                    {t("go")}
                                </Button>
                            </div>
                        ) : (
                            <>
                                <IconButton
                                    className={classes.homeControl}
                                    icon={getIconUrlByName("HomeOutlined")}
                                    aria-label={t("back to bookmarks")}
                                    onClick={() => onNavigate(undefined)}
                                />
                                <nav
                                    className={classes.breadcrumbs}
                                    aria-label={t("destination path")}
                                >
                                    {breadcrumbs.map((crumb, i) => (
                                        <span className={classes.crumb} key={crumb.uri}>
                                            {i !== 0 && (
                                                <span className={classes.separator}>
                                                    {delimiter}
                                                </span>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => onNavigate(crumb.uri)}
                                                aria-current={
                                                    i === breadcrumbs.length - 1
                                                        ? "location"
                                                        : undefined
                                                }
                                                title={crumb.uri}
                                            >
                                                {i === 0 && (
                                                    <Icon
                                                        icon={bucketIcon}
                                                        size="extra small"
                                                    />
                                                )}
                                                {i === 1 && (
                                                    <Icon
                                                        icon={getIconUrlByName("Key")}
                                                        size="extra small"
                                                    />
                                                )}
                                                {crumb.label || delimiter}
                                            </button>
                                        </span>
                                    ))}
                                </nav>
                                <IconButton
                                    icon={getIconUrlByName("Edit")}
                                    aria-label={t("edit path")}
                                    onClick={onStartPathEditing}
                                />
                            </>
                        )}
                    </div>
                    {isForbiddenDestination && (
                        <p role="alert" className={classes.error}>
                            {t("invalid destination")}
                        </p>
                    )}
                    <div className={classes.folders} aria-busy={isLoading}>
                        {directory === undefined ? (
                            <div className={classes.bookmarkGroups}>
                                {bookmarkGroups.length === 0 && (
                                    <p className={classes.message} role="status">
                                        {t("no available bookmarks")}
                                    </p>
                                )}
                                {bookmarkGroups.map(group => (
                                    <section key={group.type} aria-label={t(group.type)}>
                                        <h3 className={classes.bookmarkHeading}>
                                            {t(group.type)}
                                        </h3>
                                        <div className={classes.bookmarkGrid}>
                                            {group.items.map(bookmark => (
                                                <button
                                                    key={bookmark.uri}
                                                    type="button"
                                                    className={classes.bookmarkCard}
                                                    aria-label={getBookmarkName(bookmark)}
                                                    title={bookmark.uri}
                                                    onClick={() =>
                                                        onNavigate(bookmark.uri)
                                                    }
                                                >
                                                    <Icon
                                                        icon={getIconUrlByName(
                                                            bookmark.isReadonly
                                                                ? "Domain"
                                                                : "Star"
                                                        )}
                                                        size="small"
                                                    />
                                                    <span
                                                        className={classes.bookmarkName}
                                                    >
                                                        {getBookmarkName(bookmark)}
                                                    </span>
                                                    <span className={classes.bookmarkUri}>
                                                        {bookmark.uri}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </section>
                                ))}
                            </div>
                        ) : isLoading ? (
                            <div className={classes.message} role="status">
                                <CircularProgress size={24} aria-label={t("loading")} />
                                {t("loading")}
                            </div>
                        ) : listingError !== undefined ? (
                            <div className={classes.message} role="alert">
                                <span>{listingError}</span>
                                <Button variant="secondary" onClick={onRetry}>
                                    {t("retry")}
                                </Button>
                            </div>
                        ) : (
                            <>
                                {parentDirectory !== undefined && (
                                    <button
                                        type="button"
                                        className={classes.folder}
                                        onClick={() => onNavigate(parentDirectory)}
                                    >
                                        {t("parent folder")}
                                    </button>
                                )}
                                {directories.length === 0 && (
                                    <p className={classes.message}>
                                        {t("empty directory")}
                                    </p>
                                )}
                                {directories.map(folder => (
                                    <button
                                        type="button"
                                        className={classes.folder}
                                        key={folder.uri}
                                        onClick={() => onNavigate(folder.uri)}
                                    >
                                        <S3DialogItemSummary
                                            name={folder.name}
                                            icon="folder"
                                        />
                                    </button>
                                ))}
                            </>
                        )}
                    </div>
                    {newFolderName !== undefined && (
                        <div className={classes.newFolder}>
                            <S3DialogTextInput
                                label={t("folder name")}
                                value={newFolderName.value}
                                onChange={onNewFolderNameChange}
                                autoFocus
                                helperText={t("invalid folder name")}
                                error={
                                    newFolderName.hasError
                                        ? t("invalid folder name")
                                        : undefined
                                }
                                onEnterKeyDown={onCreateDirectory}
                            />
                            <Button
                                variant="secondary"
                                disabled={!newFolderName.isValid}
                                onClick={onCreateDirectory}
                            >
                                {t("create")}
                            </Button>
                            <Button variant="ternary" onClick={onCancelDirectoryCreation}>
                                {t("cancel")}
                            </Button>
                        </div>
                    )}
                </div>
            }
            buttons={
                <>
                    {directory !== undefined && (
                        <Button
                            className={classes.createButton}
                            variant="secondary"
                            startIcon={getIconUrlByName("CreateNewFolderOutlined")}
                            disabled={!canCreateDirectory}
                            onClick={onStartDirectoryCreation}
                        >
                            {t("create folder")}
                        </Button>
                    )}
                    <Button variant="ternary" onClick={onClose}>
                        {t("cancel")}
                    </Button>
                    <Button disabled={!canConfirm} onClick={onConfirm}>
                        {t(doDeleteSource ? "move items" : "copy items", {
                            count: itemCount
                        })}
                    </Button>
                </>
            }
        />
    );
}

const useStyles = tss
    .withName({ S3FileOperationDestinationDialog })
    .create(({ theme }) => ({
        root: {
            width: 960,
            padding: 32,
            boxShadow: `0 4px 8px ${alpha(theme.legacy.colors.useCases.typography.textPrimary, 0.1)}`
        },
        title: { marginBottom: 24, fontSize: 24, lineHeight: "32px" },
        body: {
            display: "flex",
            flexDirection: "column",
            gap: 16,
            minWidth: 0
        },
        path: {
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(1),
            padding: theme.legacy.spacing(1),
            borderRadius: 12,
            background: theme.legacy.colors.useCases.surfaces.surface2,
            minWidth: 0
        },
        homeControl: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            padding: theme.legacy.spacing(2)
        },
        entryPointHint: {
            padding: `${theme.legacy.spacing(1)}px ${theme.legacy.spacing(2)}px`,
            color: theme.legacy.colors.useCases.typography.textSecondary
        },
        bookmarkGroups: {
            display: "flex",
            flexDirection: "column",
            gap: theme.legacy.spacing(4)
        },
        bookmarkHeading: {
            margin: `0 0 ${theme.legacy.spacing(3)}px`,
            fontSize: 16,
            fontWeight: 600,
            color: theme.legacy.colors.useCases.typography.textSecondary
        },
        bookmarkGrid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 280px))",
            gap: theme.legacy.spacing(3)
        },
        bookmarkCard: {
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: theme.legacy.spacing(3),
            minWidth: 0,
            minHeight: 144,
            padding: theme.legacy.spacing(4),
            border: 0,
            borderRadius: 16,
            background: theme.legacy.colors.useCases.surfaces.surface2,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            textAlign: "left",
            font: "inherit",
            cursor: "pointer",
            "&:hover": { background: theme.legacy.colors.useCases.surfaces.surface3 },
            "&:focus-visible": {
                outline: `2px solid ${theme.legacy.colors.useCases.typography.textFocus}`,
                outlineOffset: 2
            }
        },
        bookmarkName: { fontWeight: 600, overflowWrap: "anywhere" },
        bookmarkUri: {
            fontSize: 12,
            color: theme.legacy.colors.useCases.typography.textSecondary,
            overflowWrap: "anywhere"
        },
        breadcrumbs: { display: "flex", flex: 1, minWidth: 0, overflowX: "auto" },
        crumb: {
            display: "inline-flex",
            alignItems: "center",
            flexShrink: 0,
            "& button": {
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                font: "inherit",
                fontWeight: 500,
                cursor: "pointer",
                border: 0,
                borderRadius: 8,
                padding: `${theme.legacy.spacing(1)}px ${theme.legacy.spacing(2)}px`,
                color: theme.legacy.colors.useCases.typography.textPrimary,
                background: "transparent",
                "&:hover, &[aria-current]": {
                    background: theme.legacy.colors.useCases.surfaces.surface3
                }
            }
        },
        separator: {
            margin: `0 ${theme.legacy.spacing(1)}px`,
            color: theme.legacy.colors.useCases.typography.textSecondary
        },
        editPath: {
            width: "100%",
            display: "flex",
            gap: theme.legacy.spacing(2),
            alignItems: "center",
            "& > label": { flex: 1, minWidth: 0 }
        },
        folders: {
            boxSizing: "border-box",
            borderTop: `1px solid ${theme.legacy.colors.useCases.surfaces.surface3}`,
            borderBottom: `1px solid ${theme.legacy.colors.useCases.surfaces.surface3}`,
            height: 314,
            overflowY: "auto",
            padding: "16px 0"
        },
        folder: {
            display: "flex",
            alignItems: "center",
            minHeight: 56,
            width: "100%",
            textAlign: "left",
            border: 0,
            font: "inherit",
            color: theme.legacy.colors.useCases.typography.textPrimary,
            background: "transparent",
            cursor: "pointer",
            padding: "8px 16px",
            borderRadius: 8,
            "&:hover, &:focus-visible": {
                background: theme.legacy.colors.useCases.surfaces.surface2
            }
        },
        message: {
            display: "flex",
            gap: theme.legacy.spacing(2),
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            padding: theme.legacy.spacing(4),
            overflowWrap: "anywhere"
        },
        error: {
            color: theme.legacy.colors.useCases.alertSeverity.error.main,
            margin: 0
        },
        newFolder: {
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(2),
            "& > label": { flex: 1, minWidth: 0 }
        },
        buttons: {
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: theme.legacy.spacing(1),
            marginTop: 32
        },
        createButton: { marginRight: "auto" }
    }));

const { i18n } = declareComponentKeys<
    | { K: "move title"; P: { count: number }; R: string }
    | { K: "copy title"; P: { count: number }; R: string }
    | "destination path"
    | "bookmarks"
    | "storage locations"
    | "choose storage location"
    | "back to bookmarks"
    | "no available bookmarks"
    | "edit path"
    | "go"
    | "invalid path"
    | "invalid destination"
    | "loading"
    | "retry"
    | "parent folder"
    | "empty directory"
    | "folder name"
    | "invalid folder name"
    | "create"
    | "create folder"
    | "cancel"
    | { K: "move items"; P: { count: number }; R: string }
    | { K: "copy items"; P: { count: number }; R: string }
>()({ S3FileOperationDestinationDialog });
export type I18n = typeof i18n;
