import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { SuspenseFallback } from "./SuspenseFallback";
import { OnyxiaUi } from "./theme";

const App = lazy(() => import("./App.tsx"));

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <OnyxiaUi>
            <Suspense fallback={<SuspenseFallback />}>
                <App />
            </Suspense>
        </OnyxiaUi>
    </StrictMode>,
);
