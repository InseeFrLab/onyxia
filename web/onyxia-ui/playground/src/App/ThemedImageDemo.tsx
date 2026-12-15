import { ThemedImage } from "onyxia-ui/ThemedImage";
import lightImageUrl from "~/assets/landscape-light.svg?url";
import darkImageUrl from "~/assets/landscape-dark.svg?url";
import logoUrl from "~/assets/logo.svg?url";
import tokensSvgUrl from "~/assets/theme-tokens.svg?url";
import { tss } from "~/ui-toolkit";
import { DemoSection } from "./DemoSection";

export function ThemedImageDemo() {
    const { classes } = useStyles();

    return (
        <DemoSection
            id="themed-image"
            title="ThemedImage"
            description="Pass a light/dark URL pair to switch assets with the theme, or a single URL for both modes. SVG assets also inherit themed color rules."
        >
            <div className={classes.examples}>
                <figure className={classes.figure}>
                    <ThemedImage
                        url={{ light: lightImageUrl, dark: darkImageUrl }}
                        alt="A landscape that changes between day and night"
                        className={classes.landscape}
                    />
                    <figcaption>Separate light and dark assets</figcaption>
                </figure>
                <figure className={classes.figure}>
                    <ThemedImage
                        url={logoUrl}
                        alt="Onyxia"
                        className={classes.logo}
                    />
                    <figcaption>One SVG, recolored by the theme</figcaption>
                </figure>
            </div>
            <h3 className={classes.heading}>Theme-aware SVG classes</h3>
            <p>
                Add classes to an SVG's root or individual shapes to resolve
                colors from the theme. Switch dark mode to see this asset
                recolored without changing its URL.
            </p>
            <ThemedImage
                url={tokensSvgUrl}
                alt="SVG fill and stroke theme tokens"
                className={classes.tokensPreview}
            />
            <pre className={classes.code}>
                <code>
                    {[
                        '<circle fill="#FE5634"',
                        "  class=\"fill:theme.colors.useCases.contents['content-focus']\" />",
                        "",
                        '<path stroke="#FE3711"',
                        "  class=\"stroke:theme.colors.palette.accent.primary['primary-500']\" />",
                    ].join("\n")}
                </code>
            </pre>
            <p>
                Use{" "}
                <code>
                    fill:theme.colors.&lt;useCases|palette&gt;.&lt;path&gt;
                </code>{" "}
                or{" "}
                <code>
                    stroke:theme.colors.&lt;useCases|palette&gt;.&lt;path&gt;
                </code>
                . Dot notation and quoted brackets can be mixed at any depth;
                class names must not contain whitespace. Missing paths preserve
                the SVG's fallback colors. Legacy <code>onyxia-fill-*</code> and{" "}
                <code>onyxia-stroke-*</code> classes still work, with modern
                classes taking precedence for the same property.
            </p>
        </DemoSection>
    );
}

const useStyles = tss.withName({ ThemedImageDemo }).create(({ theme }) => ({
    examples: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: theme.spacing(5),
    },
    figure: {
        margin: 0,
        display: "grid",
        justifyItems: "center",
        gap: theme.spacing(3),
        maxWidth: "100%",
        color: theme.colors.useCases.contents["content-secondary"],
    },
    landscape: {
        width: 280,
        maxWidth: "100%",
        height: "auto",
        borderRadius: theme.spacing(2),
    },
    logo: {
        width: 160,
        maxWidth: "100%",
        height: "auto",
    },
    heading: {
        ...theme.typography.variants["object heading"].style,
        marginTop: theme.spacing(5),
    },
    tokensPreview: {
        display: "block",
        width: 360,
        maxWidth: "100%",
        height: "auto",
    },
    code: {
        overflowX: "auto",
        padding: theme.spacing(3),
        borderRadius: theme.spacing(1),
        backgroundColor: theme.colors.useCases.surface["surface-secondary"],
    },
}));
