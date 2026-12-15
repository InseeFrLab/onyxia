import { ThemedImage } from "onyxia-ui/ThemedImage";
import lightImageUrl from "~/assets/landscape-light.svg?url";
import darkImageUrl from "~/assets/landscape-dark.svg?url";
import logoUrl from "~/assets/logo.svg?url";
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
}));
