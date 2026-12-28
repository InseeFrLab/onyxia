{

    // Should match theme.colors.getUseCases({ isDarkModeEnabled: true }).backgrounds.background;
    // equivalent to theme.colors.palette.neutral["neutral-950"]
    const BACKGROUND_COLOR_WHEN_DARK_MODE = "#22262F";
    // Should match theme.colors.getUseCases({ isDarkModeEnabled: false }).backgrounds.background;
    // equivalent to theme.colors.palette.neutral["neutral-100"]
    const BACKGROUND_COLOR_WHEN_LIGHT_MODE = "#ECEEF2";

    const isDarkModeEnabled = /true/.test(
        (() => {

            // string | null
            let value = null;

            try {
                value = new URLSearchParams(location.search).get("theme");
            } catch(_) {}

            if (value === "light") {
                return "true";
            }

            if (value === "dark") {
                return "false";
            }

            value = null;

            const POWERHOOKS_KEY =
                "powerhooks_useGlobalState_isDarkModeEnabled";

            try {
                value = new URLSearchParams(location.search).get(
                    POWERHOOKS_KEY,
                );
            } catch(_) {}

            if (value !== null) {
                return value;
            }

            try {
                value = localStorage.getItem(POWERHOOKS_KEY);
            } catch(_) {}

            if (value !== null) {
                return value;
            }

            try {
                value = window.matchMedia("(prefers-color-scheme: dark)")
                    .matches
                    ? "true"
                    : "false";
            } catch(_) {}

            if (value !== null) {
                return value;
            }

            return "false";
        })(),
    );

    {

        const backgroundColor = isDarkModeEnabled ? BACKGROUND_COLOR_WHEN_DARK_MODE : BACKGROUND_COLOR_WHEN_LIGHT_MODE;

        document.documentElement.style.backgroundColor = backgroundColor;

        while (true) {
        
            const element = document.querySelector("meta[name=theme-color]");
        
            if (element === null) {
            	break;
            }
        
            element.remove();
        
        }

        document.head.insertAdjacentHTML(
            "beforeend",
            '<meta name="theme-color" content="' + backgroundColor + '">',
        );

    }

    document.documentElement.style.colorScheme = isDarkModeEnabled ? "dark" : "light";

    // To enable custom css stylesheets to target a specific theme
    document.documentElement.setAttribute(
        "theme",
        isDarkModeEnabled ? "dark" : "light",
    );

}
