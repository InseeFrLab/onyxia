import { DarkModeSwitch } from "./DarkModeSwitch.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { DarkModeSwitch },
    argTypes: {
        size: {
            options: ["extra small", "small", "default", "medium", "large"],
            control: { type: "radio" },
        },
    },
});

export default meta;

export const VueDefault = getStory({
    size: "default",
});
