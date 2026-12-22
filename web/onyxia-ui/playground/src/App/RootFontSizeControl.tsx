import { useEffect, useState } from "react";
import { tss } from "~/ui-toolkit";

export function RootFontSizeControl() {
    const { classes, theme } = useStyles();
    const [overridePx, setOverridePx] = useState<number>();
    const sizePx = overridePx ?? theme.typography.currentRootFontSizePx;

    useEffect(() => {
        if (overridePx === undefined) {
            return;
        }

        // OnyxiaUi observes the root style and updates the theme for every demo.
        const { style } = document.documentElement;
        const previous = style.fontSize;
        style.fontSize = `${overridePx}px`;

        return () => {
            style.fontSize = previous;
        };
    }, [overridePx]);

    return (
        <div className={classes.controls}>
            <label htmlFor="root-font-size">Root font size</label>
            <input
                id="root-font-size"
                type="range"
                min={12}
                max={32}
                value={sizePx}
                aria-valuetext={`${sizePx} pixels`}
                onChange={event => setOverridePx(event.target.valueAsNumber)}
                className={classes.slider}
            />
            <output htmlFor="root-font-size">{sizePx}px</output>
            <button
                type="button"
                className={classes.reset}
                disabled={overridePx === undefined}
                onClick={() => setOverridePx(undefined)}
            >
                Reset
            </button>
        </div>
    );
}

const useStyles = tss.withName({ RootFontSizeControl }).create(({ theme }) => ({
    // Keep the controls stable while the examples around them scale.
    controls: {
        position: "sticky",
        top: 8,
        zIndex: 1,
        display: "grid",
        gridTemplateColumns: (() => {
            if (theme.windowInnerWidth < theme.breakpointValues.sm) {
                return "1fr auto auto";
            }
            return "auto minmax(0, 320px) auto auto";
        })(),
        justifyContent: "start",
        alignItems: "center",
        gap: "4px 12px",
        padding: 12,
        fontFamily: theme.typography.fontFamilies.primary,
        fontSize: 16,
        fontVariantNumeric: "tabular-nums",
        lineHeight: 1.25,
        backgroundColor: theme.colors.useCases.surface["surface-primary"],
        border: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        borderRadius: 8,
    },
    slider: {
        ...(theme.windowInnerWidth < theme.breakpointValues.sm && {
            gridRow: 2,
            gridColumn: "1 / -1",
        }),
        minWidth: 0,
        width: "100%",
        margin: 0,
        accentColor: theme.colors.useCases.contents["content-focus"],
    },
    reset: {
        font: "inherit",
        color: theme.colors.useCases.contents["content-focus"],
        background: "none",
        border: 0,
        cursor: "pointer",
        "&:disabled": {
            color: theme.colors.useCases.contents["content-disabled"],
            cursor: "default",
        },
    },
}));
