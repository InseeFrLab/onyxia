import { Typography } from "onyxia-ui/Typography";
import { PageSection } from "#/components/PageSection";
import { ONYXIA_IN_ACTION_VIDEO_URL } from "#/constants";
import { useTranslation, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";

export function InAction() {
    const { t } = useTranslation({ InAction });
    const { classes } = useStyles();

    const title = t("Onyxia in action");

    return (
        <PageSection className={classes.root}>
            <Typography typo="heading/xl" htmlComponent="h2" className={classes.title}>
                {title}
            </Typography>
            <iframe
                className={classes.video}
                src={ONYXIA_IN_ACTION_VIDEO_URL}
                title={title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />
        </PageSection>
    );
}

const useStyles = tss.withName({ InAction }).create(({ theme }) => ({
    root: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: theme.spacing(8),
        color: theme.colors.useCases.contents["content-primary"]
    },
    title: {
        margin: 0,
        textAlign: "center"
    },
    video: {
        width: "100%",
        maxWidth: 960,
        aspectRatio: "16 / 9",
        border: "none",
        borderRadius: theme.spacing(3)
    }
}));

const { i18n } = declareComponentKeys<"Onyxia in action">()({ InAction });

export type I18n = typeof i18n;
