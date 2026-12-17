import { CollapsibleSectionHeader } from "./CollapsibleSectionHeader.js";
import {
    getStoryFactory,
    logCallbacks,
} from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { CollapsibleSectionHeader },
    defaultWidth: 600,
});

export default { ...meta, title: "sandbox/CollapsibleSectionHeader" };

export const VueCollapsed = getStory({
    isCollapsed: true,
    title: "This is the name of the section",
    total: 123,
    ...logCallbacks(["onToggleIsCollapsed"]),
});

export const VueExpanded = getStory({
    isCollapsed: false,
    title: "This is the name of the section",
    total: 123,
    ...logCallbacks(["onToggleIsCollapsed"]),
});
