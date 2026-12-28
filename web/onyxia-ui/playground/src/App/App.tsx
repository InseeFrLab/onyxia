import { useEffect } from "react";
import { useSplashScreen } from "onyxia-ui";
import { tss } from "~/ui-toolkit";
import { RootFontSizeControl } from "./RootFontSizeControl";
import { ResponsiveDesignDemo } from "./ResponsiveDesignDemo";
import { SpacingDemo } from "./SpacingDemo";
import { SizingDemo } from "./SizingDemo";
import { DarkModeDemo } from "./DarkModeDemo";
import { SplashScreenDemo } from "./SplashScreenDemo";
import { IconDemo } from "./IconDemo";
import { MarkdownDemo } from "./MarkdownDemo";
import { ThemedImageDemo } from "./ThemedImageDemo";
import { TypographyDemo } from "./TypographyDemo";

export function App() {
    const { hideRootSplashScreen } = useSplashScreen();
    const { classes } = useStyles();

    useEffect(() => {
        // The lazy-loaded app is ready. This call is mandatory to dismiss its initial splash screen.
        void hideRootSplashScreen();
    }, [hideRootSplashScreen]);

    return (
        <main className={classes.root}>
            <header>
                <h1 className={classes.title}>Onyxia UI playground</h1>
                <p className={classes.introduction}>
                    Explore the theme APIs and components. Edit a demo to see
                    changes live.
                </p>
            </header>
            <RootFontSizeControl />
            <ResponsiveDesignDemo />
            <SpacingDemo />
            <SizingDemo />
            <TypographyDemo />
            <DarkModeDemo />
            <SplashScreenDemo />
            <IconDemo />
            <MarkdownDemo />
            <ThemedImageDemo />
        </main>
    );
}

const useStyles = tss.withName({ App }).create(({ theme }) => ({
    root: {
        maxWidth: 1280,
        margin: "0 auto",
        padding: theme.spacing(
            (() => {
                if (theme.windowInnerWidth >= theme.breakpointValues.sm) {
                    return 5;
                }

                return 3;
            })(),
        ),
        display: "grid",
        gap: theme.spacing(4),
        color: theme.colors.useCases.contents["content-primary"],
    },
    title: {
        ...theme.typography.useCases["heading/xl"].style,
        margin: 0,
    },
    introduction: {
        ...theme.typography.useCases["copy/md"].style,
        color: theme.colors.useCases.contents["content-secondary"],
        marginBottom: 0,
    },
}));
