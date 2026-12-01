import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { Evt, type UnpackEvt } from "evt";
import { useConst } from "powerhooks/useConst";
import { Button } from "onyxia-ui/Button";
import { parseS3Uri } from "core/tools/S3Uri";
import { MoveDialog, type MoveDialogProps } from "./MoveDialog";

type Args = UnpackEvt<MoveDialogProps["evtOpen"]>;
const uri = (value: string) => parseS3Uri({ value, delimiter: "/" });

function MoveDialogExample(args: Args) {
    const evtOpen = useConst(() => new Evt<Args>());
    return (
        <>
            <Button onClick={() => evtOpen.post(args)}>Select destination</Button>
            <MoveDialog evtOpen={evtOpen} />
        </>
    );
}

const meta = {
    title: "Pages/S3Explorer/MoveDialog",
    tags: ["s3-file-operations"],
    component: MoveDialogExample,
    args: {
        s3Uris: [uri("s3://analytics/incoming/report.csv")],
        bookmarks: [
            {
                displayName: "Personal Bucket",
                s3Uri: uri("s3://analytics/"),
                isReadonly: true
            },
            {
                displayName: "Archive",
                s3Uri: uri("s3://analytics/archive/"),
                isReadonly: false
            },
            {
                displayName: "A file",
                s3Uri: uri("s3://analytics/file.csv"),
                isReadonly: false
            },
            { displayName: "Other bucket", s3Uri: uri("s3://other/"), isReadonly: true }
        ],
        loadDirectories: fn(async () => []),
        resolveDoProceed: fn()
    }
} satisfies Meta<typeof MoveDialogExample>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DirectoryBookmarksFromSourceBucket: Story = {
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Select destination" }));
        await expect(page.getByRole("button", { name: "Personal Bucket" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Archive" })).toBeVisible();
        await expect(
            page.queryByRole("button", { name: "A file" })
        ).not.toBeInTheDocument();
        await expect(
            page.queryByRole("button", { name: "Other bucket" })
        ).not.toBeInTheDocument();
        await expect(args.loadDirectories).not.toHaveBeenCalled();
        await userEvent.click(page.getByRole("button", { name: "Archive" }));
        await waitFor(() =>
            expect(page.getByRole("button", { name: "Move items" })).toBeEnabled()
        );
        await userEvent.click(page.getByRole("button", { name: "Move items" }));
        await expect(args.resolveDoProceed).toHaveBeenCalledWith({
            doProceed: true,
            destinationS3Uri: uri("s3://analytics/archive/")
        });
    }
};

export const DifferentSourceBucket: Story = {
    args: { s3Uris: [uri("s3://other/file.csv")] },
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Select destination" }));
        await expect(page.getByRole("button", { name: "Other bucket" })).toBeVisible();
        await expect(
            page.queryByRole("button", { name: "Personal Bucket" })
        ).not.toBeInTheDocument();
        await expect(
            page.queryByRole("button", { name: "Archive" })
        ).not.toBeInTheDocument();
    }
};

export const SourcesFromDifferentBuckets: Story = {
    args: { s3Uris: [uri("s3://analytics/file.csv"), uri("s3://other/file.csv")] },
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Select destination" }));
        await expect(
            page.getByText("No bookmarked directories in this bucket.")
        ).toBeVisible();
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
        await expect(args.loadDirectories).not.toHaveBeenCalled();
    }
};
