import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import {
    S3FileOperationDestinationDialog,
    type S3FileOperationDestinationDialogProps
} from "./S3FileOperationDestinationDialog";

const baseArgs: S3FileOperationDestinationDialogProps = {
    isOpen: true,
    itemCount: 2,
    doDeleteSource: true,
    directory: undefined,
    delimiter: "/",
    bookmarkGroups: [
        {
            type: "bookmarks",
            items: [
                {
                    displayName: "Archive",
                    uri: "s3://analytics/archive/",
                    isReadonly: false
                }
            ]
        },
        {
            type: "storage locations",
            items: [
                {
                    displayName: "Personal Bucket",
                    uri: "s3://analytics/",
                    isReadonly: true
                }
            ]
        }
    ],
    breadcrumbs: [],
    parentDirectory: undefined,
    directories: [],
    pathInput: undefined,
    newFolderName: undefined,
    isLoading: false,
    listingError: undefined,
    isForbiddenDestination: false,
    canCreateDirectory: false,
    canConfirm: false,
    onNavigate: fn(),
    onStartPathEditing: fn(),
    onPathInputChange: fn(),
    onSubmitPathInput: fn(),
    onStartDirectoryCreation: fn(),
    onNewFolderNameChange: fn(),
    onCancelDirectoryCreation: fn(),
    onCreateDirectory: fn(),
    onRetry: fn(),
    onConfirm: fn(),
    onClose: fn()
};
const directoryArgs = {
    directory: "s3://analytics/archive/",
    breadcrumbs: [
        { label: "analytics", uri: "s3://analytics/" },
        { label: "archive", uri: "s3://analytics/archive/" }
    ],
    parentDirectory: "s3://analytics/",
    directories: [{ name: "2026", uri: "s3://analytics/archive/2026/" }],
    canCreateDirectory: true,
    canConfirm: true
} satisfies Partial<S3FileOperationDestinationDialogProps>;
const meta = {
    tags: ["s3-file-operations"],
    title: "Shared/S3FileOperations/DestinationDialog",
    component: S3FileOperationDestinationDialog,
    args: baseArgs
} satisfies Meta<typeof S3FileOperationDestinationDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Move: Story = {
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await waitFor(() =>
            expect(page.getByRole("button", { name: "Personal Bucket" })).toBeVisible()
        );
        await waitFor(() =>
            expect(page.getByRole("button", { name: "Archive" })).toBeVisible()
        );
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
        await expect(page.queryByRole("alert")).not.toBeInTheDocument();
    }
};
export const NoBookmarks: Story = {
    args: { bookmarkGroups: [] },
    play: async ({ canvasElement }) => {
        await waitFor(() =>
            expect(
                within(canvasElement.ownerDocument.body).getByText(
                    "No bookmarked directories."
                )
            ).toBeVisible()
        );
    }
};
export const BookmarkAsDestination: Story = {
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "Archive" }));
        await expect(args.onNavigate).toHaveBeenCalledWith("s3://analytics/archive/");
        // Navigation is a signal: only a new view model can enable confirmation.
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
    }
};
export const Empty: Story = { args: { ...directoryArgs, directories: [] } };
export const Loading: Story = {
    args: {
        ...directoryArgs,
        isLoading: true,
        canCreateDirectory: false,
        canConfirm: false
    }
};
export const AccessDenied: Story = {
    args: {
        ...directoryArgs,
        listingError: "Access denied to this directory",
        canCreateDirectory: false,
        canConfirm: false
    },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement.ownerDocument.body).getByRole("button", {
                name: "Retry"
            })
        );
        await expect(args.onRetry).toHaveBeenCalledTimes(1);
    }
};
export const LongPath: Story = {
    args: {
        ...directoryArgs,
        directory:
            "s3://analytics/very-long-directory-name/another-long-directory-name/2026/reports/",
        parentDirectory:
            "s3://analytics/very-long-directory-name/another-long-directory-name/2026/",
        directories: [],
        breadcrumbs: [
            { label: "analytics", uri: "s3://analytics/" },
            {
                label: "very-long-directory-name",
                uri: "s3://analytics/very-long-directory-name/"
            },
            {
                label: "another-long-directory-name",
                uri: "s3://analytics/very-long-directory-name/another-long-directory-name/"
            },
            {
                label: "2026",
                uri: "s3://analytics/very-long-directory-name/another-long-directory-name/2026/"
            },
            {
                label: "reports",
                uri: "s3://analytics/very-long-directory-name/another-long-directory-name/2026/reports/"
            }
        ]
    }
};
export const BrowseAndConfirm: Story = {
    args: directoryArgs,
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await userEvent.click(page.getByRole("button", { name: "2026" }));
        await expect(args.onNavigate).toHaveBeenCalledWith(
            "s3://analytics/archive/2026/"
        );
        await userEvent.click(page.getByRole("button", { name: "Move items" }));
        await expect(args.onConfirm).toHaveBeenCalledTimes(1);
    }
};

export const SingleItemMove: Story = {
    args: { ...directoryArgs, itemCount: 1 },
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await waitFor(() => expect(page.getByText("Move 1 item to…")).toBeVisible());
        await userEvent.click(page.getByRole("button", { name: "Move item" }));
        await expect(args.onConfirm).toHaveBeenCalledTimes(1);
    }
};

export const CrossBucketCopy: Story = {
    args: { ...directoryArgs, doDeleteSource: false },
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await waitFor(() => expect(page.getByText("Copy 2 items to…")).toBeVisible());
        await userEvent.click(page.getByRole("button", { name: "Copy items" }));
        await expect(args.onConfirm).toHaveBeenCalledTimes(1);
    }
};

export const SingleItemCopy: Story = {
    args: { ...directoryArgs, itemCount: 1, doDeleteSource: false },
    play: async ({ canvasElement, args }) => {
        const page = within(canvasElement.ownerDocument.body);
        await waitFor(() => expect(page.getByText("Copy 1 item to…")).toBeVisible());
        await userEvent.click(page.getByRole("button", { name: "Copy item" }));
        await expect(args.onConfirm).toHaveBeenCalledTimes(1);
    }
};
export const BackToBookmarks: Story = {
    args: directoryArgs,
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement.ownerDocument.body).getByRole("button", {
                name: "Back to bookmarks"
            })
        );
        await expect(args.onNavigate).toHaveBeenCalledWith(undefined);
    }
};
export const InvalidSelfDestination: Story = {
    args: { ...directoryArgs, isForbiddenDestination: true, canConfirm: false },
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await expect(page.getByRole("alert")).toBeVisible();
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
    }
};
export const CreatePrefixAndConfirm: Story = {
    args: {
        ...directoryArgs,
        newFolderName: { value: "new-destination", isValid: true, hasError: false },
        canConfirm: false
    },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement.ownerDocument.body).getByRole("button", {
                name: "Create"
            })
        );
        await expect(args.onCreateDirectory).toHaveBeenCalledTimes(1);
    }
};
export const EditDestination: Story = {
    args: {
        ...directoryArgs,
        pathInput: { value: "s3://another-bucket/archive", isValid: true },
        canCreateDirectory: false,
        canConfirm: false
    },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement.ownerDocument.body).getByRole("button", { name: "Go" })
        );
        await expect(args.onSubmitPathInput).toHaveBeenCalledTimes(1);
    }
};
export const RejectInvalidPath: Story = {
    args: {
        ...directoryArgs,
        pathInput: { value: "https://another-bucket/archive", isValid: false },
        canCreateDirectory: false,
        canConfirm: false
    },
    play: async ({ canvasElement }) => {
        const page = within(canvasElement.ownerDocument.body);
        await expect(page.getByRole("button", { name: "Go" })).toBeDisabled();
        await expect(page.getByRole("button", { name: "Move items" })).toBeDisabled();
    }
};
