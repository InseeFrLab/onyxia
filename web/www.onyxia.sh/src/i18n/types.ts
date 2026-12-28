import type { GenericTranslations } from "i18nifty";

// List the languages you wish to support
export const languages = ["en", "fr"] as const;

// If the user's browser language doesn't match any
// of the languages above specify the language to fallback to:
export const fallbackLanguage = "en";

export type Language = (typeof languages)[number];

export type ComponentKey =
    | import("#/components/Header").I18n
    | import("#/components/Footer").I18n
    | import("#/routes/_app/-home/Hero").I18n
    | import("#/routes/_app/-home/Partners").I18n
    | import("#/routes/_app/-home/InAction").I18n
    | import("#/routes/_app/-home/Features").I18n
    | import("#/routes/_app/-home/Testimonials").I18n
    | import("#/routes/_app/-home/Highlights").I18n;

export type Translations<L extends Language> = GenericTranslations<
    ComponentKey,
    Language,
    typeof fallbackLanguage,
    L
>;
