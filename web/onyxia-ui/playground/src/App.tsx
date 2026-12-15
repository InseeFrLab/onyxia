import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import { Markdown } from "onyxia-ui/Markdown";
import { useStyles, getIconUrlByName } from "./theme";
import { useDarkMode, useSplashScreen } from "onyxia-ui";
import { Icon } from "onyxia-ui/Icon";

export default function App() {
    {
        const { hideRootSplashScreen } = useSplashScreen();

        useEffect(() => {
            //Call this when your component is in a state ready to be shown
            hideRootSplashScreen();
        }, []);
    }

    const { setIsDarkModeEnabled } = useDarkMode();

    const { theme, css } = useStyles();

    const [isLoading, setIsLoading] = useState(false);
    {
        const { showSplashScreen, hideSplashScreen } = useSplashScreen();

        useEffect(() => {
            if (isLoading) {
                showSplashScreen({ enableTransparency: true });
            } else {
                hideSplashScreen();
            }
        }, [isLoading]);
    }

    return (
        <main
            className={css({
                maxWidth: 960,
                margin: "0 auto",
                padding: theme.spacing(4),
            })}
        >
            <Icon icon={getIconUrlByName("Rocket")} />
            <Button
                onClick={async () => {
                    setIsLoading(true);

                    await new Promise(resolve => setTimeout(resolve, 5000));

                    setIsLoading(false);
                }}
            >
                Show splash screen a few seconds
            </Button>
            <Markdown>
                {
                    "# Onyxia UI playground\n\nEdit this app or the parent UI package to see changes live."
                }
            </Markdown>
            <section
                style={{
                    backgroundColor:
                        theme.colors.useCases.surface["surface-primary"],
                    borderRadius: 8,
                    padding: theme.spacing(4),
                    display: "flex",
                    flexWrap: "wrap",
                    gap: theme.spacing(3),
                }}
            >
                <Button
                    variant="outlined"
                    onClick={() =>
                        setIsDarkModeEnabled(!theme.isDarkModeEnabled)
                    }
                >
                    Switch to {theme.isDarkModeEnabled ? "light" : "dark"} mode
                </Button>
            </section>
        </main>
    );
}
