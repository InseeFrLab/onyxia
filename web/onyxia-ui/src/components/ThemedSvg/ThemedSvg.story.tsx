import { ThemedSvg } from "./ThemedSvg.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import logoUrl from "../../assets/logo.svg";

const { meta, getStory } = getStoryFactory({
    sectionName: "components",
    wrappedComponent: { ThemedSvg },
    defaultWidth: 300,
});

export default meta;

export const LegacyColorClasses = getStory({ svgUrl: logoUrl });
export const CurrentColorClasses = getStory({
    svgUrl:
        "data:image/svg+xml," +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120" viewBox="0 0 240 120">' +
                '<rect width="240" height="120" rx="8" class="fill:theme.colors.useCases.surface[\'surface-primary\']"/>' +
                '<circle cx="120" cy="60" r="36" class="fill:theme.colors.useCases.contents[\'content-focus\']"/>' +
                "</svg>",
        ),
});
