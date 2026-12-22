import { memo } from "react";
import { tss } from "tss";
import { RoundLogo } from "ui/shared/RoundLogo";
import { Button } from "onyxia-ui/legacy-Button";
import { Text } from "onyxia-ui/legacy-Text";
import { useTranslation } from "ui/i18n";
import { declareComponentKeys } from "i18nifty";
import { symToStr } from "tsafe/symToStr";
import {
    renderStringWithHighlights,
    type StringWithHighlights
} from "ui/tools/renderStringWithHighlights";

export type Props = {
    className?: string;
    chartNameWithHighlights: StringWithHighlights;
    chartDescriptionWithHighlights: StringWithHighlights;
    projectHomepageUrl: string | undefined;
    iconUrl: string | undefined;
    onRequestLaunch: () => void;
};

export const CatalogChartCard = memo((props: Props) => {
    const {
        className,
        chartNameWithHighlights,
        chartDescriptionWithHighlights,
        projectHomepageUrl,
        iconUrl,
        onRequestLaunch
    } = props;

    const { classes, cx } = useStyles();

    const { t } = useTranslation({ CatalogChartCard });

    return (
        <div className={cx(classes.root, className)}>
            <div className={classes.aboveDivider}>
                {iconUrl !== undefined && <RoundLogo url={iconUrl} size="large" />}
                <Text
                    className={classes.title}
                    typo="object heading"
                    componentProps={{ lang: "und" }}
                >
                    {renderStringWithHighlights({
                        stringWithHighlights: chartNameWithHighlights,
                        doCapitalize: true,
                        highlightedCharClassName: classes.highlightedChar
                    })}
                </Text>
            </div>
            <div className={classes.belowDivider}>
                <div className={classes.body}>
                    <Text
                        typo="body 1"
                        className={classes.bodyTypo}
                        componentProps={{ lang: "und" }}
                    >
                        {renderStringWithHighlights({
                            stringWithHighlights: chartDescriptionWithHighlights,
                            doCapitalize: true,
                            highlightedCharClassName: classes.highlightedChar
                        })}
                    </Text>
                </div>
                <div className={classes.buttonsWrapper}>
                    {projectHomepageUrl !== undefined && (
                        <Button
                            className={classes.learnMoreButton}
                            href={projectHomepageUrl}
                            variant="ternary"
                        >
                            {t("learn more")}
                        </Button>
                    )}
                    <Button variant="secondary" onClick={onRequestLaunch}>
                        {t("launch")}
                    </Button>
                </div>
            </div>
        </div>
    );
});

CatalogChartCard.displayName = symToStr({ CatalogChartCard });

const { i18n } = declareComponentKeys<"learn more" | "launch">()({
    CatalogChartCard
});
export type I18n = typeof i18n;

const useStyles = tss
    .withName({ CatalogChartCard })
    .withNestedSelectors<"learnMoreButton">()
    .create(({ theme, classes }) => ({
        root: {
            borderRadius: 16,
            boxShadow: theme.shadows[1],
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            "&:hover": {
                boxShadow: theme.shadows[6],
                // outline: `2px solid ${theme.legacy.colors.useCases.typography.textPrimary}`, Marc changes color system need to update onyxia-ui
                [`& .${classes.learnMoreButton}`]: {
                    visibility: "visible"
                }
            },
            display: "flex",
            flexDirection: "column"
        },
        aboveDivider: {
            padding: theme.legacy.spacing({ topBottom: 3, rightLeft: 4 }),
            borderBottom: `1px solid ${theme.legacy.colors.useCases.typography.textTertiary}`,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(4)
        },
        title: {},
        belowDivider: {
            paddingTop: theme.legacy.spacing(3),
            paddingRight: theme.legacy.spacing(4),
            paddingBottom: theme.legacy.spacing(5),
            paddingLeft: theme.legacy.spacing(4),
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden"
        },
        body: {
            margin: 0,
            flex: 1
            //TODO: Commented out for mozilla (longer one always have scroll in a grid)
            //"overflow": "auto"
        },
        bodyTypo: {
            color: theme.legacy.colors.useCases.typography.textSecondary
        },
        buttonsWrapper: {
            display: "flex",
            justifyContent: "flex-end",
            marginTop: theme.legacy.spacing(4)
        },
        learnMoreButton: {
            marginRight: theme.legacy.spacing(2),
            visibility: "hidden"
        },
        highlightedChar: {
            color: theme.legacy.colors.useCases.typography.textFocus
        }
    }));
