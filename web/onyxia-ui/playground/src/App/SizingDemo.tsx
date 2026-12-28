import { useState } from "react";
import type { Sizing } from "onyxia-ui";
import { tss } from "~/ui-toolkit";
import { DemoSection } from "./DemoSection";

const sizes: Sizing.Name[] = [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    "full",
];

export function SizingDemo() {
    const [size, setSize] = useState<Sizing.Name>(5);
    const { classes, theme } = useStyles({ size });
    const side = theme.sizing(size);

    return (
        <DemoSection
            id="sizing"
            title="Sizing and spacing"
            description="Sizing sets the solid square’s dimensions. Spacing sets the padding around it. Try token 5 for both and resize the window to compare the two scales."
        >
            <div className={classes.controls}>
                <label htmlFor="sizing-token">Size token</label>
                <select
                    id="sizing-token"
                    className={classes.select}
                    value={size}
                    onChange={event =>
                        setSize(sizes[event.currentTarget.selectedIndex])
                    }
                >
                    {sizes.map(name => (
                        <option key={name} value={name}>
                            size/{name}
                        </option>
                    ))}
                </select>
                <output htmlFor="sizing-token">
                    {side} × {side}px
                </output>
            </div>
            <div className={classes.example}>
                <div className={classes.frame}>
                    <div className={classes.square} />
                </div>
                <pre className={classes.code}>
                    <code>
                        {[
                            "square: {",
                            `    width: theme.sizing(${JSON.stringify(
                                size,
                            )}), // ${side}px`,
                            `    height: theme.sizing(${JSON.stringify(
                                size,
                            )}), // ${side}px`,
                            "},",
                            `frame: { padding: theme.spacing(5) }, // ${theme.spacing(
                                5,
                            )}px`,
                        ].join("\n")}
                    </code>
                </pre>
            </div>
            <p className={classes.note}>
                <code>theme.sizing("full")</code> returns the largest size in
                the current scale. Use <code>width: "100%"</code> to fill a
                container.
            </p>
        </DemoSection>
    );
}

const useStyles = tss
    .withName({ SizingDemo })
    .withParams<{ size: Sizing.Name }>()
    .create(({ theme, size }) => ({
        controls: {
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
        example: {
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: theme.spacing(5),
            marginTop: theme.spacing(4),
        },
        frame: {
            padding: theme.spacing(5),
            backgroundColor:
                theme.colors.useCases.surface["surface-selected-primary"],
            outline: `1px dashed ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        },
        square: {
            width: theme.sizing(size),
            height: theme.sizing(size),
            backgroundColor: theme.colors.useCases.contents["content-focus"],
        },
        code: {
            margin: 0,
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
