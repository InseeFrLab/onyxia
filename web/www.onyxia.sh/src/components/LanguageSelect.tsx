import Select from "@mui/material/Select";
import OutlinedInput from "@mui/material/OutlinedInput";
import MenuItem from "@mui/material/MenuItem";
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
        <Select
            className={cx(classes.root, className)}
            classes={{ select: classes.select, icon: classes.icon }}
            input={
                <OutlinedInput
                    classes={{
                        notchedOutline: classes.outline,
                        focused: classes.focused
                    }}
                />
            }
            size="small"
            value={lang}
            onChange={event => setLang(event.target.value as Language)}
            inputProps={{ "aria-label": "Language" }}
            MenuProps={{ classes: { paper: classes.menu } }}
        >
            {languages.map(language => (
                <MenuItem
                    key={language}
                    value={language}
                    lang={language}
                    className={classes.item}
                >
                    {languagesPrettyPrint[language]}
                </MenuItem>
            ))}
        </Select>
    );
}

const useStyles = tss
    .withName({ LanguageSelect })
    .withNestedSelectors<"select" | "icon" | "outline" | "focused">()
    .create(({ theme, classes }) => ({
        // NOTE: The slots are styled from the root so that these rules take
        // precedence over the default styles of MUI regardless of injection order.
        root: {
            color: "inherit",
            borderRadius: theme.spacing(2),
            [`& .${classes.select}`]: {
                ...theme.typography.useCases["label/md/default"].style,
                ...theme.spacing.topBottom("padding", 2)
            },
            [`& .${classes.icon}`]: {
                color: "inherit"
            },
            [`& .${classes.outline}`]: {
                borderColor: theme.colors.useCases.borders["border-neutral-primary"]
            },
            // When focused, the default focus color of MUI applies.
            [`&:hover:not(.${classes.focused}) .${classes.outline}`]: {
                borderColor: theme.colors.useCases.borders["border-neutral-high"]
            }
        },
        select: {},
        icon: {},
        outline: {},
        focused: {},
        menu: {
            marginTop: theme.spacing(1)
        },
        item: {
            ...theme.typography.useCases["label/md/default"].style
        }
    }));
