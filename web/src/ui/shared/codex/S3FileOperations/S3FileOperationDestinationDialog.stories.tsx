import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within, waitFor } from "@storybook/test";
import {
    S3FileOperationDestinationDialog,
    type S3FileOperationDestinationDialogProps
} from "./S3FileOperationDestinationDialog";

const directories: Record<string, { name: string; uri: string }[]> = {
    "s3://analytics/": ["exports", "raw", "reports", "archive", "models"].map(name => ({
        name,
        uri: `s3://analytics/${name}/`
    })),
    "s3://analytics/archive/": [{ name: "2026", uri: "s3://analytics/archive/2026/" }]
};
const meta = {
    tags: ["s3-file-operations"],
    title: "Shared/S3FileOperations/DestinationDialog",
    component: S3FileOperationDestinationDialog,
    args: {
        isOpen: true,
        itemCount: 2,
        bookmarks: [
            { name: "Personal Bucket", uri: "s3://analytics/", isReadonly: true },
            { name: "Archive", uri: "s3://analytics/archive/", isReadonly: false }
        ],
        delimiter: "/",
        sources: [{ uri: "s3://analytics/incoming/report.csv", isDirectory: false }],
        loadDirectories: fn(async (directory: string) => directories[directory] ?? []),
        onConfirm: fn(),
        onClose: fn()
    }
} satisfies Meta<typeof S3FileOperationDestinationDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Move: Story = {
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await expect(page.getByRole("button", { name: "Personal Bucket" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Archive" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
        await expect(page.queryByRole("alert")).not.toBeInTheDocument();
        await expect(args.loadDirectories).not.toHaveBeenCalled();
    }
};
export const NoBookmarks: Story = {
    args: { bookmarks: [] },
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await expect(
            page.getByText("No bookmarked directories in this bucket.")
        ).toBeVisible();
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
    }
};
export const Empty: Story = {
    args: {
        bookmarks: [{ name: "Empty", uri: "s3://analytics/empty/", isReadonly: false }]
    },
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Empty" }));
        await page.findByText("No subfolders. You can use this destination.");
    }
};
export const Loading: Story = {
    args: {
        loadDirectories: fn<S3FileOperationDestinationDialogProps["loadDirectories"]>(
            () => new Promise(() => {})
        )
    },
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Personal Bucket" }));
        await page.findByLabelText("Loading folders…");
    }
};
export const AccessDenied: Story = {
    args: {
        loadDirectories: fn<S3FileOperationDestinationDialogProps["loadDirectories"]>(
            async () => {
                throw new Error("Access denied to this directory");
            }
        )
    },
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Personal Bucket" }));
        await page.findByRole("alert");
    }
};
export const LongPath: Story = {
    args: {
        bookmarks: [
            {
                name: "Reports",
                uri: "s3://analytics/very-long-directory-name/another-long-directory-name/2026/reports/",
                isReadonly: false
            }
        ]
    },
    play: async ({ canvasElement }) => {
        await userEvent.click(
            within(canvasElement.ownerDocument.body).getByRole("button", {
                name: "Reports"
            })
        );
    }
};
export const BrowseAndConfirm: Story = {
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Personal Bucket" }));
        await userEvent.click(await page.findByRole("button", { name: "archive" }));
        await page.findByRole("button", { name: "2026" });
        await userEvent.click(page.getByRole("button", { name: "Move items" }));
        await expect(args.onConfirm).toHaveBeenCalledWith("s3://analytics/archive/");
    }
};
export const BookmarkAsDestination: Story = {
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Archive" }));
        await waitFor(() =>
            expect(page.getByRole("button", { name: "Move items" })).toBeEnabled()
        );
        await userEvent.click(page.getByRole("button", { name: "Move items" }));
        await expect(args.onConfirm).toHaveBeenCalledWith("s3://analytics/archive/");
    }
};
export const BackToBookmarks: Story = {
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Archive" }));
        await page.findByRole("button", { name: "2026" });
        await userEvent.click(page.getByRole("button", { name: "Back to bookmarks" }));
        await expect(page.getByRole("button", { name: "Archive" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Personal Bucket" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
        await expect(page.queryByRole("alert")).not.toBeInTheDocument();
    }
};
export const InvalidSelfDestination: Story = {
    args: { sources: [{ uri: "s3://analytics/reports/", isDirectory: true }] },
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Personal Bucket" }));
        await userEvent.click(await page.findByRole("button", { name: "reports" }));
        await page.findByRole("alert");
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
    }
};
export const CreatePrefixAndConfirm: Story = {
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Personal Bucket" }));
        await waitFor(() =>
            expect(page.getByRole("button", { name: "Create new prefix" })).toBeEnabled()
        );
        await userEvent.click(page.getByRole("button", { name: "Create new prefix" }));
        await userEvent.type(
            page.getByRole("textbox", { name: "New folder name" }),
            "new-destination"
        );
        await userEvent.click(page.getByRole("button", { name: "Create" }));
        await waitFor(() =>
            expect(page.getByRole("button", { name: "Move items" })).toBeEnabled()
        );
        await userEvent.click(page.getByRole("button", { name: "Move items" }));
        await expect(args.onConfirm).toHaveBeenCalledWith(
            "s3://analytics/new-destination/"
        );
    }
};
export const EditDestination: Story = {
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Personal Bucket" }));
        await userEvent.click(
            page.getByRole("button", { name: "Edit destination path" })
        );
        const input = page.getByRole("textbox", { name: "Destination path" });
        await userEvent.clear(input);
        await userEvent.type(input, "s3://analytics/another/archive{Enter}");
        await waitFor(() =>
            expect(page.getByRole("button", { name: "Move items" })).toBeEnabled()
        );
        await userEvent.click(page.getByRole("button", { name: "Move items" }));
        await expect(args.onConfirm).toHaveBeenCalledWith(
            "s3://analytics/another/archive/"
        );
    }
};
export const RejectCrossBucketPath: Story = {
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Personal Bucket" }));
        await waitFor(() => expect(args.loadDirectories).toHaveBeenCalledTimes(1));
        await userEvent.click(
            page.getByRole("button", { name: "Edit destination path" })
        );
        const input = page.getByRole("textbox", { name: "Destination path" });
        await userEvent.clear(input);
        await userEvent.type(input, "s3://another-bucket/archive{Enter}");
        await expect(page.getByRole("button", { name: "Go" })).toBeDisabled();
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
        await expect(args.loadDirectories).toHaveBeenCalledTimes(1);
        await expect(args.onConfirm).not.toHaveBeenCalled();
    }
};
