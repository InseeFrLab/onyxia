import { useLang, languages, languagesPrettyPrint, type Language } from "#/i18n";
import { tss } from "#/ui-toolkit";

type Props = {
    className?: string;
};

export function LanguageSelect(props: Props) {
    const { className } = props;
    const { lang, setLang } = useLang();
    const { classes, cx } = useStyles();

    return (
        <select
            className={cx(classes.root, className)}
            aria-label="Language"
            value={lang}
            onChange={event => setLang(event.target.value as Language)}
        >
            {languages.map(language => (
                <option key={language} value={language} lang={language}>
                    {languagesPrettyPrint[language]}
                </option>
            ))}
        </select>
    );
}

const useStyles = tss.withName({ LanguageSelect }).create(({ theme }) => ({
    root: {
        ...theme.typography.useCases["label/md/default"].style,
        color: "inherit",
        backgroundColor: "transparent",
        border: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        borderRadius: theme.spacing(2),
        ...theme.spacing.topBottom("padding", 2),
        ...theme.spacing.leftRight("padding", 3),
        cursor: "pointer",
        "& option": {
            color: theme.colors.useCases.contents["content-primary"],
            backgroundColor: theme.colors.useCases.surface["surface-primary"]
        },
        "&:focus-visible": {
            outline: `2px solid ${theme.colors.useCases.borders["border-focus"]}`,
            outlineOffset: 2
        }
    }
}));
