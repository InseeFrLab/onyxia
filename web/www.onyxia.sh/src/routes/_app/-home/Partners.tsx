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
import { PageSection } from "#/components/PageSection";
import { LinkButton } from "#/components/LinkButton";
import { useTranslation, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";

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
    }
];

type Props = {
    testimonialsSectionId: string;
};

/** The organizations that run their own Onyxia instance. */
export function Partners(props: Props) {
    const { testimonialsSectionId } = props;
    const { t } = useTranslation({ Partners });
    const { classes, css, theme } = useStyles();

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
            <ul className={classes.logos}>
                {logos.map(({ alt, url, widthFactor }) => (
                    <li key={alt}>
                        <ThemedImage
                            url={url}
                            alt={alt}
                            className={css({
                                display: "block",
                                width: logoBaseWidth * widthFactor,
                                height: "auto"
                            })}
                        />
                    </li>
                ))}
            </ul>
            <LinkButton href={`#${testimonialsSectionId}`} variant="secondary">
                {t("read testimonials")}
            </LinkButton>
        </PageSection>
    );
}

const useStyles = tss.withName({ Partners }).create(({ theme }) => ({
    root: {
        ...theme.spacing.topBottom("padding", 6),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: theme.spacing(7)
    },
    logos: {
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        columnGap: theme.spacing(10),
        rowGap: theme.spacing(6)
    }
}));

const { i18n } = declareComponentKeys<"read testimonials">()({ Partners });

export type I18n = typeof i18n;
