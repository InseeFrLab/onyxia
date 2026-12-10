import { useState } from "react";
import Button from "@mui/material/Button";
import { useDarkMode, useTheme } from "onyxia-ui";
import { Markdown } from "onyxia-ui/Markdown";

export function App() {
    const [count, setCount] = useState(0);
    const { isDarkModeEnabled, setIsDarkModeEnabled } = useDarkMode();
    const theme = useTheme();

    return (
        <main
            style={{
                maxWidth: 960,
                margin: "0 auto",
                padding: theme.spacing(4),
                color: theme.colors.useCases.contents["content-primary"],
            }}
        >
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
                    variant="contained"
                    onClick={() => setCount(value => value + 1)}
                >
                    Count: {count}
                </Button>
                <Button
                    variant="outlined"
                    onClick={() => setIsDarkModeEnabled(value => !value)}
                >
                    Switch to {isDarkModeEnabled ? "light" : "dark"} mode
                </Button>
            </section>
        </main>
    );
}
