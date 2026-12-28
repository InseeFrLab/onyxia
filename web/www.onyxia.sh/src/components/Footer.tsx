import { Typography } from "onyxia-ui/Typography";
import {
    GITHUB_ONYXIA_REPO_URL,
    GITHUB_SITE_REPO_URL,
    DOCUMENTATION_URL
} from "#/constants";
import { useTranslation, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";

type Props = {
    className?: string;
};

export function Footer(props: Props) {
    const { className } = props;
    const { t } = useTranslation({ Footer });
    const { classes, cx } = useStyles();

    const links = [
        { label: "GitHub", href: GITHUB_ONYXIA_REPO_URL },
        { label: "Documentation", href: DOCUMENTATION_URL },
        { label: t("edit this website"), href: GITHUB_SITE_REPO_URL }
    ];

    return (
        <footer className={cx(classes.root, className)}>
            <ul className={classes.links}>
                {links.map(({ label, href }) => (
                    <li key={href}>
                        <a
                            className={classes.link}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Typography typo="copy/sm" htmlComponent="span">
                                {label}
                            </Typography>
                        </a>
                    </li>
                ))}
            </ul>
        </footer>
    );
}

const useStyles = tss.withName({ Footer }).create(({ theme }) => ({
    root: {
        color: theme.colors.useCases.contents["content-secondary"],
        borderTop: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        ...theme.spacing.topBottom("padding", 7),
        ...theme.spacing.leftRight("padding", 6)
    },
    links: {
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: theme.spacing(6),
        rowGap: theme.spacing(2)
    },
    link: {
        color: "inherit",
        "&:hover": {
            color: theme.colors.useCases.contents["content-focus"]
        }
    }
}));

const { i18n } = declareComponentKeys<"edit this website">()({ Footer });

export type I18n = typeof i18n;
