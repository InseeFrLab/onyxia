import { useState } from "react";
import { Typography, type TypographyProps } from "onyxia-ui/Typography";
import { tss } from "~/ui-toolkit";
import { DemoSection } from "./DemoSection";

export function TypographyDemo() {
    const { classes, theme } = useStyles();
    const [typo, setTypo] = useState<TypographyProps["typo"]>("heading/xl");
    const [isSaving, setIsSaving] = useState(false);

    return (
        <DemoSection
            id="typography"
            title="Typography"
            description="Typography applies a Figma use case and adapts to viewport and root font size. It inherits color; customize it with tss and choose HTML semantics independently."
        >
            <label className={classes.selector}>
                Typography use case
                <select
                    className={classes.select}
                    value={typo}
                    onChange={event =>
                        setTypo(event.target.value as TypographyProps["typo"])
                    }
                >
                    {Object.keys(theme.typography.useCases).map(name => (
                        <option key={name}>{name}</option>
                    ))}
                </select>
            </label>
            <div className={classes.examples}>
                <Typography typo={typo} htmlComponent="p">
                    The quick brown fox jumps over the lazy dog.
                </Typography>
                <Typography typo="copy/md" className={classes.secondary}>
                    This text uses the secondary content color through a tss
                    class.
                </Typography>
                <Typography typo="copy/md-mono">
                    {`font-size: ${theme.typography.useCases[typo].style.fontSize}; line-height: ${theme.typography.useCases[typo].style.lineHeight};`}
                </Typography>
                <div>
                    <button
                        className={classes.button}
                        type="button"
                        onClick={() => setIsSaving(value => !value)}
                    >
                        <Typography
                            typo="button/md"
                            fixedSize={{
                                content: "Saving changes…",
                                fontWeight: 700,
                            }}
                        >
                            {isSaving ? "Saving changes…" : "Save"}
                        </Typography>
                    </button>
                    <Typography typo="copy/sm" className={classes.secondary}>
                        Click to change the label. fixedSize reserves room for
                        the longer text.
                    </Typography>
                </div>
            </div>
        </DemoSection>
    );
}

const useStyles = tss.withName({ TypographyDemo }).create(({ theme }) => ({
    selector: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: theme.spacing(3),
    },
    select: {
        font: "inherit",
        color: theme.colors.useCases.contents["content-primary"],
        backgroundColor: theme.colors.useCases.surface["surface-secondary"],
        border: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        padding: theme.spacing(2),
    },
    examples: {
        display: "grid",
        gap: theme.spacing(4),
        marginTop: theme.spacing(4),
        overflowWrap: "anywhere",
    },
    secondary: { color: theme.colors.useCases.contents["content-secondary"] },
    button: {
        padding: theme.spacing(2),
        marginBottom: theme.spacing(2),
        cursor: "pointer",
        color: theme.colors.useCases.contents["content-focus"],
        backgroundColor: theme.colors.useCases.surface["surface-secondary"],
        border: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        borderRadius: theme.spacing(1),
    },
}));
