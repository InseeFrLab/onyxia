import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import { useSplashScreen } from "onyxia-ui";
import { DemoSection } from "./DemoSection";

export function SplashScreenDemo() {
    const [isLoading, setIsLoading] = useState(false);
    const { showSplashScreen, hideSplashScreen } = useSplashScreen();

    useEffect(() => {
        if (!isLoading) return;

        showSplashScreen({ enableTransparency: true });
        const timeout = window.setTimeout(() => setIsLoading(false), 2000);

        return () => {
            window.clearTimeout(timeout);
            // Balance the show call when loading ends or this demo unmounts.
            void hideSplashScreen();
        };
    }, [isLoading, showSplashScreen, hideSplashScreen]);

    return (
        <DemoSection
            id="splash-screen"
            title="Splash screen"
            description="App.tsx dismisses the initial splash screen with hideRootSplashScreen when ready. Use showSplashScreen and hideSplashScreen for later loading states."
        >
            <Button
                variant="contained"
                disabled={isLoading}
                onClick={() => setIsLoading(true)}
            >
                Show splash screen for 2 seconds
            </Button>
            <p role="status">{isLoading ? "Loading…" : "Ready"}</p>
        </DemoSection>
    );
}
