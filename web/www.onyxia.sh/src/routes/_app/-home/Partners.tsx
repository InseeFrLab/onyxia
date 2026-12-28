import { ThemedImage } from "onyxia-ui/ThemedImage";
import logoExpertiseFranceDarkUrl from "#/assets/img/Logo_ExpertiseFrance_monochrome_dark.png";
import logoExpertiseFranceLightUrl from "#/assets/img/Logo_ExpertiseFrance_monochrome_light.png";
import logoGenesDarkUrl from "#/assets/img/Logo_Genes_monochrome_dark.png";
import logoGenesLightUrl from "#/assets/img/Logo_Genes_monochrome_light.png";
import logoInseeDarkUrl from "#/assets/img/Logo_Insee_monochrome_dark.png";
import logoInseeLightUrl from "#/assets/img/Logo_Insee_monochrome_light.png";
import logoMercatorDarkUrl from "#/assets/img/Logo_Mercator_monochrome_dark.png";
import logoMercatorLightUrl from "#/assets/img/Logo_Mercator_monochrome_light.png";
import logoStatisticNorwayDarkUrl from "#/assets/img/Logo_StatisticNorway_monochrome_dark.png";
import logoStatisticNorwayLightUrl from "#/assets/img/Logo_StatisticNorway_monochrome_light.png";
import logoBercyUrl from "#/assets/img/Logo_Bercy_monochrome.svg?url";
import logoUnUrl from "#/assets/img/Logo_UN_monochrome.svg?url";
import { PageSection } from "#/components/PageSection";
import { LinkButton } from "#/components/LinkButton";
import { useTranslation, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";
import { keyframes } from "tss-react";

const logos = [
    {
        alt: "Expertise France",
        url: { light: logoExpertiseFranceLightUrl, dark: logoExpertiseFranceDarkUrl },
        widthFactor: 1
    },
    {
        alt: "GENES",
        url: { light: logoGenesLightUrl, dark: logoGenesDarkUrl },
        widthFactor: 0.6
    },
    {
        alt: "Insee",
        url: { light: logoInseeLightUrl, dark: logoInseeDarkUrl },
        widthFactor: 1
    },
    {
        alt: "Mercator Ocean International",
        url: { light: logoMercatorLightUrl, dark: logoMercatorDarkUrl },
        widthFactor: 1
    },
    {
        alt: "Statistics Norway",
        url: { light: logoStatisticNorwayLightUrl, dark: logoStatisticNorwayDarkUrl },
        widthFactor: 1.7
    },
    {
        alt: "United Nations",
        // A single SVG for both modes, its color follows the theme.
        url: logoUnUrl,
        widthFactor: 1.1,
        // SVGs are loaded asynchronously: the aspect ratio (the viewBox) reserves the space.
        aspectRatio: "511.08 / 156"
    },
    {
        // The Bercy Hub runs Nubonyxia.
        alt: "Ministères économiques et financiers",
        url: logoBercyUrl,
        widthFactor: 0.75,
        aspectRatio: "128.436 / 108.667"
    }
];

type Props = {
    testimonialsSectionId: string;
};

/**
 * The organizations that run their own Onyxia instance, as a banner that scrolls endlessly.
 *
 * The list is rendered twice, side by side, and both copies slide left by their own width:
 * when the first one is fully out, the second one is exactly where the first one started.
 */
export function Partners(props: Props) {
    const { testimonialsSectionId } = props;
    const { t } = useTranslation({ Partners });
    const { classes, cx, css, theme } = useStyles();

    const logoBaseWidth = (() => {
        if (theme.windowInnerWidth >= theme.breakpointValues.lg) {
            return 160;
        }
        if (theme.windowInnerWidth >= theme.breakpointValues.sm) {
            return 120;
        }
        return 90;
    })();

    return (
        <PageSection className={classes.root}>
            <div className={classes.banner}>
                {(["original", "copy"] as const).map(group => (
                    <ul
                        key={group}
                        className={cx(
                            classes.logos,
                            group === "copy" && classes.logosCopy
                        )}
                        // The copy only exists for the loop to be seamless.
                        aria-hidden={group === "copy" ? true : undefined}
                    >
                        {logos.map(({ alt, url, widthFactor, aspectRatio }) => (
                            <li key={alt} title={alt}>
                                <ThemedImage
                                    url={url}
                                    alt={alt}
                                    className={css({
                                        display: "block",
                                        width: logoBaseWidth * widthFactor,
                                        height: "auto",
                                        aspectRatio
                                    })}
                                />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
            <LinkButton href={`#${testimonialsSectionId}`} variant="secondary">
                {t("read testimonials")}
            </LinkButton>
        </PageSection>
    );
}

const useStyles = tss
    .withName({ Partners })
    .withNestedSelectors<"logos">()
    .create(({ theme, classes }) => {
        const gap = theme.spacing(10);
        const reducedMotion = "@media (prefers-reduced-motion: reduce)";

        return {
            root: {
                ...theme.spacing.topBottom("padding", 6),
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: theme.spacing(7)
            },
            banner: {
                width: "100%",
                display: "flex",
                overflow: "hidden",
                // The logos fade in and out at the edges.
                maskImage:
                    "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
                [`&:hover .${classes.logos}`]: {
                    animationPlayState: "paused"
                },
                [reducedMotion]: {
                    maskImage: "none"
                }
            },
            logos: {
                listStyle: "none",
                margin: 0,
                padding: 0,
                // The space between the last logo and the first one of the next copy.
                paddingRight: gap,
                flexShrink: 0,
                minWidth: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
                gap,
                animation: `${keyframes({
                    to: { transform: "translateX(-100%)" }
                })} 30s linear infinite`,
                // No motion: a static, centered list that wraps.
                [reducedMotion]: {
                    animation: "none",
                    flexShrink: 1,
                    paddingRight: 0,
                    flexWrap: "wrap",
                    justifyContent: "center",
                    rowGap: theme.spacing(6)
                }
            },
            logosCopy: {
                [reducedMotion]: {
                    display: "none"
                }
            }
        };
    });

const { i18n } = declareComponentKeys<"read testimonials">()({ Partners });

export type I18n = typeof i18n;
