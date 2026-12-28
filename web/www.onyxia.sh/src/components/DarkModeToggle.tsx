import { useDarkMode } from "onyxia-ui";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrlByName, tss } from "#/ui-toolkit";

type Props = {
    className?: string;
};

export function DarkModeToggle(props: Props) {
    const { className } = props;
    const { setIsDarkModeEnabled } = useDarkMode();
    const { classes, cx, theme } = useStyles();

    return (
        <button
            type="button"
            className={cx(classes.root, className)}
            aria-label="Dark mode"
            aria-pressed={theme.isDarkModeEnabled}
            onClick={() => setIsDarkModeEnabled(value => !value)}
        >
            <Icon
                icon={getIconUrlByName(
                    theme.isDarkModeEnabled ? "LightMode" : "DarkMode"
                )}
            />
        </button>
    );
}

const useStyles = tss.withName({ DarkModeToggle }).create(({ theme }) => ({
    root: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: theme.spacing(2),
        border: "none",
        borderRadius: "50%",
        background: "none",
        color: "inherit",
        cursor: "pointer",
        "&:hover": {
            backgroundColor: theme.colors.useCases.surface["surface-hover"]
        },
        "&:focus-visible": {
            outline: `2px solid ${theme.colors.useCases.borders["border-focus"]}`,
            outlineOffset: 2
        }
    }
}));
