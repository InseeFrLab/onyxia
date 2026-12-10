import { CircularProgress } from "./CircularProgress.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { sectionName } from "../../tools/storybook/sectionName.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { CircularProgress },
});

export default meta;

export const Primary = getStory({ size: 40, color: "primary" });
export const TextColor = getStory({ size: 64, color: "textPrimary" });
