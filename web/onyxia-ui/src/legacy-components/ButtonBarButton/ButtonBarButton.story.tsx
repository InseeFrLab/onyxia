import { ButtonBarButton } from "./ButtonBarButton.js";
import {
    getStoryFactory,
    logCallbacks,
} from "../../tools/storybook/getStory.js";
import { customIcons } from "../../tools/storybook/theme.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { ButtonBarButton },
});

export default { ...meta, title: "sandbox/ButtonBarButton" };

export const VueDefault = getStory({
    children: "Click me",
    disabled: false,
    startIcon: customIcons.servicesSvgUrl,
    ...logCallbacks(["onClick"]),
});
