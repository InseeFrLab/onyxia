import { Markdown } from "onyxia-ui/Markdown";
import { Typography } from "onyxia-ui/Typography";
import logoExpertiseFranceUrl from "#/assets/img/Logo_ExpertiseFrance.jpg";
import logoGenesUrl from "#/assets/img/Logo_Genes.png";
import logoInseeUrl from "#/assets/img/Logo_Insee.png";
import logoMercatorUrl from "#/assets/img/Logo_Mercator.jpg";
import logoStatisticNorwayUrl from "#/assets/img/Logo_StatisticNorway.png";
import logoBercyUrl from "#/assets/img/Logo_Bercy.svg";
import logoUnUrl from "#/assets/img/Logo_UN.svg";
import { PageSection } from "#/components/PageSection";
import { useTranslation, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";

type Props = {
    id: string;
};

export function Testimonials(props: Props) {
    const { id } = props;
    const { t } = useTranslation({ Testimonials });
    const { classes, cx, css, theme } = useStyles();

    const testimonials = [
        {
            logoUrl: logoInseeUrl,
            logoHeightFactor: 1,
            organization: "Insee",
            description: t("Review slide insee description"),
            signature: t("Review slide insee signature")
        },
        {
            logoUrl: logoStatisticNorwayUrl,
            logoHeightFactor: 1,
            organization: "Statistics Norway",
            description: t("Review slide Statistic Norway description"),
            signature: t("Review slide Statistic Norway signature")
        },
        {
            logoUrl: logoMercatorUrl,
            logoHeightFactor: 1,
            organization: "Mercator Ocean International",
            description: t("Review slide Mercator description"),
            signature: t("Review slide Mercator signature")
        },
        {
            logoUrl: logoGenesUrl,
            logoHeightFactor: 1,
            organization: "GENES",
            description: t("Review slide Genes description"),
            signature: t("Review slide Genes signature")
        },
        {
            logoUrl: logoExpertiseFranceUrl,
            logoHeightFactor: 1,
            organization: "Expertise France",
            description: t("Review slide ExpertiseFrance description"),
            signature: t("Review slide ExpertiseFrance signature")
        },
        {
            logoUrl: logoUnUrl,
            logoHeightFactor: 1,
            organization: "United Nations Global Platform for Official Statistics",
            // TODO: Replace by their testimonial, for now it only introduces the platform.
            description: t("Review slide UN description"),
            signature: undefined
        },
        {
            logoUrl: logoBercyUrl,
            // A stacked logo: at the height of the others its text would be unreadable.
            logoHeightFactor: 2,
            organization: "Bercy Hub, Ministères économiques et financiers",
            // TODO: Replace by their testimonial, for now it only introduces Nubonyxia.
            description: t("Review slide Bercy description"),
            signature: undefined
        }
    ];

    return (
        <PageSection id={id} className={classes.root}>
            <Typography typo="heading/xl" htmlComponent="h2" className={classes.title}>
                {t("title")}
            </Typography>
            <ul className={classes.list}>
                {testimonials.map(
                    ({
                        logoUrl,
                        logoHeightFactor,
                        organization,
                        description,
                        signature
                    }) => (
                        <li key={organization} className={classes.item}>
                            <figure className={classes.figure}>
                                <div className={classes.logoWrapper}>
                                    <img
                                        className={cx(
                                            classes.logo,
                                            css({
                                                height: theme.sizing(8) * logoHeightFactor
                                            })
                                        )}
                                        src={logoUrl}
                                        alt={organization}
                                    />
                                </div>
                                <blockquote className={classes.quote}>
                                    <Markdown>{description}</Markdown>
                                </blockquote>
                                {signature !== undefined && (
                                    <Typography
                                        typo="label/md/semibold"
                                        htmlComponent="figcaption"
                                    >
                                        {signature}
                                    </Typography>
                                )}
                            </figure>
                        </li>
                    )
                )}
            </ul>
        </PageSection>
    );
}

const useStyles = tss.withName({ Testimonials }).create(({ theme }) => ({
    root: {
        // So that the sticky header doesn't cover the title when navigating to the section.
        scrollMarginTop: theme.spacing(12),
        color: theme.colors.useCases.contents["content-primary"]
    },
    title: {
        marginTop: 0,
        marginBottom: theme.spacing(9),
        textAlign: "center"
    },
    list: {
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gridTemplateColumns: `repeat(${(() => {
            if (theme.windowInnerWidth >= theme.breakpointValues.lg) {
                return 3;
            }
            if (theme.windowInnerWidth >= theme.breakpointValues.md) {
                return 2;
            }
            return 1;
        })()}, minmax(0, 1fr))`,
        gap: theme.spacing(6)
    },
    item: {
        padding: theme.spacing(6),
        borderRadius: theme.spacing(3),
        border: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        backgroundColor: theme.colors.useCases.surface["surface-primary"]
    },
    figure: {
        margin: 0,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(5)
    },
    logoWrapper: {
        alignSelf: "flex-start",
        padding: theme.spacing(2),
        borderRadius: theme.spacing(2),
        // The logos are designed for a white background.
        backgroundColor: "white"
    },
    logo: {
        display: "block",
        width: "auto",
        maxWidth: "100%",
        objectFit: "contain"
    },
    quote: {
        margin: 0,
        flex: 1,
        color: theme.colors.useCases.contents["content-secondary"]
    }
}));

const { i18n } = declareComponentKeys<
    | "title"
    | "Review slide insee description"
    | "Review slide insee signature"
    | "Review slide Mercator description"
    | "Review slide Mercator signature"
    | "Review slide Statistic Norway description"
    | "Review slide Statistic Norway signature"
    | "Review slide ExpertiseFrance description"
    | "Review slide ExpertiseFrance signature"
    | "Review slide Genes description"
    | "Review slide Genes signature"
    | "Review slide UN description"
    | "Review slide Bercy description"
>()({ Testimonials });

export type I18n = typeof i18n;
