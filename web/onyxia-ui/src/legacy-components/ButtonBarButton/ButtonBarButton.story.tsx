import { ButtonBarButton } from "./ButtonBarButton.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import {
    getStoryFactory,
    logCallbacks,
} from "../../tools/storybook/getStory.js";
import { customIcons } from "../../tools/storybook/theme.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { ButtonBarButton },
});

export default meta;

export const VueDefault = getStory({
    children: "Click me",
    disabled: false,
    startIcon: customIcons.servicesSvgUrl,
    ...logCallbacks(["onClick"]),
});
