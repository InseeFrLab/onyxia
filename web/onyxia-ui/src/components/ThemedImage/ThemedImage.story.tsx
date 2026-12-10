import { ThemedImage } from "./ThemedImage.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import logoUrl from "../../assets/logo.svg";
import rasterUrl from "../../tools/storybook/assets/img/utilitr.png";

const { meta, getStory } = getStoryFactory({
    sectionName: "components",
    wrappedComponent: { ThemedImage },
    defaultWidth: 300,
});

export default meta;

export const Svg = getStory({ url: logoUrl, alt: "Themed Onyxia logo" });
export const Raster = getStory({ url: rasterUrl, alt: "Utilitr illustration" });
