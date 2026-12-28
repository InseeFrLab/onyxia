import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useSplashScreen } from "onyxia-ui";
import { Typography } from "onyxia-ui/Typography";
import { tss } from "#/ui-toolkit";

export const Route = createFileRoute("/_app/")({
    component: Home
});

function Home() {
    const { hideRootSplashScreen } = useSplashScreen();
    const { classes } = useStyles();

    useEffect(() => {
        // The page is ready. This call is mandatory to dismiss the initial splash screen.
        void hideRootSplashScreen();
    }, [hideRootSplashScreen]);

    return (
        <main className={classes.root}>
            <Typography typo="display/lg" htmlComponent="h1">
                Hello World
            </Typography>
        </main>
    );
}

const useStyles = tss.withName({ Home }).create(({ theme }) => ({
    root: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: theme.spacing(4),
        color: theme.colors.useCases.contents["content-primary"]
    }
}));
