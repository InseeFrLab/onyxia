import type { ReactNode } from "react";
import { Markdown } from "onyxia-ui/Markdown";
import { ThemedImage } from "onyxia-ui/ThemedImage";
import { Typography } from "onyxia-ui/Typography";
import onyxiaUxDarkEnUrl from "#/assets/img/OnyxiaUXDarkEN.png";
import onyxiaUxDarkFrUrl from "#/assets/img/OnyxiaUXDarkFR.png";
import onyxiaUxLightEnUrl from "#/assets/img/OnyxiaUXLightEN.png";
import onyxiaUxLightFrUrl from "#/assets/img/OnyxiaUXLightFR.png";
import catalogMp4Url from "#/assets/video/catalog.mp4";
import catalogWebmUrl from "#/assets/video/catalog.webm";
import launcherMp4Url from "#/assets/video/launcher.mp4";
import launcherWebmUrl from "#/assets/video/launcher.webm";
import keycloakifyDemoMp4Url from "#/assets/video/Keycloakify_demo.mp4";
import keycloakifyDemoWebmUrl from "#/assets/video/Keycloakify_demo.webm";
import { PageSection } from "#/components/PageSection";
import { LinkButton } from "#/components/LinkButton";
import { DOCUMENTATION_URL } from "#/constants";
import { useTranslation, useLang, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";

/** "What is Onyxia?" followed by the main features, each with its illustration. */
export function Features() {
    const { t } = useTranslation({ Features });
    const { lang } = useLang();
    const { classes } = useStyles();

    return (
        <>
            <Feature
                title={t("what is onyxia title")}
                body={t("what is onyxia body")}
                action={{ label: t("install now"), href: DOCUMENTATION_URL }}
                illustrationPosition="right"
                illustration={
                    <ThemedImage
                        className={classes.illustration}
                        alt=""
                        url={(() => {
                            switch (lang) {
                                case "en":
                                    return {
                                        light: onyxiaUxLightEnUrl,
                                        dark: onyxiaUxDarkEnUrl
                                    };
                                case "fr":
                                    return {
                                        light: onyxiaUxLightFrUrl,
                                        dark: onyxiaUxDarkFrUrl
                                    };
                            }
                        })()}
                    />
                }
            />
            <Feature
                title={t("article 1 title")}
                body={t("article 1 body")}
                illustrationPosition="left"
                illustration={
                    <FeatureVideo mp4Url={catalogMp4Url} webmUrl={catalogWebmUrl} />
                }
            />
            <Feature
                title={t("article 2 title")}
                body={t("article 2 body")}
                illustrationPosition="right"
                illustration={
                    <FeatureVideo mp4Url={launcherMp4Url} webmUrl={launcherWebmUrl} />
                }
            />
            <Feature
                title={t("article 3 title")}
                body={t("article 3 body")}
                illustrationPosition="left"
                illustration={
                    <FeatureVideo
                        mp4Url={keycloakifyDemoMp4Url}
                        webmUrl={keycloakifyDemoWebmUrl}
                    />
                }
            />
        </>
    );
}

function Feature(props: {
    title: string;
    body: string;
    action?: { label: string; href: string };
    illustration: ReactNode;
    illustrationPosition: "left" | "right";
}) {
    const { title, body, action, illustration, illustrationPosition } = props;
    const { classes } = useStyles_Feature({ illustrationPosition });

    return (
        <PageSection className={classes.root}>
            <div className={classes.text}>
                <Typography
                    typo="heading/lg"
                    htmlComponent="h2"
                    className={classes.title}
                >
                    {title}
                </Typography>
                <Markdown className={classes.body}>{body}</Markdown>
                {action !== undefined && (
                    <LinkButton href={action.href} className={classes.action}>
                        {action.label}
                    </LinkButton>
                )}
            </div>
            <div className={classes.illustrationWrapper}>{illustration}</div>
        </PageSection>
    );
}

function FeatureVideo(props: { mp4Url: string; webmUrl: string }) {
    const { mp4Url, webmUrl } = props;
    const { classes } = useStyles();

    return (
        <video className={classes.illustration} autoPlay muted loop playsInline>
            <source src={mp4Url} type='video/mp4; codecs="hvc1"' />
            <source src={webmUrl} type="video/webm" />
        </video>
    );
}

const useStyles = tss.withName({ Features }).create(({ theme }) => ({
    illustration: {
        display: "block",
        width: "100%",
        height: "auto",
        borderRadius: theme.spacing(3)
    }
}));

const useStyles_Feature = tss
    .withName({ Feature })
    .withParams<{ illustrationPosition: "left" | "right" }>()
    .create(({ theme, illustrationPosition }) => {
        const isStacked = theme.windowInnerWidth < theme.breakpointValues.md;

        return {
            root: {
                display: "flex",
                flexDirection: (() => {
                    if (isStacked) {
                        return "column";
                    }
                    return illustrationPosition === "left" ? "row-reverse" : "row";
                })(),
                alignItems: "center",
                gap: theme.spacing(10),
                color: theme.colors.useCases.contents["content-primary"]
            },
            text: {
                flex: 1,
                minWidth: 0
            },
            title: {
                marginTop: 0,
                marginBottom: theme.spacing(5)
            },
            body: {
                color: theme.colors.useCases.contents["content-secondary"]
            },
            action: {
                marginTop: theme.spacing(6)
            },
            illustrationWrapper: {
                flex: 1,
                minWidth: 0,
                width: isStacked ? "100%" : undefined
            }
        };
    });

const { i18n } = declareComponentKeys<
    | "what is onyxia title"
    | "what is onyxia body"
    | "install now"
    | "article 1 title"
    | "article 1 body"
    | "article 2 title"
    | "article 2 body"
    | "article 3 title"
    | "article 3 body"
>()({ Features });

export type I18n = typeof i18n;
