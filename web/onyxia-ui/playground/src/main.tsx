import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { OnyxiaUi } from "~/ui-toolkit";

const App = lazy(() => import("./App").then(({ App }) => ({ default: App })));

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <OnyxiaUi>
            <Suspense>
                <App />
            </Suspense>
        </OnyxiaUi>
    </StrictMode>,
);
