import { ThemedSvg } from "onyxia-ui/ThemedSvg";
import svgUrl from "~/assets/theme-tokens.svg?url";
import { tss } from "~/ui-toolkit";
import { DemoSection } from "./DemoSection";

export function ThemedSvgDemo() {
    const { classes } = useStyles();

    return (
        <DemoSection
            id="themed-svg"
            title="ThemedSvg"
            description="The SVG's fill and stroke classes reference theme tokens directly. Switch dark mode to see the same asset recolored without changing its URL."
        >
            <ThemedSvg svgUrl={svgUrl} className={classes.preview} />
            <p className={classes.token}>
                <code>
                    fill:theme.colors.useCases.contents['content-focus']
                </code>
            </p>
        </DemoSection>
    );
}

const useStyles = tss.withName({ ThemedSvgDemo }).create(({ theme }) => ({
    preview: {
        display: "block",
        width: 360,
        maxWidth: "100%",
        height: "auto",
    },
    token: {
        overflowWrap: "anywhere",
        color: theme.colors.useCases.contents["content-secondary"],
        marginBottom: 0,
    },
}));
