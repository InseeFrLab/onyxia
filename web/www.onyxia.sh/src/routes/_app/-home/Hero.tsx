import { ThemedImage } from "onyxia-ui/ThemedImage";
import { Typography } from "onyxia-ui/Typography";
import dragonSvgUrl from "#/assets/dragon.svg?url";
import { PageSection } from "#/components/PageSection";
import { LinkButton } from "#/components/LinkButton";
import { DOCUMENTATION_URL, GITHUB_ONYXIA_REPO_URL, SITE_TITLE } from "#/constants";
import { useTranslation, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";

export function Hero() {
    const { t } = useTranslation({ Hero });
    const { t: tFeatures } = useTranslation("Features");
    const { classes } = useStyles();

    return (
        <PageSection className={classes.root}>
            <div className={classes.text}>
                <h1 className={classes.heading}>
                    <Typography typo="display/lg" htmlComponent="span">
                        {SITE_TITLE}
                    </Typography>
                    <Typography
                        typo="display/sm"
                        htmlComponent="span"
                        className={classes.tagline}
                    >
                        {t("tagline")}
                    </Typography>
                </h1>
                <Typography typo="copy/lg" className={classes.subtitle}>
                    {t("subtitle")}
                </Typography>
                <div className={classes.actions}>
                    <LinkButton href={DOCUMENTATION_URL}>
                        {tFeatures("install now")}
                    </LinkButton>
                    <LinkButton href={GITHUB_ONYXIA_REPO_URL} variant="secondary">
                        GitHub
                    </LinkButton>
                </div>
            </div>
            <ThemedImage url={dragonSvgUrl} alt="" className={classes.illustration} />
        </PageSection>
    );
}

const useStyles = tss.withName({ Hero }).create(({ theme }) => {
    const isStacked = theme.windowInnerWidth < theme.breakpointValues.md;

    // Room to breathe above and below, more than between the other sections.
    const verticalPadding = isStacked
        ? theme.spacing(12) + theme.spacing(8)
        : 2 * theme.spacing(12) + theme.spacing(10);

    return {
        root: {
            paddingTop: verticalPadding,
            paddingBottom: verticalPadding,
            display: "flex",
            flexDirection: isStacked ? "column" : "row",
            alignItems: "center",
            gap: theme.spacing(10),
            color: theme.colors.useCases.contents["content-primary"]
        },
        text: {
            flex: 1,
            minWidth: 0
        },
        heading: {
            margin: 0,
            display: "grid",
            gap: theme.spacing(4)
        },
        tagline: {
            color: theme.colors.useCases.contents["content-focus"],
            // Avoids a last line with a single word.
            textWrap: "balance"
        },
        subtitle: {
            marginTop: theme.spacing(6),
            marginBottom: 0,
            color: theme.colors.useCases.contents["content-secondary"]
        },
        actions: {
            marginTop: theme.spacing(8),
            display: "flex",
            flexWrap: "wrap",
            gap: theme.spacing(4)
        },
        illustration: {
            flexShrink: 0,
            width: isStacked ? "min(100%, 280px)" : 380,
            // The illustration is loaded asynchronously: its aspect ratio (the viewBox
            // of dragon.svg) reserves its space so the page doesn't shift when it arrives.
            height: "auto",
            aspectRatio: "688 / 760"
        }
    };
});

const { i18n } = declareComponentKeys<"tagline" | "subtitle">()({ Hero });

export type I18n = typeof i18n;
