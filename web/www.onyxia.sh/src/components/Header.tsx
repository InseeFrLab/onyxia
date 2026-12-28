import { Link } from "@tanstack/react-router";
import { ThemedImage } from "onyxia-ui/ThemedImage";
import { Typography } from "onyxia-ui/Typography";
import logoSvgUrl from "#/assets/logo.svg?url";
import {
    GITHUB_ONYXIA_REPO_URL,
    DOCUMENTATION_URL,
    CONTACT_URL,
    SSPCLOUD_INSTANCE_URL
} from "#/constants";
import { useTranslation, declareComponentKeys } from "#/i18n";
import { tss } from "#/ui-toolkit";
import { DarkModeToggle } from "./DarkModeToggle";
import { LanguageSelect } from "./LanguageSelect";

type Props = {
    className?: string;
};

export function Header(props: Props) {
    const { className } = props;
    const { t } = useTranslation({ Header });
    const { classes, cx } = useStyles();

    const links = [
        { label: "GitHub", href: GITHUB_ONYXIA_REPO_URL },
        { label: t("documentation"), href: DOCUMENTATION_URL },
        { label: t("contact"), href: CONTACT_URL },
        { label: t("our instance"), href: SSPCLOUD_INSTANCE_URL }
    ];

    return (
        <header className={cx(classes.root, className)}>
            <div className={classes.content}>
                <Link to="/" className={classes.home}>
                    <ThemedImage url={logoSvgUrl} alt="" className={classes.logo} />
                    <Typography typo="heading/sm" htmlComponent="span">
                        Onyxia
                    </Typography>
                </Link>
                <nav className={classes.nav}>
                    {links.map(({ label, href }) => (
                        <a
                            key={href}
                            className={classes.link}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Typography typo="label/md/default" htmlComponent="span">
                                {label}
                            </Typography>
                        </a>
                    ))}
                </nav>
                <div className={classes.controls}>
                    <LanguageSelect />
                    <DarkModeToggle />
                </div>
            </div>
        </header>
    );
}

const useStyles = tss.withName({ Header }).create(({ theme }) => {
    const isCompact = theme.windowInnerWidth < theme.breakpointValues.md;

    return {
        root: {
            position: "sticky",
            top: 0,
            zIndex: 10,
            color: theme.colors.useCases.contents["content-primary"],
            backgroundColor: theme.colors.useCases.backgrounds.background,
            borderBottom: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`
        },
        content: {
            boxSizing: "border-box",
            maxWidth: 1250,
            margin: "0 auto",
            ...theme.spacing.leftRight("padding", 6),
            ...theme.spacing.topBottom("padding", 4),
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            columnGap: theme.spacing(6),
            rowGap: theme.spacing(3)
        },
        home: {
            display: "flex",
            alignItems: "center",
            gap: theme.spacing(3),
            color: "inherit",
            textDecoration: "none"
        },
        logo: {
            height: theme.sizing(6),
            // The logo is loaded asynchronously: its aspect ratio (the viewBox of logo.svg)
            // reserves its space so the header doesn't shift when it arrives.
            width: "auto",
            aspectRatio: "100 / 69",
            flexShrink: 0
        },
        nav: {
            display: "flex",
            flexWrap: "wrap",
            columnGap: theme.spacing(6),
            rowGap: theme.spacing(2),
            // On small screens the links move to their own row, below the logo and the controls.
            ...(isCompact
                ? { order: 1, flexBasis: "100%" }
                : { flex: 1, justifyContent: "flex-end" })
        },
        link: {
            color: "inherit",
            textDecoration: "none",
            "&:hover": {
                color: theme.colors.useCases.contents["content-focus"]
            }
        },
        controls: {
            display: "flex",
            alignItems: "center",
            gap: theme.spacing(3),
            marginLeft: isCompact ? "auto" : undefined
        }
    };
});

const { i18n } = declareComponentKeys<"documentation" | "contact" | "our instance">()({
    Header
});

export type I18n = typeof i18n;
