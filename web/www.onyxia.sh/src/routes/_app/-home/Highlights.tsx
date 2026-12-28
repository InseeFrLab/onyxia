import { Markdown } from "onyxia-ui/Markdown";
import { Typography } from "onyxia-ui/Typography";
import { PageSection } from "#/components/PageSection";
import { useTranslation, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";

/** The list of selling points at the bottom of the page. */
export function Highlights() {
    const { t } = useTranslation({ Highlights });
    const { classes } = useStyles();

    const highlights = ([1, 2, 3, 4, 5, 6] as const).map(n => ({
        title: t(`bp title ${n}`),
        description: t(`bp description ${n}`)
    }));

    return (
        <PageSection>
            <ul className={classes.list}>
                {highlights.map(({ title, description }, index) => (
                    <li key={index} className={classes.item}>
                        <span className={classes.bullet} aria-hidden />
                        <div className={classes.text}>
                            <Typography typo="heading/sm" htmlComponent="h3">
                                <Markdown inline>{title}</Markdown>
                            </Typography>
                            <Markdown className={classes.description}>
                                {description}
                            </Markdown>
                        </div>
                    </li>
                ))}
            </ul>
        </PageSection>
    );
}

const useStyles = tss.withName({ Highlights }).create(({ theme }) => ({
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
        columnGap: theme.spacing(8),
        rowGap: theme.spacing(9),
        color: theme.colors.useCases.contents["content-primary"]
    },
    item: {
        display: "flex",
        alignItems: "flex-start",
        gap: theme.spacing(4)
    },
    // A block, as in the logo.
    bullet: {
        flexShrink: 0,
        width: theme.sizing(4),
        height: theme.sizing(4),
        marginTop: theme.spacing(1),
        backgroundColor: theme.colors.palette.accent.primary["primary-500"]
    },
    text: {
        minWidth: 0,
        "& h3": {
            marginTop: 0,
            marginBottom: theme.spacing(3)
        }
    },
    description: {
        color: theme.colors.useCases.contents["content-secondary"]
    }
}));

const { i18n } = declareComponentKeys<
    | "bp title 1"
    | "bp description 1"
    | "bp title 2"
    | "bp description 2"
    | "bp title 3"
    | "bp description 3"
    | "bp title 4"
    | "bp description 4"
    | "bp title 5"
    | "bp description 5"
    | "bp title 6"
    | "bp description 6"
>()({ Highlights });

export type I18n = typeof i18n;
