import { Suspense } from "react";
import { createFileRoute, Outlet } from "@tanstack/react-router";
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
        flexDirection: "column"
    },
    main: {
        flex: 1
    }
});
