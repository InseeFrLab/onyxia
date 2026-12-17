import { CircularProgress } from "./CircularProgress.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { CircularProgress },
});

export default { ...meta, title: "sandbox/CircularProgress" };

export const Primary = getStory({ size: 40, color: "primary" });
export const TextColor = getStory({ size: 64, color: "textPrimary" });
