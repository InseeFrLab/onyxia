import { useState } from "react";
import { objectKeys } from "tsafe/objectKeys";
import { Typography } from "./Typography.js";
import { useTheme } from "../../lib/theme.js";
import { tss } from "../../lib/tss.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { createTypography } from "../../lib/typography.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { Typography },
    argTypes: {
        typo: {
            control: { type: "select" },
            options: objectKeys(
                createTypography({
                    fontFamilies: {
                        primary: "sans-serif",
                        secondary: "monospace",
                    },
                    windowInnerWidth: 1920,
                    currentRootFontSizePx: 16,
                }).useCases,
            ),
        },
    },
});

export default {
    ...meta,
    title: "components/Typography",
    parameters: {
        docs: {
            description: {
                component:
                    "Responsive Figma typography use cases. Resize the viewport to switch scale. Color is inherited; use a theme-aware class to customize it. Override htmlComponent to choose the appropriate document semantics.",
            },
        },
    },
};

export const Copy = getStory({
    typo: "copy/md",
    children: "The quick brown fox jumps over the lazy dog.",
});
export const Heading = getStory({
    typo: "heading/xl",
    children: "Page heading",
});
export const Monospace = getStory({
    typo: "copy/md-mono",
    children: "pnpm run playground",
});
export const SemanticElement = getStory({
    typo: "heading/lg",
    htmlComponent: "h1",
    componentProps: { id: "page-title" },
    children: "An h1 using heading/lg styles",
});

function TypographyGallery() {
    const theme = useTheme();
    return (
        <div style={{ display: "grid", gap: theme.spacing(4) }}>
            {objectKeys(theme.typography.useCases).map(typo => (
                <div key={typo}>
                    <code>{typo}</code>
                    <Typography typo={typo}>The quick brown fox</Typography>
                </div>
            ))}
        </div>
    );
}

export const AllUseCases = getStoryFactory({
    wrappedComponent: { TypographyGallery },
}).getStory({});

function InheritedColorExample() {
    const { classes } = useStyles();
    return (
        <div className={classes.focus}>
            <Typography typo="copy/md">
                This color comes from the parent.
            </Typography>
            <Typography typo="copy/md" className={classes.secondary}>
                This color comes from a tss class.
            </Typography>
        </div>
    );
}

export const InheritedColor = getStoryFactory({
    wrappedComponent: { InheritedColorExample },
}).getStory({});

function FixedSizeExample() {
    const [isSaving, setIsSaving] = useState(false);
    return (
        <button type="button" onClick={() => setIsSaving(value => !value)}>
            <Typography
                typo="button/md"
                fixedSize={{ content: "Saving changes…", fontWeight: 700 }}
            >
                {isSaving ? "Saving changes…" : "Save"}
            </Typography>
        </button>
    );
}

export const FixedSize = getStoryFactory({
    wrappedComponent: { FixedSizeExample },
}).getStory({});

const useStyles = tss.withName("TypographyStories").create(({ theme }) => ({
    focus: { color: theme.colors.useCases.contents["content-focus"] },
    secondary: { color: theme.colors.useCases.contents["content-secondary"] },
}));
