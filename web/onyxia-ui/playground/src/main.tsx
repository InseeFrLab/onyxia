import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createOnyxiaUi } from "onyxia-ui";
import { App } from "./App";
import "./style.css";

const { OnyxiaUi } = createOnyxiaUi({});

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <OnyxiaUi>
            <App />
        </OnyxiaUi>
    </StrictMode>,
);
