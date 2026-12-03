import type { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { useEffect, useState } from "react";
import { Evt } from "evt";
import { parseS3Uri, stringifyS3Uri, type S3Uri } from "core/tools/S3Uri";
import { S3ExplorerMainView, type S3ExplorerMainViewProps } from "./S3ExplorerMainView";

const meta = {
    tags: ["s3-file-operations"],
    title: "Shared/S3ExplorerMainView",
    component: S3ExplorerMainView
} satisfies Meta<typeof S3ExplorerMainView>;

export default meta;

type Story = StoryObj<typeof meta>;

type MockNode =
    | {
          type: "prefix segment";
          s3Uri: S3Uri.TerminatedByDelimiter;
          uploadProgressPercent: number | undefined;
          isDeleting: boolean;
          publicAccessAction: "make public" | "make private" | undefined;
          shouldShowShareAction: boolean;
          shouldShowRequestFilesAction: boolean;
      }
    | {
          type: "object";
          s3Uri: S3Uri.NonTerminatedByDelimiter;
          uploadProgressPercent: number | undefined;
          isDeleting: boolean;
          size: number;
          lastModified: number;
      };

const delimiter = "/";
const defaultPrefix = parsePrefixOrThrow("s3://analytics-data/");

function parsePrefixOrThrow(value: string): S3Uri.TerminatedByDelimiter {
    const s3Uri = parseS3Uri({
        value,
        delimiter
    });

    if (!s3Uri.isDelimiterTerminated) {
        throw new Error(`${value} is expected to be a prefix S3 URI`);
    }

    return s3Uri;
}

function parseObjectOrThrow(value: string): S3Uri.NonTerminatedByDelimiter {
    const s3Uri = parseS3Uri({
        value,
        delimiter
    });

    if (s3Uri.isDelimiterTerminated) {
        throw new Error(`${value} is expected to be an object S3 URI`);
    }

    return s3Uri;
}

function getDisplayName(s3Uri: S3Uri): string {
    if (s3Uri.keySegments.length === 0) {
        return s3Uri.bucket;
    }

    return s3Uri.keySegments.at(-1) ?? s3Uri.bucket;
}

const baseNodes: MockNode[] = [
    {
        type: "prefix segment",
        s3Uri: parsePrefixOrThrow("s3://analytics-data/exports/"),
        uploadProgressPercent: undefined,
        isDeleting: false,
        publicAccessAction: "make private",
        shouldShowShareAction: true,
        shouldShowRequestFilesAction: true
    },
    {
        type: "prefix segment",
        s3Uri: parsePrefixOrThrow("s3://analytics-data/raw/"),
        uploadProgressPercent: undefined,
        isDeleting: false,
        publicAccessAction: "make public",
        shouldShowShareAction: false,
        shouldShowRequestFilesAction: true
    },
    {
        type: "prefix segment",
        s3Uri: parsePrefixOrThrow("s3://analytics-data/tmp/"),
        uploadProgressPercent: 42,
        isDeleting: false,
        publicAccessAction: undefined,
        shouldShowShareAction: false,
        shouldShowRequestFilesAction: true
    },
    {
        type: "object",
        s3Uri: parseObjectOrThrow("s3://analytics-data/README.md"),
        size: 19_481,
        lastModified: new Date("2026-03-17T08:45:00Z").getTime(),
        uploadProgressPercent: undefined,
        isDeleting: false
    },
    {
        type: "object",
        s3Uri: parseObjectOrThrow("s3://analytics-data/budget-2026.csv"),
        size: 6_294_321,
        lastModified: new Date("2026-03-18T15:10:00Z").getTime(),
        uploadProgressPercent: undefined,
        isDeleting: false
    },
    {
        type: "object",
        s3Uri: parseObjectOrThrow("s3://analytics-data/new-upload.parquet"),
        size: 140_000_000,
        lastModified: new Date("2026-03-19T07:55:00Z").getTime(),
        uploadProgressPercent: 67,
        isDeleting: false
    }
];

const nestedNodes: MockNode[] = [
    {
        type: "prefix segment",
        s3Uri: parsePrefixOrThrow("s3://analytics-data/exports/2024/"),
        uploadProgressPercent: undefined,
        isDeleting: false,
        publicAccessAction: "make public",
        shouldShowShareAction: false,
        shouldShowRequestFilesAction: true
    },
    {
        type: "prefix segment",
        s3Uri: parsePrefixOrThrow("s3://analytics-data/exports/2025/"),
        uploadProgressPercent: undefined,
        isDeleting: false,
        publicAccessAction: "make private",
        shouldShowShareAction: true,
        shouldShowRequestFilesAction: true
    },
    {
        type: "object",
        s3Uri: parseObjectOrThrow("s3://analytics-data/exports/manifest.json"),
        size: 11_704,
        lastModified: new Date("2026-03-19T10:00:00Z").getTime(),
        uploadProgressPercent: undefined,
        isDeleting: false
    },
    {
        type: "object",
        s3Uri: parseObjectOrThrow("s3://analytics-data/exports/readme.txt"),
        size: 8_122,
        lastModified: new Date("2026-03-18T09:15:00Z").getTime(),
        uploadProgressPercent: undefined,
        isDeleting: false
    }
];

const placeholderArgs: S3ExplorerMainViewProps = {
    isListing: false,
    profileNameForSharing: "anonymous",
    canRequestFilesIfEmpty: true,
    listedPrefix: {
        s3Uri: defaultPrefix,
        isErrored: false,
        items: [],
        isFullyQualifiedUri: false
    },
    onNavigate: action("navigate"),
    onNavigateBack: action("navigateBack"),
    onPutObjects: action("putObjects"),
    onCreateDirectory: action("createDirectory"),
    onDelete: action("delete"),
    onDownload: action("download"),
    onShareObject: action("shareObject"),
    onSharePrefix: action("sharePrefix"),
    onRequestFiles: action("requestFiles"),
    onBookmark: action("bookmark"),
    bookmarkedS3Uris: [],
    onChangePrefixPolicy: action("changePrefixPolicy"),
    evtAction: Evt.create<"CHOSE FILES TO UPLOAD">(),
    isUploadDisabled: false,
    onDisplayCopyFeedback: action("onDisplayCopyFeedback")
};

function toListedItems(
    nodes: MockNode[],
    currentPrefix: S3Uri.TerminatedByDelimiter
): S3ExplorerMainViewProps["listedPrefix"] {
    const prefixValue = `${currentPrefix.bucket}/${currentPrefix.keySegments.join("/")}`;

    const items = nodes
        .filter(node => {
            const nodePrefix = `${node.s3Uri.bucket}/${node.s3Uri.keySegments.join("/")}`;

            if (currentPrefix.keySegments.length === 0) {
                return (
                    node.s3Uri.bucket === currentPrefix.bucket &&
                    node.s3Uri.keySegments.length <= 1
                );
            }

            return (
                nodePrefix.startsWith(prefixValue) &&
                node.s3Uri.keySegments.length === currentPrefix.keySegments.length + 1
            );
        })
        .map(node => {
            switch (node.type) {
                case "prefix segment":
                    return {
                        ...node,
                        displayName: getDisplayName(node.s3Uri)
                    };
                case "object":
                    return {
                        ...node,
                        displayName: getDisplayName(node.s3Uri)
                    };
            }
        });

    return {
        s3Uri: currentPrefix,
        isErrored: false,
        items,
        isFullyQualifiedUri: false
    };
}

function StatefulExplorer(
    props: Omit<
        S3ExplorerMainViewProps,
        | "listedPrefix"
        | "onNavigate"
        | "onNavigateBack"
        | "onCreateDirectory"
        | "onDelete"
        | "onPutObjects"
        | "onDownload"
        | "onShareObject"
        | "onSharePrefix"
        | "onRequestFiles"
        | "onBookmark"
        | "bookmarkedS3Uris"
        | "onChangePrefixPolicy"
        | "evtAction"
        | "onDisplayCopyFeedback"
    >
) {
    const [currentPrefix, setCurrentPrefix] =
        useState<S3Uri.TerminatedByDelimiter>(defaultPrefix);
    const [nodes, setNodes] = useState<MockNode[]>(baseNodes);
    const evtAction = useState(() => Evt.create<"CHOSE FILES TO UPLOAD">())[0];

    useEffect(() => {
        setCurrentPrefix(defaultPrefix);
        setNodes(baseNodes);
    }, []);

    return (
        <div style={{ maxWidth: 1200, padding: 24 }}>
            <S3ExplorerMainView
                {...props}
                listedPrefix={toListedItems(
                    currentPrefix.keySegments.length === 0
                        ? nodes
                        : [...nodes, ...nestedNodes],
                    currentPrefix
                )}
                onNavigate={({ s3Uri }) => {
                    action("navigate")(s3Uri);

                    if (s3Uri.isDelimiterTerminated) {
                        setCurrentPrefix(s3Uri);
                    }
                }}
                onNavigateBack={() => {
                    action("navigateBack")();
                    setCurrentPrefix(defaultPrefix);
                }}
                onCreateDirectory={({ prefixSegment }) => {
                    action("createDirectory")(prefixSegment);

                    setNodes(previousNodes => [
                        ...previousNodes,
                        {
                            type: "prefix segment",
                            s3Uri: {
                                ...currentPrefix,
                                keySegments: [
                                    ...currentPrefix.keySegments,
                                    prefixSegment
                                ],
                                isDelimiterTerminated: true
                            },
                            uploadProgressPercent: undefined,
                            isDeleting: false,
                            publicAccessAction: "make public",
                            shouldShowShareAction: false,
                            shouldShowRequestFilesAction: true
                        }
                    ]);
                }}
                onDelete={({ s3Uris }) => {
                    action("delete")(s3Uris);

                    setNodes(previousNodes =>
                        previousNodes.filter(
                            node =>
                                !s3Uris.some(
                                    s3Uri =>
                                        JSON.stringify(s3Uri) ===
                                        JSON.stringify(node.s3Uri)
                                )
                        )
                    );
                }}
                onPutObjects={({ files }) => {
                    action("putObjects")(files);

                    const now = Date.now();

                    setNodes(previousNodes => [
                        ...previousNodes,
                        ...files.map((file, index) => {
                            const s3Uri: S3Uri.NonTerminatedByDelimiter = {
                                bucket: currentPrefix.bucket,
                                delimiter: currentPrefix.delimiter,
                                keySegments: [
                                    ...currentPrefix.keySegments,
                                    ...file.relativePathSegments,
                                    file.fileBasename
                                ],
                                isDelimiterTerminated: false
                            };

                            return {
                                type: "object" as const,
                                s3Uri,
                                size:
                                    file.blob instanceof File
                                        ? file.blob.size
                                        : 15_000 + index,
                                lastModified: now + index,
                                uploadProgressPercent: undefined,
                                isDeleting: false
                            };
                        })
                    ]);
                }}
                onDownload={({ s3Uris }) => {
                    action("download")(s3Uris);
                }}
                onShareObject={({ s3Uri }) => {
                    action("shareObject")(s3Uri);
                }}
                onSharePrefix={params => {
                    action("sharePrefix")(params);
                }}
                onRequestFiles={params => {
                    action("requestFiles")(params);
                }}
                onBookmark={({ s3Uri }) => {
                    action("bookmark")(s3Uri);
                }}
                bookmarkedS3Uris={[]}
                onChangePrefixPolicy={({ action: policyAction, s3Uri }) => {
                    action("changePrefixPolicy")({ action: policyAction, s3Uri });

                    setNodes(previousNodes =>
                        previousNodes.map(node => {
                            if (
                                node.type !== "prefix segment" ||
                                JSON.stringify(node.s3Uri) !== JSON.stringify(s3Uri)
                            ) {
                                return node;
                            }

                            return {
                                ...node,
                                publicAccessAction:
                                    policyAction === "make public"
                                        ? "make private"
                                        : "make public",
                                shouldShowShareAction: policyAction === "make public"
                            };
                        })
                    );
                }}
                evtAction={evtAction}
                onDisplayCopyFeedback={({ s3Uri }) => {
                    action("onDisplayCopyFeedback")(s3Uri);
                }}
            />
        </div>
    );
}

export const Playground: Story = {
    args: placeholderArgs,
    render: ({
        className,
        isListing,
        isUploadDisabled,
        profileNameForSharing,
        canRequestFilesIfEmpty
    }) => (
        <StatefulExplorer
            className={className}
            isListing={isListing}
            isUploadDisabled={isUploadDisabled}
            profileNameForSharing={profileNameForSharing}
            canRequestFilesIfEmpty={canRequestFilesIfEmpty}
        />
    )
};

export const ListingInProgress: Story = {
    args: {
        ...placeholderArgs,
        isListing: true
    },
    render: ({
        className,
        isListing,
        isUploadDisabled,
        profileNameForSharing,
        canRequestFilesIfEmpty
    }) => (
        <StatefulExplorer
            className={className}
            isListing={isListing}
            isUploadDisabled={isUploadDisabled}
            profileNameForSharing={profileNameForSharing}
            canRequestFilesIfEmpty={canRequestFilesIfEmpty}
        />
    )
};

export const RequestFilesUnavailable: Story = {
    args: {
        ...placeholderArgs,
        canRequestFilesIfEmpty: false,
        listedPrefix: toListedItems(
            baseNodes.map(node =>
                node.type === "prefix segment"
                    ? { ...node, shouldShowRequestFilesAction: false }
                    : node
            ),
            defaultPrefix
        )
    },
    render: args => (
        <div style={{ maxWidth: 1200, padding: 24 }}>
            <S3ExplorerMainView {...args} />
        </div>
    )
};

export const RowActionOverflow: Story = {
    args: {
        ...placeholderArgs,
        listedPrefix: toListedItems([baseNodes[0], baseNodes[3]], defaultPrefix),
        onNavigate: fn(),
        onRequestFiles: fn(),
        onChangePrefixPolicy: fn()
    },
    render: args => (
        <div style={{ maxWidth: 1200, padding: 24 }}>
            <S3ExplorerMainView {...args} />
        </div>
    ),
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        const checkbox = await canvas.findByRole("checkbox", { name: "Select exports" });
        await userEvent.click(checkbox);
        const row = within(checkbox.closest("tr")!);
        // Filename, three inline actions, and the separate overflow trigger.
        await expect(row.getAllByRole("button")).toHaveLength(5);
        for (const name of ["Copy S3 URI", "Add to bookmarks", "Share"]) {
            await waitFor(() => expect(row.getByRole("button", { name })).toBeVisible());
        }
        await expect(
            row
                .getAllByRole("button")
                .filter(button => button.hasAttribute("aria-label"))
                .map(button => button.getAttribute("aria-label"))
        ).toEqual(["Copy S3 URI", "Add to bookmarks", "Share", "More actions"]);
        await userEvent.click(row.getByRole("button", { name: "More actions" }));
        const menu = within(await body.findByRole("menu", { name: "More actions" }));
        await expect(menu.getAllByRole("menuitem").map(item => item.textContent)).toEqual(
            ["Make private", "Download", "Request files", "Delete"]
        );
        await expect(menu.getAllByRole("separator")).toHaveLength(1);
        await expect(checkbox).toBeChecked();
        await userEvent.click(menu.getByRole("menuitem", { name: "Request files" }));
        await expect(args.onRequestFiles).toHaveBeenCalledTimes(1);
        await expect(args.onRequestFiles).toHaveBeenCalledWith({
            s3Uri: parsePrefixOrThrow("s3://analytics-data/exports/")
        });
        await expect(args.onNavigate).not.toHaveBeenCalled();
        await expect(args.onChangePrefixPolicy).not.toHaveBeenCalled();
        await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
        await expect(checkbox).toBeChecked();
    }
};

export const ObjectRowOverflow: Story = {
    ...RowActionOverflow,
    args: {
        ...placeholderArgs,
        listedPrefix: toListedItems([baseNodes[3]], defaultPrefix),
        onBookmark: fn(),
        onNavigate: fn()
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        const checkbox = await canvas.findByRole("checkbox", {
            name: "Select README.md"
        });
        await userEvent.click(checkbox);
        const row = within(checkbox.closest("tr")!);
        await expect(row.getAllByRole("button")).toHaveLength(4);
        await expect(
            row
                .getAllByRole("button")
                .filter(button => button.hasAttribute("aria-label"))
                .map(button => button.getAttribute("aria-label"))
        ).toEqual(["Copy S3 URI", "Share", "More actions"]);
        await userEvent.click(row.getByRole("button", { name: "More actions" }));
        const menu = within(await body.findByRole("menu", { name: "More actions" }));
        await expect(menu.getAllByRole("menuitem").map(item => item.textContent)).toEqual(
            ["Add to bookmarks", "Download", "Delete"]
        );
        await expect(menu.getAllByRole("separator")).toHaveLength(1);
        await userEvent.click(menu.getByRole("menuitem", { name: "Add to bookmarks" }));
        await expect(args.onBookmark).toHaveBeenCalledTimes(1);
        await expect(args.onBookmark).toHaveBeenCalledWith({
            s3Uri: parseObjectOrThrow("s3://analytics-data/README.md")
        });
        await expect(args.onNavigate).not.toHaveBeenCalled();
        await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
        await expect(checkbox).toBeChecked();
    }
};

export const RowOverflowKeyboardNavigation: Story = {
    ...RowActionOverflow,
    args: {
        ...RowActionOverflow.args,
        onBookmark: undefined,
        bookmarkedS3Uris: [parsePrefixOrThrow("s3://analytics-data/exports/")],
        onSharePrefix: fn()
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        const checkbox = await canvas.findByRole("checkbox", { name: "Select exports" });
        await userEvent.click(checkbox);
        const row = within(checkbox.closest("tr")!);
        const trigger = row.getByRole("button", { name: "More actions" });
        await expect(
            row.getByRole("button", { name: "Delete from bookmarks" })
        ).toBeDisabled();
        for (let i = 0; i < 4; i++) {
            await userEvent.tab();
        }
        await expect(trigger).toHaveFocus();
        await userEvent.keyboard("{ArrowDown}");
        let menu = within(await body.findByRole("menu", { name: "More actions" }));
        await expect(menu.getByRole("menuitem", { name: "Make private" })).toHaveFocus();
        await userEvent.keyboard("{Escape}");
        await waitFor(() => expect(trigger).toHaveFocus());
        await expect(args.onSharePrefix).not.toHaveBeenCalled();
        await userEvent.keyboard("{Enter}");
        menu = within(await body.findByRole("menu", { name: "More actions" }));
        await expect(menu.getByRole("menuitem", { name: "Make private" })).toHaveFocus();
        await userEvent.keyboard("{ArrowDown}{ArrowDown}");
        await expect(menu.getByRole("menuitem", { name: "Request files" })).toHaveFocus();
        await userEvent.keyboard("{Enter}");
        await expect(args.onRequestFiles).toHaveBeenCalledTimes(1);
        await expect(args.onRequestFiles).toHaveBeenCalledWith({
            s3Uri: parsePrefixOrThrow("s3://analytics-data/exports/")
        });
        await expect(checkbox).toBeChecked();
    }
};

export const BusyRowOverflow: Story = {
    ...RowActionOverflow,
    args: {
        ...placeholderArgs,
        listedPrefix: toListedItems([baseNodes[5]], defaultPrefix),
        onShareObject: fn(),
        onBookmark: fn()
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        const checkbox = await canvas.findByRole("checkbox", {
            name: "Select new-upload.parquet"
        });
        await userEvent.click(checkbox);
        const row = within(checkbox.closest("tr")!);
        await expect(row.getByRole("button", { name: "Share" })).toBeDisabled();
        await expect(row.getByRole("button", { name: "Copy S3 URI" })).toBeEnabled();
        await userEvent.click(row.getByRole("button", { name: "More actions" }));
        const menu = within(await body.findByRole("menu", { name: "More actions" }));
        for (const name of ["Download", "Add to bookmarks"]) {
            await expect(menu.getByRole("menuitem", { name })).toHaveAttribute(
                "aria-disabled",
                "true"
            );
        }
        await expect(args.onShareObject).not.toHaveBeenCalled();
        await expect(args.onBookmark).not.toHaveBeenCalled();
        await userEvent.keyboard("{Escape}");
    }
};

export const MultipleSelectionHidesRowOverflow: Story = {
    ...RowActionOverflow,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const prefixCheckbox = await canvas.findByRole("checkbox", {
            name: "Select exports"
        });
        const objectCheckbox = canvas.getByRole("checkbox", { name: "Select README.md" });
        await userEvent.click(prefixCheckbox);
        await waitFor(() =>
            expect(
                within(prefixCheckbox.closest("tr")!).getByRole("button", {
                    name: "More actions"
                })
            ).toBeVisible()
        );
        await userEvent.click(objectCheckbox);
        for (const checkbox of [prefixCheckbox, objectCheckbox]) {
            await expect(checkbox).toBeChecked();
            await expect(
                within(checkbox.closest("tr")!).queryByRole("button", {
                    name: "More actions"
                })
            ).not.toBeInTheDocument();
        }
    }
};

export const EmptyPrefix: Story = {
    args: {
        isListing: false,
        profileNameForSharing: "anonymous",
        canRequestFilesIfEmpty: true,
        listedPrefix: {
            s3Uri: defaultPrefix,
            isErrored: false,
            items: [],
            isFullyQualifiedUri: false
        },
        onNavigate: action("navigate"),
        onNavigateBack: action("navigateBack"),
        onPutObjects: action("putObjects"),
        onCreateDirectory: action("createDirectory"),
        onDelete: action("delete"),
        onDownload: action("download"),
        onShareObject: action("shareObject"),
        onSharePrefix: action("sharePrefix"),
        onRequestFiles: action("requestFiles"),
        onBookmark: action("bookmark"),
        bookmarkedS3Uris: [],
        onChangePrefixPolicy: action("changePrefixPolicy"),
        onDisplayCopyFeedback: action("onDisplayCopyFeedback"),
        evtAction: Evt.create<"CHOSE FILES TO UPLOAD">(),
        isUploadDisabled: false
    },
    render: args => (
        <div style={{ maxWidth: 1200, padding: 24 }}>
            <S3ExplorerMainView {...args} />
        </div>
    )
};

export const EmptyPrefixWithoutRequestFiles: Story = {
    args: {
        ...placeholderArgs,
        canRequestFilesIfEmpty: false,
        listedPrefix: {
            s3Uri: defaultPrefix,
            isErrored: false,
            items: [],
            isFullyQualifiedUri: false
        }
    },
    render: args => (
        <div style={{ maxWidth: 1200, padding: 24 }}>
            <S3ExplorerMainView {...args} />
        </div>
    )
};

const fullyQualifiedObject: S3ExplorerMainViewProps.Item.Object = {
    type: "object",
    s3Uri: parseObjectOrThrow("s3://analytics-data/README.md"),
    size: 19_481,
    lastModified: new Date("2026-03-17T08:45:00Z").getTime(),
    uploadProgressPercent: undefined,
    isDeleting: false,
    displayName: "README.md"
};

function FullyQualifiedObjectExplorer(props: S3ExplorerMainViewProps) {
    const [listedPrefix, setListedPrefix] = useState(props.listedPrefix);

    useEffect(() => {
        setListedPrefix(props.listedPrefix);
    }, [props.listedPrefix]);

    return (
        <div style={{ maxWidth: 1200, padding: 24 }}>
            <S3ExplorerMainView
                {...props}
                listedPrefix={listedPrefix}
                onNavigate={({ s3Uri }) => {
                    props.onNavigate({ s3Uri });

                    if (
                        !s3Uri.isDelimiterTerminated &&
                        stringifyS3Uri(s3Uri) ===
                            stringifyS3Uri(fullyQualifiedObject.s3Uri)
                    ) {
                        setListedPrefix({
                            s3Uri: fullyQualifiedObject.s3Uri,
                            isErrored: false,
                            items: [fullyQualifiedObject],
                            isFullyQualifiedUri: true
                        });
                    }
                }}
                onNavigateBack={() => {
                    props.onNavigateBack();
                    setListedPrefix(toListedItems(baseNodes, defaultPrefix));
                }}
            />
        </div>
    );
}

export const FullyQualifiedObject: Story = {
    args: {
        isListing: false,
        profileNameForSharing: "anonymous",
        canRequestFilesIfEmpty: false,
        listedPrefix: {
            s3Uri: fullyQualifiedObject.s3Uri,
            isErrored: false,
            items: [fullyQualifiedObject],
            isFullyQualifiedUri: true
        },
        onNavigate: action("navigate"),
        onNavigateBack: action("navigateBack"),
        onPutObjects: action("putObjects"),
        onCreateDirectory: action("createDirectory"),
        onDelete: action("delete"),
        onDownload: action("download"),
        onShareObject: action("shareObject"),
        onSharePrefix: action("sharePrefix"),
        onRequestFiles: action("requestFiles"),
        onBookmark: action("bookmark"),
        bookmarkedS3Uris: [],
        onChangePrefixPolicy: action("changePrefixPolicy"),
        onDisplayCopyFeedback: action("onDisplayCopyFeedback"),
        evtAction: Evt.create<"CHOSE FILES TO UPLOAD">(),
        isUploadDisabled: false
    },
    render: args => <FullyQualifiedObjectExplorer {...args} />
};

export const AccessDenied: Story = {
    args: {
        isListing: false,
        profileNameForSharing: "anonymous",
        canRequestFilesIfEmpty: false,
        listedPrefix: {
            s3Uri: defaultPrefix,
            isErrored: true,
            error: {
                isSuccess: false,
                isKnownError: true,
                errorCase: "access denied"
            }
        },
        onNavigate: action("navigate"),
        onNavigateBack: action("navigateBack"),
        onPutObjects: action("putObjects"),
        onCreateDirectory: action("createDirectory"),
        onDelete: action("delete"),
        onDownload: action("download"),
        onShareObject: action("shareObject"),
        onSharePrefix: action("sharePrefix"),
        onRequestFiles: action("requestFiles"),
        onBookmark: action("bookmark"),
        bookmarkedS3Uris: [],
        onChangePrefixPolicy: action("changePrefixPolicy"),
        evtAction: Evt.create<"CHOSE FILES TO UPLOAD">(),
        onDisplayCopyFeedback: action("onDisplayCopyFeedback"),
        isUploadDisabled: false
    },
    render: args => (
        <div style={{ maxWidth: 1200, padding: 24 }}>
            <S3ExplorerMainView {...args} />
        </div>
    )
};

export const FileOperations: Story = {
    ...RowActionOverflow,
    args: { ...RowActionOverflow.args, onDuplicate: fn(), onMove: fn(), onRename: fn() },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        const checkbox = await canvas.findByRole("checkbox", { name: "Select exports" });
        await userEvent.click(checkbox);
        const row = within(checkbox.closest("tr")!);
        await expect(row.getAllByRole("button")).toHaveLength(5);
        await expect(
            row
                .getAllByRole("button")
                .filter(button => button.hasAttribute("aria-label"))
                .map(button => button.getAttribute("aria-label"))
        ).toEqual(["Copy S3 URI", "Add to bookmarks", "Share", "More actions"]);
        await userEvent.click(row.getByRole("button", { name: "More actions" }));
        let menu = within(await body.findByRole("menu", { name: "More actions" }));
        await expect(menu.getAllByRole("menuitem").map(item => item.textContent)).toEqual(
            [
                "Make private",
                "Download",
                "Request files",
                "Move to…",
                "Rename",
                "Duplicate",
                "Delete"
            ]
        );
        await expect(menu.getAllByRole("separator")).toHaveLength(2);
        for (const name of ["Move to…", "Delete"]) {
            await expect(
                menu.getByRole("menuitem", { name }).previousElementSibling
            ).toHaveAttribute("role", "separator");
        }
        await userEvent.click(menu.getByRole("menuitem", { name: "Duplicate" }));
        await expect(args.onDuplicate).toHaveBeenCalledWith({
            s3Uris: [parsePrefixOrThrow("s3://analytics-data/exports/")]
        });
        await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
        await userEvent.click(row.getByRole("button", { name: "More actions" }));
        menu = within(await body.findByRole("menu", { name: "More actions" }));
        await userEvent.click(menu.getByRole("menuitem", { name: "Rename" }));
        await expect(args.onRename).toHaveBeenCalledWith({
            s3Uri: parsePrefixOrThrow("s3://analytics-data/exports/")
        });
        await expect(args.onNavigate).not.toHaveBeenCalled();
    }
};
