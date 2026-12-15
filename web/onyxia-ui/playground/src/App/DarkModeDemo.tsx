import Button from "@mui/material/Button";
import { useDarkMode } from "onyxia-ui";
import { tss } from "~/ui-toolkit";
import { DemoSection } from "./DemoSection";

export function DarkModeDemo() {
    // Get only the setter from the hook; read the current value from the tss theme context.
    const { setIsDarkModeEnabled } = useDarkMode();
    const { classes, theme } = useStyles();

    return (
        <DemoSection
            id="dark-mode"
            title="Dark mode"
            description="Read theme.isDarkModeEnabled from the styling context and use useDarkMode only to change it. All demos share the same theme."
        >
            <div className={classes.preview}>
                <span>
                    Current mode: {theme.isDarkModeEnabled ? "dark" : "light"}
                </span>
                <Button
                    variant="outlined"
                    aria-pressed={theme.isDarkModeEnabled}
                    onClick={() => setIsDarkModeEnabled(value => !value)}
                >
                    Switch to {theme.isDarkModeEnabled ? "light" : "dark"} mode
                </Button>
            </div>
        </DemoSection>
    );
}

const useStyles = tss.withName({ DarkModeDemo }).create(({ theme }) => ({
    preview: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: theme.spacing(3),
        padding: theme.spacing(3),
        borderRadius: theme.spacing(1),
        backgroundColor: theme.colors.useCases.surface["surface-secondary"],
    },
}));
