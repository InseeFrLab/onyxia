import type { ComponentProps } from "react";
import { DocsContainer as BaseContainer } from "@storybook/addon-docs/blocks";
import { useDarkMode } from "storybook-dark-mode";
import { darkTheme, lightTheme } from "./customTheme";

export function DocsContainer(props: ComponentProps<typeof BaseContainer>) {
    const dark = useDarkMode();

    return <BaseContainer {...props} theme={dark ? darkTheme : lightTheme} />;
}
