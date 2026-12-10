import { CollapsibleSectionHeader } from "./CollapsibleSectionHeader.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import {
    getStoryFactory,
    logCallbacks,
} from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { CollapsibleSectionHeader },
    defaultWidth: 600,
});

export default meta;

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
