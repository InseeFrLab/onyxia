import { DarkModeSwitch } from "./DarkModeSwitch.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { DarkModeSwitch },
    argTypes: {
        size: {
            options: ["extra small", "small", "default", "medium", "large"],
            control: { type: "radio" },
        },
    },
});

export default { ...meta, title: "sandbox/DarkModeSwitch" };

export const VueDefault = getStory({
    size: "default",
});
