import { Suspense } from "react";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { keyframes } from "tss-react";
import { Header } from "#/components/Header";
import { Footer } from "#/components/Footer";
import { OnyxiaUi, tss } from "#/ui-toolkit";

export const Route = createFileRoute("/_app")({
    component: AppLayout
});

function AppLayout() {
    return (
        <OnyxiaUi>
            {/* Suspends until the translations of the current language are loaded. */}
            <Suspense>
                <AppLayoutContextualized />
            </Suspense>
        </OnyxiaUi>
    );
}

function AppLayoutContextualized() {
    const { classes } = useStyles();

    return (
        <div className={classes.root}>
            <Header />
            <main className={classes.main}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

const useStyles = tss.withName({ AppLayout }).create({
    root: {
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        // The HTML served is only a shell, the page appears once the app is loaded.
        // Rather than popping in, it is revealed with a short fade in.
        animation: `${keyframes({
            from: { opacity: 0 }
        })} 400ms ease-out backwards`,
        "@media (prefers-reduced-motion: reduce)": {
            animation: "none"
        }
    },
    main: {
        flex: 1
    }
});
