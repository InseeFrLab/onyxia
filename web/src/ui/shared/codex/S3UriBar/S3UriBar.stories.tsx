import type { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";
import { useEffect, useMemo, useState } from "react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { Evt } from "evt";
import { useConst } from "powerhooks";
import { parseS3Uri, stringifyS3Uri, type S3Uri } from "core/tools/S3Uri";
import { S3UriBar, type S3UriBarProps } from "./S3UriBar";

const meta = {
    tags: ["s3-file-operations", "s3-navigation"],
    title: "Shared/S3UriBar",
    component: S3UriBar
} satisfies Meta<typeof S3UriBar>;

export default meta;

type Story = StoryObj<typeof meta>;

const delimiter = "/";

function parsePrefixOrThrow(s3Uri: string): S3Uri {
    return parsePrefixOrThrowWithDelimiter({
        s3Uri,
        delimiter
    });
}

function parsePrefixOrThrowWithDelimiter(params: {
    s3Uri: string;
    delimiter: string;
}): S3Uri {
    const { s3Uri, delimiter } = params;

    return parseS3Uri({
        value: s3Uri,
        delimiter
    });
}

function parseTerminatedPrefixOrThrowWithDelimiter(params: {
    s3Uri: string;
    delimiter: string;
}): S3Uri.TerminatedByDelimiter {
    const parsedS3Uri = parsePrefixOrThrowWithDelimiter(params);

    if (!parsedS3Uri.isDelimiterTerminated) {
        throw new Error(`Expected delimiter-terminated S3 URI: ${params.s3Uri}`);
    }

    return parsedS3Uri;
}

function getS3UriBarS3Uri(params: {
    s3Uri: S3Uri;
    s3Uri_publicPrefix?: S3Uri.TerminatedByDelimiter | undefined;
}): NonNullable<S3UriBarProps["s3Uri"]> {
    const { s3Uri, s3Uri_publicPrefix } = params;

    return {
        s3Uri,
        s3Uri_publicPrefix:
            s3Uri_publicPrefix !== undefined &&
            s3Uri.bucket === s3Uri_publicPrefix.bucket &&
            s3Uri.delimiter === s3Uri_publicPrefix.delimiter &&
            stringifyS3Uri(s3Uri).startsWith(stringifyS3Uri(s3Uri_publicPrefix))
                ? s3Uri_publicPrefix
                : undefined
    };
}

function parseS3UriBarS3Uri(params: {
    s3Uri: string;
    s3Uri_publicPrefix?: string | undefined;
    delimiter?: string;
}): NonNullable<S3UriBarProps["s3Uri"]> {
    const { s3Uri, s3Uri_publicPrefix, delimiter = "/" } = params;

    return getS3UriBarS3Uri({
        s3Uri: parsePrefixOrThrowWithDelimiter({
            s3Uri,
            delimiter
        }),
        s3Uri_publicPrefix:
            s3Uri_publicPrefix === undefined
                ? undefined
                : parseTerminatedPrefixOrThrowWithDelimiter({
                      s3Uri: s3Uri_publicPrefix,
                      delimiter
                  })
    });
}

function makeHint(params: {
    type: S3UriBarProps["hints"][number]["type"];
    text: string;
    s3Uri: string;
    delimiter?: string;
}): S3UriBarProps["hints"][number] {
    const { delimiter = "/", ...rest } = params;

    return {
        ...rest,
        s3Uri: parsePrefixOrThrowWithDelimiter({
            s3Uri: rest.s3Uri,
            delimiter
        })
    };
}

function StatefulS3UriBar(args: S3UriBarProps) {
    const [s3Uri, setS3Uri] = useState(args.s3Uri);

    useEffect(() => {
        setS3Uri(args.s3Uri);
    }, [args.s3Uri]);

    return (
        <S3UriBar
            {...args}
            s3Uri={s3Uri}
            onS3UriChange={params => {
                args.onS3UriChange(params);
                setS3Uri(currentS3Uri =>
                    params.s3Uri === undefined
                        ? undefined
                        : getS3UriBarS3Uri({
                              s3Uri: params.s3Uri,
                              s3Uri_publicPrefix:
                                  currentS3Uri?.s3Uri_publicPrefix ??
                                  args.s3Uri?.s3Uri_publicPrefix
                          })
                );
            }}
        />
    );
}

function ImperativeCopyFeedbackStory(args: S3UriBarProps) {
    const evtAction = useConst(() =>
        Evt.create<{
            action: "display copy feedback";
            s3Uri: S3Uri;
        }>()
    );
    const feedbackS3Uri = useMemo(
        () => parsePrefixOrThrow("s3://analytics-data/exports/manual-copy.csv"),
        []
    );

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <StatefulS3UriBar {...args} evtAction={evtAction} />
            <button
                type="button"
                style={{ width: "fit-content" }}
                onClick={() => {
                    evtAction.post({
                        action: "display copy feedback",
                        s3Uri: feedbackS3Uri
                    });
                    action("displayCopyFeedback")(stringifyS3Uri(feedbackS3Uri));
                }}
            >
                Display External Copy Feedback
            </button>
        </div>
    );
}

const baseArgs: S3UriBarProps = {
    s3Uri: parseS3UriBarS3Uri({
        s3Uri: "s3://analytics-data/exports/2024/quarter-1/report.csv"
    }),
    onS3UriChange: action("s3UriChange"),
    hints: [
        makeHint({
            type: "key-segment",
            text: "quarter-2",
            s3Uri: "s3://analytics-data/exports/2024/quarter-2/"
        }),
        makeHint({
            type: "key-segment",
            text: "quarter-3",
            s3Uri: "s3://analytics-data/exports/2024/quarter-3/"
        }),
        makeHint({
            type: "object",
            text: "report.parquet",
            s3Uri: "s3://analytics-data/exports/2024/quarter-1/report.parquet"
        }),
        makeHint({
            type: "bookmark-user",
            text: "exports/2024/",
            s3Uri: "s3://analytics-data/exports/2024/"
        })
    ],
    areHintsLoading: false,
    isBookmarked: false,
    onToggleBookmark: action("toggleBookmark"),
    publicAccessAction: undefined,
    onChangePrefixPolicy: action("changePrefixPolicy"),
    shouldShowShareAction: false,
    onSharePrefix: action("sharePrefix"),
    shouldShowRequestFilesAction: false,
    onRequestFiles: action("requestFiles"),
    evtAction: Evt.create<{ action: "display copy feedback"; s3Uri: S3Uri }>()
};

export const NavigationMode: Story = {
    args: {
        ...baseArgs
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const PrefixActions: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://analytics-data/exports/2024/quarter-1/"
        }),
        publicAccessAction: "make private",
        shouldShowShareAction: true,
        shouldShowRequestFilesAction: true
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const CurrentDirectoryMenu: Story = {
    args: {
        ...PrefixActions.args,
        onS3UriChange: fn(),
        onSharePrefix: fn(),
        onMove: fn(),
        onRename: fn(),
        onDuplicate: fn(),
        onDownload: fn(),
        onDelete: fn(),
        uploadFiles: { callback: fn(), disabled: false },
        createDirectory: { callback: fn(), disabled: false }
    },
    render: args => <StatefulS3UriBar {...args} />,
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        const trigger = canvas.getByRole("button", { name: /Directory actions for/ });

        for (const name of ["Copy S3 URI", "Add to bookmarks", "Edit S3 URI"]) {
            await expect(canvas.getByRole("button", { name })).toBeVisible();
        }
        for (const name of [
            "Share",
            "Request files",
            "Make private",
            "Upload files",
            "Create new folder"
        ]) {
            await expect(canvas.queryByRole("button", { name })).not.toBeInTheDocument();
        }

        await userEvent.click(trigger);
        const menuElement = await body.findByRole("menu");
        await waitFor(() => expect(menuElement).toBeVisible());
        await expect(args.onS3UriChange).not.toHaveBeenCalled();
        await expect(trigger).toHaveAttribute("aria-expanded", "true");

        await userEvent.keyboard("{Escape}");
        await waitFor(() => expect(trigger).toHaveFocus());
        await expect(trigger).toHaveAttribute("aria-expanded", "false");
        await userEvent.keyboard("{ArrowDown}");

        const menu = within(await body.findByRole("menu"));
        await expect(menu.getByRole("menuitem", { name: "Copy S3 URI" })).toHaveFocus();
        await expect(menu.getAllByRole("menuitem").map(item => item.textContent)).toEqual(
            [
                "Copy S3 URI",
                "Add to bookmarks",
                "Make private",
                "Share",
                "Organize",
                "Upload files",
                "Request files",
                "Download",
                "Delete"
            ]
        );
        await expect(menu.getAllByRole("separator")).toHaveLength(5);
        for (const name of [
            "Make private",
            "Organize",
            "Upload files",
            "Download",
            "Delete"
        ]) {
            await expect(
                menu.getByRole("menuitem", { name }).previousElementSibling
            ).toHaveAttribute("role", "separator");
        }
        await expect(
            menu.queryByRole("menuitem", { name: "Refresh" })
        ).not.toBeInTheDocument();
        for (const name of [
            "Request files",
            "Make private",
            "Upload files",
            "Organize"
        ]) {
            await expect(menu.getByRole("menuitem", { name })).toBeEnabled();
        }
        const organize = menu.getByRole("menuitem", { name: "Organize" });
        await userEvent.hover(organize);
        const submenu = within(await body.findByRole("menu", { name: "Organize" }));
        await expect(
            submenu.getAllByRole("menuitem").map(item => item.textContent)
        ).toEqual(["Create new folder", "Move to…", "Rename", "Duplicate"]);
        await userEvent.click(organize);
        await waitFor(() =>
            expect(
                submenu.getByRole("menuitem", { name: "Create new folder" })
            ).toHaveFocus()
        );
        await userEvent.keyboard("{ArrowLeft}");
        await expect(
            body.queryByRole("menu", { name: "Organize" })
        ).not.toBeInTheDocument();
        await expect(organize).toHaveFocus();
        await userEvent.click(menu.getByRole("menuitem", { name: "Share" }));
        await expect(args.onSharePrefix).toHaveBeenCalledWith({
            s3Uri: args.s3Uri?.s3Uri
        });
        await expect(args.onS3UriChange).not.toHaveBeenCalled();
        await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
        await expect(
            canvas.queryByRole("button", { name: "Share" })
        ).not.toBeInTheDocument();

        await userEvent.click(trigger);
        const downloadMenu = within(await body.findByRole("menu"));
        await userEvent.click(downloadMenu.getByRole("menuitem", { name: "Download" }));
        await expect(args.onDownload).toHaveBeenCalledTimes(1);
        await expect(args.onDownload).toHaveBeenCalledWith(args.s3Uri?.s3Uri);
        await expect(args.onDelete).not.toHaveBeenCalled();
        await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());

        await userEvent.click(trigger);
        const deleteMenu = within(await body.findByRole("menu"));
        await userEvent.click(deleteMenu.getByRole("menuitem", { name: "Delete" }));
        await expect(args.onDelete).toHaveBeenCalledTimes(1);
        await expect(args.onDelete).toHaveBeenCalledWith(args.s3Uri?.s3Uri);
        await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());

        // Ancestor crumbs retain their existing navigation behavior.
        await userEvent.click(
            canvas.getByRole("button", { name: "Go to s3://analytics-data/exports/" })
        );
        await expect(args.onS3UriChange).toHaveBeenCalledWith({
            s3Uri: parsePrefixOrThrow("s3://analytics-data/exports/"),
            isHintSelection: false
        });
    }
};

export const BucketRootDirectoryMenu: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({ s3Uri: "s3://analytics-data/" }),
        onS3UriChange: fn(),
        createDirectory: { callback: fn(), disabled: false }
    },
    render: args => <StatefulS3UriBar {...args} />,
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        await userEvent.click(
            canvas.getByRole("button", {
                name: "Directory actions for s3://analytics-data/"
            })
        );
        const menu = within(await body.findByRole("menu"));
        await expect(args.onS3UriChange).not.toHaveBeenCalled();
        await expect(
            menu.queryByRole("menuitem", { name: "Refresh" })
        ).not.toBeInTheDocument();
        await userEvent.click(menu.getByRole("menuitem", { name: "Organize" }));
        const submenu = within(await body.findByRole("menu", { name: "Organize" }));
        await expect(
            submenu.getAllByRole("menuitem").map(item => item.textContent)
        ).toEqual(["Create new folder"]);
    }
};

export const DirectoryMenuWithDisabledActions: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({ s3Uri: "s3://analytics-data/exports/" }),
        isBookmarked: true,
        onToggleBookmark: undefined,
        uploadFiles: { callback: fn(), disabled: true },
        createDirectory: { callback: fn(), disabled: true }
    },
    render: args => <StatefulS3UriBar {...args} />,
    play: async ({ canvasElement }) => {
        await userEvent.click(
            within(canvasElement).getByRole("button", { name: /Directory actions for/ })
        );
        const menu = within(
            await within(canvasElement.ownerDocument.body).findByRole("menu")
        );
        for (const name of ["Pinned storage location", "Upload files"]) {
            await expect(menu.getByRole("menuitem", { name })).toHaveAttribute(
                "aria-disabled",
                "true"
            );
        }
        for (const name of ["Make public", "Share", "Request files"]) {
            await expect(menu.queryByRole("menuitem", { name })).not.toBeInTheDocument();
        }
        await userEvent.click(menu.getByRole("menuitem", { name: "Organize" }));
        const body = within(canvasElement.ownerDocument.body);
        const submenu = within(await body.findByRole("menu", { name: "Organize" }));
        await expect(
            submenu.getByRole("menuitem", { name: "Create new folder" })
        ).toHaveAttribute("aria-disabled", "true");
    }
};

export const DirectoryMenuWithCustomDelimiter: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://analytics-data/exports#2024#",
            delimiter: "#"
        })
    },
    render: args => <StatefulS3UriBar {...args} />,
    play: async ({ canvasElement }) => {
        const body = within(canvasElement.ownerDocument.body);
        await userEvent.click(
            within(canvasElement).getByRole("button", {
                name: "Directory actions for s3://analytics-data/exports#2024#"
            })
        );
        const menuElement = await body.findByRole("menu");
        await waitFor(() => expect(menuElement).toBeVisible());
    }
};

export const CopyActionWithInternalFeedback: Story = {
    args: {
        ...baseArgs
    },
    parameters: {
        docs: {
            description: {
                story: "The copy button writes the current S3 URI to the clipboard and manages copied feedback internally."
            }
        }
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const CopyFeedbackFromImperativeSignal: Story = {
    args: {
        ...baseArgs
    },
    parameters: {
        docs: {
            description: {
                story: "The parent can post an imperative action after it has copied a URI elsewhere. The bar only displays feedback for the provided URI; it does not write to the clipboard."
            }
        }
    },
    render: args => <ImperativeCopyFeedbackStory {...args} />
};

export const ActiveBreadcrumbState: Story = {
    args: {
        ...baseArgs
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const EditingModeWithHints: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://analytics-data/exports/2024/"
        })
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const LongPathCollapsed: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://very-long-bucket-name/one/two/three/four/five/six/seven/eight/nine/ten/report.csv"
        })
    },
    render: args => (
        <div style={{ maxWidth: 420 }}>
            <StatefulS3UriBar {...args} />
        </div>
    )
};

export const PublicPrefixIndicator: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://bucket-name/foo/bar/baz/",
            s3Uri_publicPrefix: "s3://bucket-name/foo/"
        }),
        hints: []
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const PublicPrefixIndicator2: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://bucket-name/foo/bar/baz/",
            s3Uri_publicPrefix: "s3://bucket-name/foo/bar/"
        }),
        hints: []
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const PublicPrefixIndicator3: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://bucket-name/foo/",
            s3Uri_publicPrefix: "s3://bucket-name/foo/"
        }),
        hints: []
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const BookmarkedReadonlyIndicator: Story = {
    args: {
        ...baseArgs,
        isBookmarked: true,
        onToggleBookmark: undefined
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const BookmarkedActive: Story = {
    args: {
        ...baseArgs,
        isBookmarked: true
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const RootPrefix: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://analytics-data/"
        })
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const HashDelimiter: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://mybucket/foo#bar#file.txt",
            delimiter: "#"
        }),
        hints: [
            makeHint({
                type: "key-segment",
                text: "baz",
                s3Uri: "s3://mybucket/foo#bar#baz#",
                delimiter: "#"
            }),
            makeHint({
                type: "object",
                text: "other.txt",
                s3Uri: "s3://mybucket/foo#bar#other.txt",
                delimiter: "#"
            }),
            makeHint({
                type: "bookmark-user",
                text: "foo#bar#",
                s3Uri: "s3://mybucket/foo#bar#",
                delimiter: "#"
            })
        ]
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const EditingModeWithShortcuts: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://analytics-data/exports/"
        }),
        hints: [
            makeHint({
                type: "bookmark-user",
                text: "2024/quarter-1/",
                s3Uri: "s3://analytics-data/exports/2024/quarter-1/"
            }),
            makeHint({
                type: "bookmark-user",
                text: "raw/events/",
                s3Uri: "s3://analytics-data/raw/events/"
            }),
            makeHint({
                type: "key-segment",
                text: "dashboards",
                s3Uri: "s3://analytics-data/exports/dashboards/"
            }),
            makeHint({
                type: "object",
                text: "README.md",
                s3Uri: "s3://analytics-data/exports/README.md"
            })
        ]
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const EditingModeWithManyHints: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://analytics-data/exports/"
        }),
        hints: [
            makeHint({
                type: "bookmark-user",
                text: "2024/",
                s3Uri: "s3://analytics-data/exports/2024/"
            }),
            makeHint({
                type: "bookmark-user",
                text: "2024/quarter-1/",
                s3Uri: "s3://analytics-data/exports/2024/quarter-1/"
            }),
            makeHint({
                type: "bookmark-user",
                text: "raw/events/",
                s3Uri: "s3://analytics-data/raw/events/"
            }),
            makeHint({
                type: "key-segment",
                text: "2021",
                s3Uri: "s3://analytics-data/exports/2021/"
            }),
            makeHint({
                type: "key-segment",
                text: "2022",
                s3Uri: "s3://analytics-data/exports/2022/"
            }),
            makeHint({
                type: "key-segment",
                text: "2023",
                s3Uri: "s3://analytics-data/exports/2023/"
            }),
            makeHint({
                type: "key-segment",
                text: "2024",
                s3Uri: "s3://analytics-data/exports/2024/"
            }),
            makeHint({
                type: "key-segment",
                text: "2025",
                s3Uri: "s3://analytics-data/exports/2025/"
            }),
            makeHint({
                type: "key-segment",
                text: "dashboards",
                s3Uri: "s3://analytics-data/exports/dashboards/"
            }),
            makeHint({
                type: "key-segment",
                text: "reports",
                s3Uri: "s3://analytics-data/exports/reports/"
            }),
            makeHint({
                type: "object",
                text: "README.md",
                s3Uri: "s3://analytics-data/exports/README.md"
            }),
            makeHint({
                type: "object",
                text: "manifest.json",
                s3Uri: "s3://analytics-data/exports/manifest.json"
            }),
            makeHint({
                type: "object",
                text: "report-quarterly.parquet",
                s3Uri: "s3://analytics-data/exports/report-quarterly.parquet"
            }),
            makeHint({
                type: "object",
                text: "report-yearly.parquet",
                s3Uri: "s3://analytics-data/exports/report-yearly.parquet"
            })
        ]
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const EditingModeWithVeryLongHints: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({
            s3Uri: "s3://analytics-data/exports/"
        }),
        hints: [
            makeHint({
                type: "bookmark-user",
                text: "raw/events/2025/region=eu-west-1/source=streaming-ingestion/job=very-long-job-name-with-version-v12/",
                s3Uri: "s3://analytics-data/raw/events/2025/region=eu-west-1/source=streaming-ingestion/job=very-long-job-name-with-version-v12/"
            }),
            makeHint({
                type: "bookmark-user",
                text: "dashboards/internal/department=analytics/team=core-platform/topic=quarterly-business-review/",
                s3Uri: "s3://analytics-data/dashboards/internal/department=analytics/team=core-platform/topic=quarterly-business-review/"
            }),
            makeHint({
                type: "key-segment",
                text: "department=analytics-team-with-an-extremely-descriptive-name",
                s3Uri: "s3://analytics-data/exports/department=analytics-team-with-an-extremely-descriptive-name/"
            }),
            makeHint({
                type: "key-segment",
                text: "source-system=customer-interaction-and-engagement-platform",
                s3Uri: "s3://analytics-data/exports/source-system=customer-interaction-and-engagement-platform/"
            }),
            makeHint({
                type: "object",
                text: "report-quarterly-performance-and-financial-projections-for-fiscal-year-2025.parquet",
                s3Uri: "s3://analytics-data/exports/report-quarterly-performance-and-financial-projections-for-fiscal-year-2025.parquet"
            }),
            makeHint({
                type: "object",
                text: "dashboard_configuration_snapshot_with_extended_metadata_and_annotations.json",
                s3Uri: "s3://analytics-data/exports/dashboard_configuration_snapshot_with_extended_metadata_and_annotations.json"
            }),
            makeHint({
                type: "object",
                text: "this-is-a-very-very-very-very-very-very-long-object-name.csv",
                s3Uri: "s3://analytics-data/exports/this-is-a-very-very-very-very-very-very-long-object-name.csv"
            })
        ]
    },
    render: args => <StatefulS3UriBar {...args} />
};

const mockS3Tree = {
    "analytics-data": {
        keySegments: ["exports", "dashboards", "raw", "sandbox"],
        objects: ["README.md", "latest.parquet", "manifest.json"]
    },
    "research-data": {
        keySegments: ["experiments", "snapshots", "models"],
        objects: ["index.csv", "summary.txt"]
    },
    "shared-datasets": {
        keySegments: ["open", "curated", "incoming"],
        objects: ["dataset.json", "schema.yaml"]
    }
} as const;

function ControlledS3UriBarStory() {
    const [s3Uri, setS3Uri] = useState<S3Uri | undefined>(
        parsePrefixOrThrow("s3://analytics-data/exports/")
    );
    const [bookmarkedS3Uris, setBookmarkedS3Uris] = useState<string[]>([]);

    const currentS3Uri = useMemo(
        () => (s3Uri === undefined ? undefined : stringifyS3Uri(s3Uri)),
        [s3Uri]
    );

    const hints = useMemo<S3UriBarProps["hints"]>(() => {
        if (s3Uri === undefined) {
            return [];
        }

        const bucketData = mockS3Tree[s3Uri.bucket as keyof typeof mockS3Tree];

        if (!bucketData) {
            return [];
        }

        return [
            makeHint({
                type: "bookmark-user",
                text: `${bucketData.keySegments[0]}${s3Uri.delimiter}`,
                s3Uri: `s3://${s3Uri.bucket}/${bucketData.keySegments[0]}${s3Uri.delimiter}`
            }),
            ...bucketData.keySegments.map(text =>
                makeHint({
                    type: "key-segment",
                    text,
                    s3Uri: `s3://${s3Uri.bucket}/${[
                        ...(s3Uri.isDelimiterTerminated
                            ? s3Uri.keySegments
                            : s3Uri.keySegments.slice(0, -1)),
                        text
                    ].join(s3Uri.delimiter)}${s3Uri.delimiter}`
                })
            ),
            ...bucketData.objects.map(text =>
                makeHint({
                    type: "object",
                    text,
                    s3Uri: `s3://${s3Uri.bucket}/${[
                        ...(s3Uri.isDelimiterTerminated
                            ? s3Uri.keySegments
                            : s3Uri.keySegments.slice(0, -1)),
                        text
                    ].join(s3Uri.delimiter)}`
                })
            )
        ];
    }, [s3Uri]);

    const isBookmarked =
        currentS3Uri !== undefined && bookmarkedS3Uris.includes(currentS3Uri);

    const evtAction = useConst(() =>
        Evt.create<{
            action: "display copy feedback";
            s3Uri: S3Uri;
        }>()
    );

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <S3UriBar
                s3Uri={
                    s3Uri === undefined
                        ? undefined
                        : getS3UriBarS3Uri({
                              s3Uri
                          })
                }
                hints={hints}
                areHintsLoading={false}
                isBookmarked={currentS3Uri !== undefined && isBookmarked}
                onS3UriChange={({ s3Uri, isHintSelection }) => {
                    setS3Uri(s3Uri);
                    action("s3UriChange")({
                        s3Uri: s3Uri === undefined ? "undefined" : stringifyS3Uri(s3Uri),
                        isHintSelection
                    });
                }}
                onToggleBookmark={() => {
                    if (currentS3Uri === undefined) {
                        return;
                    }

                    setBookmarkedS3Uris(current =>
                        current.includes(currentS3Uri)
                            ? current.filter(s3Uri => s3Uri !== currentS3Uri)
                            : [...current, currentS3Uri]
                    );
                    action("toggleBookmark")(currentS3Uri);
                }}
                publicAccessAction={undefined}
                onChangePrefixPolicy={action("changePrefixPolicy")}
                shouldShowShareAction={false}
                onSharePrefix={action("sharePrefix")}
                shouldShowRequestFilesAction={false}
                onRequestFiles={action("requestFiles")}
                evtAction={evtAction}
            />

            <div
                style={{
                    fontFamily:
                        "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: 12,
                    color: "#64748b",
                    border: "1px dashed #cbd5e1",
                    borderRadius: 8,
                    padding: 8
                }}
            >
                <div>Current URI: {currentS3Uri ?? "undefined"}</div>
                <div>Hints count: {hints.length}</div>
                <div>Bookmarked URIs: {bookmarkedS3Uris.length}</div>
            </div>
        </div>
    );
}

function UndefinedPrefixLockedEditingStory() {
    const [s3Uri, setS3Uri] = useState<S3Uri | undefined>(undefined);
    const [lastCommittedS3Uri, setLastCommittedS3Uri] = useState<string | undefined>(
        undefined
    );

    const evtAction = useConst(() =>
        Evt.create<{
            action: "display copy feedback";
            s3Uri: S3Uri;
        }>()
    );

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <S3UriBar
                s3Uri={
                    s3Uri === undefined
                        ? undefined
                        : getS3UriBarS3Uri({
                              s3Uri
                          })
                }
                hints={[
                    makeHint({
                        type: "bookmark-user",
                        text: "s3://mybucket/",
                        s3Uri: "s3://mybucket/"
                    }),
                    makeHint({
                        type: "bookmark-admin",
                        text: "s3://donnee-insee/diffusion/",
                        s3Uri: "s3://donnee-insee/diffusion/"
                    }),
                    makeHint({
                        type: "key-segment",
                        text: "hidden-non-bookmark-hint",
                        s3Uri: "s3://mybucket/hidden-non-bookmark-hint/"
                    })
                ]}
                areHintsLoading={false}
                isBookmarked={false}
                onS3UriChange={({ s3Uri, isHintSelection }) => {
                    const nextS3Uri =
                        s3Uri === undefined ? undefined : stringifyS3Uri(s3Uri);
                    setS3Uri(s3Uri);
                    setLastCommittedS3Uri(nextS3Uri);
                    action("s3UriChange")({
                        s3Uri: nextS3Uri,
                        isHintSelection
                    });
                }}
                onToggleBookmark={undefined}
                publicAccessAction={undefined}
                onChangePrefixPolicy={action("changePrefixPolicy")}
                shouldShowShareAction={false}
                onSharePrefix={action("sharePrefix")}
                shouldShowRequestFilesAction={false}
                onRequestFiles={action("requestFiles")}
                evtAction={evtAction}
            />

            <button
                type="button"
                style={{ width: "fit-content" }}
                onClick={() => {
                    setS3Uri(undefined);
                    setLastCommittedS3Uri(undefined);
                    action("resetToUndefinedPrefix")();
                }}
            >
                Reset to Undefined Prefix
            </button>

            <div
                style={{
                    fontFamily:
                        "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: 12,
                    color: "#64748b",
                    border: "1px dashed #cbd5e1",
                    borderRadius: 8,
                    padding: 8
                }}
            >
                <div>
                    Current prefix:{" "}
                    {s3Uri === undefined ? "undefined" : stringifyS3Uri(s3Uri)}
                </div>
                <div>Last committed URI: {lastCommittedS3Uri ?? "none"}</div>
                <div>
                    Type a valid URI, then press Enter or blur to commit and leave
                    undefined mode.
                </div>
            </div>
        </div>
    );
}

export const ControlledShell: Story = {
    args: {
        ...baseArgs
    },
    render: () => <ControlledS3UriBarStory />
};

export const UndefinedPrefixLockedEditingWithBookmarkHints: Story = {
    args: {
        ...baseArgs,
        s3Uri: undefined,
        hints: [
            makeHint({
                type: "bookmark-user",
                text: "s3://mybucket/",
                s3Uri: "s3://mybucket/"
            }),
            makeHint({
                type: "bookmark-admin",
                text: "s3://donnee-insee/diffusion/",
                s3Uri: "s3://donnee-insee/diffusion/"
            })
        ],
        onToggleBookmark: undefined
    },
    render: () => <UndefinedPrefixLockedEditingStory />
};

export const HomeInactiveSearchState: Story = {
    args: {
        ...baseArgs,
        s3Uri: undefined,
        hints: [
            makeHint({
                type: "bookmark-user",
                text: "s3://analytics-data/",
                s3Uri: "s3://analytics-data/"
            }),
            makeHint({
                type: "bookmark-admin",
                text: "s3://shared-datasets/curated/",
                s3Uri: "s3://shared-datasets/curated/"
            })
        ],
        onToggleBookmark: undefined
    },
    render: args => <StatefulS3UriBar {...args} />
};

export const HomeInactiveHovered: Story = {
    args: {
        ...baseArgs,
        s3Uri: undefined,
        hints: [
            makeHint({
                type: "bookmark-user",
                text: "s3://analytics-data/",
                s3Uri: "s3://analytics-data/"
            })
        ],
        onToggleBookmark: undefined
    },
    render: args => <StatefulS3UriBar {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const homeInactiveTrigger = canvas.getByText(/explorer|explore/i);
        await userEvent.hover(homeInactiveTrigger);
    }
};

export const HomeInactiveFocused: Story = {
    args: {
        ...baseArgs,
        s3Uri: undefined,
        hints: [
            makeHint({
                type: "bookmark-user",
                text: "s3://analytics-data/",
                s3Uri: "s3://analytics-data/"
            })
        ],
        onToggleBookmark: undefined
    },
    render: args => <StatefulS3UriBar {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const homeInactiveTrigger = canvas.getByText(/explorer|explore/i);
        await userEvent.click(homeInactiveTrigger);
    }
};

export const FileOperations: Story = {
    args: {
        ...baseArgs,
        s3Uri: parseS3UriBarS3Uri({ s3Uri: "s3://analytics-data/exports/" }),
        onDuplicate: fn(),
        onMove: fn(),
        onRename: fn(),
        onDownload: fn(),
        onDelete: fn()
    },
    render: args => <StatefulS3UriBar {...args} />,
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement).getByRole("button", {
                name: "Directory actions for s3://analytics-data/exports/"
            })
        );
        const menu = within(
            await within(canvasElement.ownerDocument.body).findByRole("menu")
        );
        await expect(
            menu.getAllByRole("menuitem").map(item => item.textContent?.trim())
        ).toEqual(["Copy S3 URI", "Add to bookmarks", "Organize", "Download", "Delete"]);
        await userEvent.hover(menu.getByRole("menuitem", { name: "Organize" }));
        const body = within(canvasElement.ownerDocument.body);
        const submenu = within(await body.findByRole("menu", { name: "Organize" }));
        await expect(
            submenu.getAllByRole("menuitem").map(item => item.textContent)
        ).toEqual(["Move to…", "Rename", "Duplicate"]);
        await userEvent.hover(submenu.getByRole("menuitem", { name: "Rename" }));
        await expect(submenu.getByRole("menuitem", { name: "Duplicate" })).toBeVisible();
        await userEvent.click(submenu.getByRole("menuitem", { name: "Duplicate" }));
        await expect(args.onDuplicate).toHaveBeenCalledWith(args.s3Uri?.s3Uri);
        await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    }
};
export const BucketRootWithoutFileOperations: Story = {
    ...FileOperations,
    args: {
        ...FileOperations.args,
        s3Uri: parseS3UriBarS3Uri({ s3Uri: "s3://analytics-data/" })
    },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement).getByRole("button", {
                name: "Directory actions for s3://analytics-data/"
            })
        );
        const menu = within(
            await within(canvasElement.ownerDocument.body).findByRole("menu")
        );
        await expect(
            menu.queryByRole("menuitem", { name: "Rename" })
        ).not.toBeInTheDocument();
        await expect(
            menu.queryByRole("menuitem", { name: "Move to…" })
        ).not.toBeInTheDocument();
        await expect(
            menu.queryByRole("menuitem", { name: "Duplicate" })
        ).not.toBeInTheDocument();
        await expect(
            menu.queryByRole("menuitem", { name: "Delete" })
        ).not.toBeInTheDocument();
        await expect(
            menu.queryByRole("menuitem", { name: "Organize" })
        ).not.toBeInTheDocument();
        await expect(menu.getAllByRole("separator")).toHaveLength(1);
        await userEvent.click(menu.getByRole("menuitem", { name: "Download" }));
        await expect(args.onDownload).toHaveBeenCalledWith(args.s3Uri?.s3Uri);
    }
};

export const OrganizeSubmenuKeyboardNavigation: Story = {
    ...CurrentDirectoryMenu,
    args: {
        ...CurrentDirectoryMenu.args,
        createDirectory: { callback: fn(), disabled: true }
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);
        const trigger = canvas.getByRole("button", { name: /Directory actions for/ });
        await userEvent.click(trigger);
        const menu = within(await body.findByRole("menu"));
        const organize = menu.getByRole("menuitem", { name: "Organize" });
        await userEvent.keyboard("o");
        await expect(organize).toHaveFocus();
        await userEvent.keyboard("{ArrowRight}");
        let submenu = within(await body.findByRole("menu", { name: "Organize" }));
        await expect(organize).toHaveAttribute("aria-expanded", "true");
        await waitFor(() =>
            expect(submenu.getByRole("menuitem", { name: "Move to…" })).toHaveFocus()
        );
        await userEvent.keyboard("{ArrowDown}");
        await expect(submenu.getByRole("menuitem", { name: "Rename" })).toHaveFocus();
        await userEvent.keyboard("{ArrowLeft}");
        await expect(organize).toHaveFocus();
        await expect(
            body.queryByRole("menu", { name: "Organize" })
        ).not.toBeInTheDocument();
        await userEvent.keyboard("{Enter}");
        submenu = within(await body.findByRole("menu", { name: "Organize" }));
        await waitFor(() =>
            expect(submenu.getByRole("menuitem", { name: "Move to…" })).toHaveFocus()
        );
        await userEvent.keyboard("{Escape}");
        await expect(organize).toHaveFocus();
        await userEvent.keyboard(" ");
        submenu = within(await body.findByRole("menu", { name: "Organize" }));
        await waitFor(() =>
            expect(submenu.getByRole("menuitem", { name: "Move to…" })).toHaveFocus()
        );
        await userEvent.keyboard("{Tab}");
        await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
        await expect(trigger).toHaveFocus();
        await expect(args.onMove).not.toHaveBeenCalled();
        await expect(args.onRename).not.toHaveBeenCalled();
        await expect(args.createDirectory?.callback).not.toHaveBeenCalled();
    }
};
