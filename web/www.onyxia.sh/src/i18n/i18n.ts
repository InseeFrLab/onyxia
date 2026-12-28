import { createI18nApi, declareComponentKeys } from "i18nifty";
import { languages, fallbackLanguage, type ComponentKey, type Language } from "./types";
export { declareComponentKeys };

export const { useTranslation, useLang, $lang, $readyLang, getTranslation } =
    createI18nApi<ComponentKey>()(
        { languages, fallbackLanguage },
        {
            en: () => import("./resources/en").then(({ translations }) => translations),
            fr: () => import("./resources/fr").then(({ translations }) => translations)
        }
    );

export const languagesPrettyPrint: Record<Language, string> = {
    /* spell-checker: disable */
    en: "English",
    fr: "Français"
    /* spell-checker: enable */
};
