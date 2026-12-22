import { useEffect, useId, useState, type ReactElement, type ReactNode } from "react";
import { getIconUrlByName, getIconUrl } from "lazy-icons";
import { Icon } from "onyxia-ui/Icon";
import MuiTooltip from "@mui/material/Tooltip";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { tss } from "tss";
import { declareComponentKeys, useTranslation } from "ui/i18n";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarIcon from "@mui/icons-material/Star";

export type S3SelectionActionBarProps = {
    className?: string;
    selectionCount: number;
    duplicate?: { callback: () => void };
    move?: { callback: () => void };
    rename?: { callback: () => void };
    /** Function to clear the selection and hide the selection action bar. Undefined when the selection is locked. */
    onClear: (() => void) | undefined;
    download:
        | {
              callback: () => void;
          }
        | undefined;
    delete:
        | {
              callback: () => void;
          }
        | undefined;
    copyS3Uri:
        | {
              s3UriStr: string;
              callback: () => void;
          }
        | undefined;
    bookmark:
        | {
              callback: (() => void) | undefined;
              isBookmarked: boolean;
          }
        | undefined;
    share:
        | {
              callback: () => void;
          }
        | undefined;
    requestFiles:
        | {
              callback: () => void;
          }
        | undefined;
    accessPolicy:
        | {
              callback: () => void;
              isPublic: boolean;
          }
        | undefined;
};

type Action = {
    key: string;
    label: string;
    icon: ReactElement;
    onClick: (() => void) | undefined;
    tooltipTitle?: ReactNode;
    tooltipClassName?: string;
    isActive?: boolean;
};

const maxVisibleActions = 5;

export function S3SelectionActionBar(props: S3SelectionActionBarProps) {
    const {
        className,
        selectionCount,
        duplicate,
        move,
        rename,
        onClear,
        download,
        delete: deleteAction,
        copyS3Uri,
        bookmark,
        share,
        requestFiles,
        accessPolicy
    } = props;

    const { classes, cx } = useStyles();
    const { t } = useTranslation({ S3SelectionActionBar });
    const [isS3UriCopied, setIsS3UriCopied] = useState(false);
    const [overflowAnchorEl, setOverflowAnchorEl] = useState<HTMLElement | null>(null);
    const overflowMenuId = useId();
    const overflowButtonId = useId();

    useEffect(() => {
        setIsS3UriCopied(false);
    }, [copyS3Uri?.s3UriStr]);

    useEffect(() => {
        if (!isS3UriCopied) {
            return;
        }

        const timeoutId = window.setTimeout(() => setIsS3UriCopied(false), 1400);

        return () => window.clearTimeout(timeoutId);
    }, [isS3UriCopied]);

    const copiedTooltipTitle = (
        <span className={classes.copiedTooltip}>
            <Icon
                className={classes.copiedTooltipIcon}
                icon={getIconUrlByName("Check")}
                size="extra small"
            />
            {t("copied")}
        </span>
    );

    const actionCandidates: (Action | undefined)[] = [
        ...(
            [
                ["move to", "move-object", "DriveFileMove", move],
                [
                    "rename",
                    "rename-object",
                    "DriveFileRenameOutline",
                    selectionCount === 1 ? rename : undefined
                ],
                ["duplicate", "duplicate-object", "ControlPointDuplicate", duplicate]
            ] as const
        ).map(([label, key, icon, action]) =>
            action === undefined
                ? undefined
                : {
                      key,
                      label: t(label),
                      icon: (
                          <Icon
                              className={classes.actionIcon}
                              icon={getIconUrlByName(icon)}
                              size="small"
                          />
                      ),
                      onClick: action.callback
                  }
        ),
        download === undefined
            ? undefined
            : {
                  key: "download",
                  label: t("download"),
                  icon: (
                      <Icon
                          className={classes.actionIcon}
                          icon={getIconUrl("FileDownload")}
                          size="small"
                      />
                  ),
                  onClick: download.callback
              },
        deleteAction === undefined
            ? undefined
            : {
                  key: "delete",
                  label: t("delete"),
                  icon: (
                      <Icon
                          className={classes.actionIcon}
                          icon={getIconUrl("Delete")}
                          size="small"
                      />
                  ),
                  onClick: deleteAction.callback
              },
        copyS3Uri === undefined
            ? undefined
            : {
                  key: "copy",
                  label: t("copy s3 uri"),
                  icon: (
                      <Icon
                          className={classes.actionIcon}
                          icon={getIconUrl("ContentCopy")}
                          size="small"
                      />
                  ),
                  onClick: () => {
                      setIsS3UriCopied(true);
                      copyS3Uri.callback();
                  },
                  tooltipTitle: isS3UriCopied ? (
                      copiedTooltipTitle
                  ) : (
                      <span className={classes.copyTooltip}>
                          {t("copy s3 uri tooltip", {
                              s3UriStr: copyS3Uri.s3UriStr
                          })}
                      </span>
                  ),
                  tooltipClassName: classes.copyTooltipBubble
              },
        bookmark === undefined
            ? undefined
            : {
                  key: "bookmark",
                  label: bookmark.isBookmarked
                      ? t("delete from bookmarks")
                      : t("add to bookmarks"),
                  icon: bookmark.isBookmarked ? (
                      <StarIcon className={classes.actionIcon} fontSize="small" />
                  ) : (
                      <StarBorderIcon className={classes.actionIcon} fontSize="small" />
                  ),
                  onClick: bookmark.callback,
                  isActive: bookmark.isBookmarked
              },
        share === undefined
            ? undefined
            : {
                  key: "share",
                  label: t("share"),
                  icon: (
                      <Icon
                          className={classes.actionIcon}
                          icon={getIconUrl("Share")}
                          size="small"
                      />
                  ),
                  onClick: share.callback
              },
        requestFiles === undefined
            ? undefined
            : {
                  key: "request-files",
                  label: t("request files"),
                  icon: (
                      <Icon
                          className={classes.actionIcon}
                          icon={getIconUrl("DriveFolderUpload")}
                          size="small"
                      />
                  ),
                  onClick: requestFiles.callback
              },
        accessPolicy === undefined
            ? undefined
            : {
                  key: "access-policy",
                  label: accessPolicy.isPublic ? t("make private") : t("make public"),
                  icon: (
                      <Icon
                          className={classes.actionIcon}
                          icon={getIconUrl(
                              accessPolicy.isPublic ? "PublicOff" : "Public"
                          )}
                          size="small"
                      />
                  ),
                  onClick: accessPolicy.callback
              }
    ];

    const actions = actionCandidates.filter(
        (action): action is Action => action !== undefined
    );
    const visibleActions = actions.slice(0, maxVisibleActions);
    const overflowActions = actions.slice(maxVisibleActions);
    const overflowActionKeys = overflowActions.map(action => action.key).join("|");

    useEffect(() => {
        setOverflowAnchorEl(null);
    }, [selectionCount, copyS3Uri?.s3UriStr, overflowActionKeys]);

    const selectedLabel =
        selectionCount === 1
            ? t("one selected")
            : t("many selected", { count: selectionCount });

    if (selectionCount === 0) {
        return null;
    }

    return (
        <div className={cx(classes.root, className)}>
            <div
                className={cx(
                    classes.summaryPill,
                    onClear === undefined && classes.summaryPillWithoutClear
                )}
            >
                {onClear !== undefined && (
                    <button
                        type="button"
                        className={classes.clearButton}
                        onClick={onClear}
                        aria-label={t("clear selection")}
                    >
                        <Icon icon={getIconUrlByName("Close")} size="extra small" />
                    </button>
                )}
                <span className={classes.summaryLabel}>{selectedLabel}</span>
            </div>
            <div className={classes.actions}>
                {visibleActions.map(action => {
                    const button = (
                        <button
                            type="button"
                            className={cx(
                                classes.actionButton,
                                action.onClick === undefined &&
                                    classes.actionButtonDisabled
                            )}
                            onClick={action.onClick}
                            disabled={action.onClick === undefined}
                        >
                            <span
                                className={cx(
                                    classes.actionIconFrame,
                                    action.isActive && classes.actionIconFrameActive
                                )}
                            >
                                {action.icon}
                            </span>
                            <span className={classes.actionLabel}>{action.label}</span>
                        </button>
                    );

                    if (action.tooltipTitle === undefined) {
                        return <span key={action.key}>{button}</span>;
                    }

                    return (
                        <MuiTooltip
                            key={action.key}
                            title={
                                <span className={classes.tooltipText}>
                                    {action.tooltipTitle}
                                </span>
                            }
                            classes={{
                                tooltip: cx(
                                    classes.tooltipBubble,
                                    action.tooltipClassName
                                )
                            }}
                        >
                            <span className={classes.tooltipAnchor}>{button}</span>
                        </MuiTooltip>
                    );
                })}
                {overflowActions.length > 0 && (
                    <MuiTooltip title={t("more actions")}>
                        <button
                            id={overflowButtonId}
                            type="button"
                            className={classes.moreButton}
                            aria-label={t("more actions")}
                            aria-haspopup="menu"
                            aria-expanded={overflowAnchorEl !== null}
                            aria-controls={
                                overflowAnchorEl === null ? undefined : overflowMenuId
                            }
                            onClick={event => setOverflowAnchorEl(event.currentTarget)}
                            onKeyDown={event => {
                                if (event.key === "ArrowDown") {
                                    event.preventDefault();
                                    event.stopPropagation();
                                    setOverflowAnchorEl(event.currentTarget);
                                }
                            }}
                        >
                            <Icon icon={getIconUrlByName("MoreVert")} size="small" />
                        </button>
                    </MuiTooltip>
                )}
            </div>
            <Menu
                open={overflowAnchorEl !== null && overflowActions.length > 0}
                anchorEl={overflowAnchorEl}
                onClose={() => setOverflowAnchorEl(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                transformOrigin={{ vertical: "top", horizontal: "left" }}
                slotProps={{ paper: { className: classes.overflowPaper } }}
                MenuListProps={{
                    id: overflowMenuId,
                    "aria-labelledby": overflowButtonId,
                    className: classes.overflowList
                }}
            >
                {overflowActions.map(action => (
                    <MenuItem
                        key={action.key}
                        className={classes.overflowItem}
                        disabled={action.onClick === undefined}
                        onClick={() => {
                            setOverflowAnchorEl(null);
                            action.onClick?.();
                        }}
                    >
                        <span
                            className={cx(
                                classes.overflowIcon,
                                action.isActive && classes.actionIconFrameActive
                            )}
                        >
                            {action.icon}
                        </span>
                        {action.label}
                    </MenuItem>
                ))}
            </Menu>
        </div>
    );
}

const useStyles = tss.withName({ S3SelectionActionBar }).create(({ theme }) => {
    const label1Style = theme.legacy.typography.variants["label 1"].style;
    const accentColor = theme.legacy.colors.useCases.buttons.actionActive;

    return {
        root: {
            display: "flex",
            alignItems: "center",
            width: "100%",
            minHeight: theme.legacy.spacing(6),
            paddingTop: 0,
            paddingBottom: 0,
            paddingLeft: theme.legacy.spacing(1),
            paddingRight: theme.legacy.spacing(1),
            borderRadius: 9999,
            backgroundColor: theme.legacy.colors.useCases.surfaces.background,
            boxShadow: theme.shadows[3],
            boxSizing: "border-box",
            gap: theme.legacy.spacing(7),
            minWidth: 0
        },
        summaryPill: {
            display: "inline-flex",
            alignItems: "center",
            gap: theme.legacy.spacing(2),
            padding: theme.legacy.spacing(1),
            borderRadius: 9999,
            backgroundColor: "transparent",
            color: theme.legacy.colors.useCases.typography.textPrimary,
            border: `1px solid ${theme.legacy.colors.useCases.typography.textFocus}`,
            minWidth: 0,
            paddingRight: theme.legacy.spacing(4),
            "&:hover": {
                backgroundColor: "transparent"
            }
        },
        summaryPillWithoutClear: {
            paddingLeft: theme.legacy.spacing(4)
        },
        clearButton: {
            border: "none",
            background: "transparent",
            width: 24,
            height: 24,
            borderRadius: 9999,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
            cursor: "pointer",
            color: "inherit",
            "&:hover": {
                backgroundColor: theme.legacy.colors.useCases.surfaces.surfaceFocus1,
                color: theme.legacy.colors.useCases.typography.textFocus
            }
        },
        summaryLabel: {
            ...label1Style,
            whiteSpace: "nowrap"
        },
        actions: {
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(1.5),
            flexWrap: "nowrap",
            minWidth: 0
        },
        moreButton: {
            border: "none",
            background: "transparent",
            color: theme.legacy.colors.useCases.typography.textPrimary,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 36,
            height: 36,
            padding: theme.legacy.spacing(1),
            borderRadius: 9999,
            flexShrink: 0,
            cursor: "pointer",
            "&:hover, &[aria-expanded='true']": {
                backgroundColor: theme.legacy.colors.useCases.surfaces.surface3
            },
            "&:focus-visible": {
                outline: `2px solid ${theme.legacy.colors.useCases.typography.textFocus}`,
                outlineOffset: 2
            }
        },
        overflowPaper: {
            marginTop: theme.legacy.spacing(1),
            width: 300,
            maxWidth: "calc(100vw - 32px)",
            borderRadius: 12,
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            backgroundImage: "none",
            color: theme.legacy.colors.useCases.typography.textPrimary,
            boxShadow: theme.shadows[4]
        },
        overflowList: {
            display: "flex",
            flexDirection: "column",
            gap: theme.legacy.spacing(1),
            padding: theme.legacy.spacing(2)
        },
        overflowItem: {
            ...label1Style,
            minHeight: 32,
            gap: theme.legacy.spacing(1),
            padding: `${theme.legacy.spacing(1)} ${theme.legacy.spacing(2)}`,
            borderRadius: 8,
            whiteSpace: "normal",
            "&:hover, &.Mui-focusVisible": {
                backgroundColor: theme.legacy.colors.useCases.surfaces.surface2
            }
        },
        overflowIcon: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 16,
            height: 16,
            flexShrink: 0,
            "& .MuiSvgIcon-root": {
                width: 16,
                height: 16,
                fontSize: 16
            }
        },
        tooltipAnchor: {
            display: "inline-flex",
            flexShrink: 0
        },
        actionButton: {
            border: "none",
            background: "transparent",
            display: "inline-flex",
            alignItems: "center",
            gap: theme.legacy.spacing(1),
            padding: theme.legacy.spacing(1.5),
            borderRadius: 9999,
            cursor: "pointer",
            color: theme.legacy.colors.useCases.typography.textPrimary,
            transition: "background-color 120ms ease, color 120ms ease",
            paddingRight: theme.legacy.spacing(3.5),
            paddingLeft: theme.legacy.spacing(3),
            "&:hover": {
                backgroundColor: theme.legacy.colors.useCases.surfaces.surface3
            },
            "&:active": {
                backgroundColor: theme.legacy.colors.useCases.surfaces.surface2
            }
        },
        actionButtonDisabled: {
            cursor: "default",
            opacity: 0.42,
            "&:hover, &:active": {
                backgroundColor: "transparent"
            }
        },
        actionIconFrame: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 28,
            height: 28,
            borderRadius: 8,
            flexShrink: 0
        },
        actionIconFrameActive: {
            backgroundColor: theme.legacy.colors.palette.focus.mainAlpha10,
            color: accentColor,
            "&:hover": {
                backgroundColor: theme.legacy.colors.palette.focus.mainAlpha20
            },
            "& .MuiSvgIcon-root, & img, & svg, & path": {
                color: accentColor,
                fill: accentColor
            }
        },
        actionIcon: {
            color: "currentColor",
            flexShrink: 0
        },
        actionLabel: {
            ...label1Style,
            whiteSpace: "nowrap"
        },
        copiedTooltip: {
            display: "inline-flex",
            alignItems: "center",
            gap: theme.legacy.spacing(0.75),
            color: theme.legacy.colors.useCases.alertSeverity.success.main,
            lineHeight: 1
        },
        copiedTooltipIcon: {
            color: "currentColor",
            flexShrink: 0
        },
        tooltipText: {
            ...theme.legacy.typography.variants.caption.style,
            color: theme.legacy.colors.palette.light.light,
            display: "inline-flex",
            alignItems: "center",
            lineHeight: 1
        },
        tooltipBubble: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 0,
            padding: `${theme.legacy.spacing(1)} ${theme.legacy.spacing(1.5)}`,
            lineHeight: 1,
            boxSizing: "border-box",
            "& > *": {
                display: "inline-flex",
                alignItems: "center",
                lineHeight: 1
            }
        },
        copyTooltipBubble: {
            maxWidth: "calc(100vw - 32px)"
        },
        copyTooltip: {
            display: "inline-flex",
            alignItems: "baseline",
            gap: theme.legacy.spacing(0.75),
            maxWidth: "calc(100vw - 64px)",
            whiteSpace: "nowrap",
            overflowX: "auto",
            overflowY: "hidden"
        }
    };
});

const { i18n } = declareComponentKeys<
    | "duplicate"
    | "move to"
    | "rename"
    | "download"
    | "delete"
    | "copy s3 uri"
    | "copied"
    | { K: "copy s3 uri tooltip"; P: { s3UriStr: string }; R: string }
    | "add to bookmarks"
    | "delete from bookmarks"
    | "share"
    | "request files"
    | "make public"
    | "make private"
    | "one selected"
    | { K: "many selected"; P: { count: number }; R: string }
    | "clear selection"
    | "more actions"
>()({ S3SelectionActionBar });
export type I18n = typeof i18n;
