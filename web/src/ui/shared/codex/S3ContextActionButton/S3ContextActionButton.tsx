import { memo } from "react";
import { Tooltip } from "onyxia-ui/legacy-Tooltip";
import { tss } from "tss";
import { Icon, type IconProps } from "onyxia-ui/legacy-Icon";

export type S3ContextActionButtonProps = {
    className?: string;
    icon: IconProps["icon"];
    label: string;
    onClick: () => void;
    disabled?: boolean;
};

export const S3ContextActionButton = memo((props: S3ContextActionButtonProps) => {
    const { className, icon, label, onClick, disabled = false } = props;

    const { classes, cx } = useStyles();

    return (
        <Tooltip title={label}>
            <span className={classes.tooltipAnchor}>
                <button
                    type="button"
                    aria-label={label}
                    className={cx(classes.button, className)}
                    onClick={onClick}
                    disabled={disabled}
                >
                    <Icon size="small" icon={icon} />
                </button>
            </span>
        </Tooltip>
    );
});

const useStyles = tss.withName({ S3ContextActionButton }).create(({ theme }) => ({
    tooltipAnchor: {
        display: "inline-flex",
        flexShrink: 0
    },
    button: {
        width: 56,
        height: 56,
        padding: 0,
        margin: 0,
        border: "none",
        borderRadius: "16px",
        boxSizing: "border-box",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
        color: theme.legacy.colors.useCases.typography.textPrimary,
        cursor: "pointer",
        transition: "background-color 120ms ease, color 120ms ease, opacity 120ms ease",
        "&:hover": {
            color: theme.legacy.colors.useCases.typography.textFocus
        },
        "&:active": {
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface2,
            color: theme.legacy.colors.useCases.typography.textFocus
        },
        "&:focus-visible": {
            outline: `2px solid ${theme.legacy.colors.useCases.typography.textFocus}`,
            outlineOffset: "2px"
        },
        "&:disabled": {
            cursor: "default",
            opacity: 0.5
        },
        "&:disabled:hover, &:disabled:active": {
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            color: theme.legacy.colors.useCases.typography.textPrimary
        }
    }
}));
