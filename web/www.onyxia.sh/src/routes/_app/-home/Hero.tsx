import { ThemedImage } from "onyxia-ui/ThemedImage";
import { Typography } from "onyxia-ui/Typography";
import dragoonSvgUrl from "#/assets/dragoon.svg?url";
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
            <ThemedImage url={dragoonSvgUrl} alt="" className={classes.illustration} />
        </PageSection>
    );
}

const useStyles = tss.withName({ Hero }).create(({ theme }) => {
    const isStacked = theme.windowInnerWidth < theme.breakpointValues.md;

    return {
        root: {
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
            color: theme.colors.useCases.contents["content-focus"]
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
            flex: isStacked ? undefined : 1,
            minWidth: 0,
            width: isStacked ? "min(100%, 420px)" : undefined,
            maxWidth: 560,
            height: "auto"
        }
    };
});

const { i18n } = declareComponentKeys<"tagline" | "subtitle">()({ Hero });

export type I18n = typeof i18n;
