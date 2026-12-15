import { breakpointsValues } from "onyxia-ui";
import { tss } from "~/ui-toolkit";
import { DemoSection } from "./DemoSection";

export function ResponsiveDesignDemo() {
    const { classes, theme } = useStyles();

    return (
        <DemoSection
            id="responsive-design"
            title="Responsive design"
            description="Resize the window: the theme updates and the styling closure chooses a new column count, without media queries."
        >
            <p>Viewport: {theme.windowInnerWidth}px</p>
            <div className={classes.grid}>
                {Array.from({ length: 6 }, (_, index) => (
                    <div className={classes.card} key={index}>
                        Card {index + 1}
                    </div>
                ))}
            </div>
            <p className={classes.breakpoints}>
                sm: {breakpointsValues.sm}px · md: {breakpointsValues.md}px ·
                lg: {breakpointsValues.lg}px · xl: {breakpointsValues.xl}px
            </p>
        </DemoSection>
    );
}

const useStyles = tss
    .withName({ ResponsiveDesignDemo })
    .create(({ theme }) => ({
        grid: {
            display: "grid",
            // OnyxiaUi updates the theme on resize, so this closure runs with the current width.
            gridTemplateColumns: `repeat(${(() => {
                if (theme.windowInnerWidth >= breakpointsValues.xl) return 6;
                if (theme.windowInnerWidth >= breakpointsValues.lg) return 4;
                if (theme.windowInnerWidth >= breakpointsValues.md) return 3;
                if (theme.windowInnerWidth >= breakpointsValues.sm) return 2;
                return 1;
            })()}, minmax(0, 1fr))`,
            gap: theme.spacing(3),
        },
        card: {
            padding: theme.spacing(3),
            borderRadius: theme.spacing(1),
            backgroundColor:
                theme.colors.useCases.surface["surface-selected-primary"],
            color: theme.colors.useCases.contents["content-focus"],
            textAlign: "center",
        },
        breakpoints: {
            ...theme.typography.variants.caption.style,
            color: theme.colors.useCases.contents["content-secondary"],
            marginBottom: 0,
        },
    }));
