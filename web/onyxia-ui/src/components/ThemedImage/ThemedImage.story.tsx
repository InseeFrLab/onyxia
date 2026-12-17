import { ThemedImage } from "./ThemedImage.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import logoUrl from "../../../res/logo.svg";
import rasterUrl from "../../tools/storybook/assets/img/utilitr.png";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { ThemedImage },
    defaultWidth: 300,
});

export default { ...meta, title: "components/ThemedImage" };

export const Svg = getStory({ url: logoUrl, alt: "Themed Onyxia logo" });
export const Raster = getStory({ url: rasterUrl, alt: "Utilitr illustration" });

export const LegacyColorClasses = getStory({
    url:
        "data:image/svg+xml," +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">' +
                '<circle cx="120" cy="60" r="36" class="onyxia-fill-useCases-typography-textFocus"/>' +
                "</svg>",
        ),
});

export const CurrentColorClasses = getStory({
    url:
        "data:image/svg+xml," +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">' +
                '<rect width="240" height="120" rx="8" class="fill:theme.colors.useCases.surface[\'surface-primary\']"/>' +
                '<circle cx="120" cy="60" r="36" class="fill:theme.colors.useCases.contents[\'content-focus\']"/>' +
                "</svg>",
        ),
});
