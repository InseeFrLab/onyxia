import { useState } from "react";
import type { Spacing } from "onyxia-ui";
import { tss } from "~/ui-toolkit";
import { DemoSection } from "./DemoSection";

export function SpacingDemo() {
    const [step, setStep] = useState<Spacing.Name>(5);
    const { classes, theme } = useStyles({ step });
    const gap = theme.spacing(step);

    return (
        <DemoSection
            id="spacing"
            title="Spacing"
            description="Choose a Figma spacing token from 0 to 12. The theme resolves it to a number of pixels based on the viewport width and root font size."
        >
            <div className={classes.controls}>
                <label htmlFor="spacing-step">Gap token</label>
                <input
                    id="spacing-step"
                    type="range"
                    min={0}
                    max={12}
                    value={step}
                    onChange={event =>
                        setStep(event.target.valueAsNumber as Spacing.Name)
                    }
                />
                <output htmlFor="spacing-step">
                    <code>theme.spacing({step})</code> = {gap}px
                </output>
            </div>
            <div className={classes.preview}>
                <div className={classes.item}>A</div>
                <div className={classes.item}>B</div>
            </div>
            <p>
                Try token 5 and resize the window across{" "}
                {theme.breakpointValues.lg}px or {theme.breakpointValues.xl}px.
                Watch the gap between A and B change while the token stays the
                same.
            </p>
            <pre className={classes.code}>
                <code>
                    {[
                        `gap: theme.spacing(${step}), // ${gap}px`,
                        `...theme.spacing.leftRight("padding", 5), // ${theme.spacing(
                            5,
                        )}px per side`,
                        `...theme.spacing.topBottom("padding", 3), // ${theme.spacing(
                            3,
                        )}px per side`,
                        '...theme.spacing.leftRight("margin", "auto"),',
                    ].join("\n")}
                </code>
            </pre>
            <p className={classes.note}>
                Spread the axis helpers into a tss style to set both sides at
                once. They convert tokens to CSS pixel strings and pass CSS
                values like <code>"auto"</code> through unchanged.
            </p>
        </DemoSection>
    );
}

const useStyles = tss
    .withName({ SpacingDemo })
    .withParams<{ step: Spacing.Name }>()
    .create(({ theme, step }) => ({
        controls: {
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: theme.spacing(3),
            marginBottom: theme.spacing(4),
        },
        preview: {
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: theme.spacing(step),
            maxWidth: 480,
            ...theme.spacing.leftRight("padding", 5),
            ...theme.spacing.topBottom("padding", 3),
            ...theme.spacing.leftRight("margin", "auto"),
            border: `1px dashed ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        },
        item: {
            ...theme.typography.useCases["heading/sm"].style,
            ...theme.spacing.topBottom("padding", 4),
            textAlign: "center",
            backgroundColor:
                theme.colors.useCases.surface["surface-selected-primary"],
            color: theme.colors.useCases.contents["content-focus"],
        },
        code: {
            overflowX: "auto",
            padding: theme.spacing(3),
            borderRadius: theme.spacing(1),
            backgroundColor: theme.colors.useCases.surface["surface-secondary"],
        },
        note: {
            ...theme.typography.useCases["copy/sm"].style,
            color: theme.colors.useCases.contents["content-secondary"],
            marginBottom: 0,
        },
    }));
