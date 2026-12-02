import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { useState } from "react";
import { Evt, type UnpackEvt } from "evt";
import {
    DeleteDirectoryDialog,
    type DeleteDirectoryDialogProps
} from "./DeleteDirectoryDialog";

function DialogStory(props: { onResolve: (result: { doProceed: boolean }) => void }) {
    const [evtOpen] = useState(() =>
        Evt.create<UnpackEvt<DeleteDirectoryDialogProps["evtOpen"]>>()
    );

    return (
        <>
            <button
                onClick={() =>
                    evtOpen.post({
                        s3Uri: {
                            bucket: "analytics-data",
                            keySegments: ["exports"],
                            delimiter: "/",
                            isDelimiterTerminated: true
                        },
                        publicAccessAction: "make private",
                        resolveDoProceed: props.onResolve
                    })
                }
            >
                Open delete confirmation
            </button>
            <DeleteDirectoryDialog evtOpen={evtOpen} />
        </>
    );
}

const meta = {
    title: "Pages/S3Explorer/DeleteDirectoryDialog",
    component: DialogStory,
    args: { onResolve: fn() },
    tags: ["s3-file-operations"]
} satisfies Meta<typeof DialogStory>;
export default meta;

type Story = StoryObj<typeof meta>;

export const ConfirmAndCancel: Story = {
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        const trigger = canvas.getByRole("button", { name: "Open delete confirmation" });
        await userEvent.click(trigger);
        let dialog = within(await body.findByRole("dialog"));
        await waitFor(() => expect(dialog.getByText("exports/")).toBeVisible());
        await expect(args.onResolve).not.toHaveBeenCalled();
        await userEvent.click(dialog.getByRole("button", { name: "Cancel" }));
        await expect(args.onResolve).toHaveBeenCalledTimes(1);
        await expect(args.onResolve).toHaveBeenLastCalledWith({ doProceed: false });
        await waitFor(() => expect(body.queryByRole("dialog")).not.toBeInTheDocument());
        await userEvent.click(trigger);
        dialog = within(await body.findByRole("dialog"));
        await userEvent.click(dialog.getByRole("button", { name: "Delete" }));
        await expect(args.onResolve).toHaveBeenCalledTimes(2);
        await expect(args.onResolve).toHaveBeenLastCalledWith({ doProceed: true });
        await waitFor(() => expect(body.queryByRole("dialog")).not.toBeInTheDocument());
    }
};
