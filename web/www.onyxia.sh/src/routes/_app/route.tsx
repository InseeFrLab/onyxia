import { createFileRoute, Outlet } from "@tanstack/react-router";
import { OnyxiaUi } from "#/ui-toolkit";

export const Route = createFileRoute("/_app")({
    component: AppLayout
});

function AppLayout() {
    return (
        <OnyxiaUi>
            <Outlet />
        </OnyxiaUi>
    );
}
