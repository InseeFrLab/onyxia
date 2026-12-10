import { CollapsibleWrapper } from "./CollapsibleWrapper.js";
import { Text } from "../Text/index.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { sectionName } from "../../tools/storybook/sectionName.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { CollapsibleWrapper },
    defaultWidth: 400,
});

export default meta;

export const Expanded = getStory({
    behavior: "controlled",
    isCollapsed: false,
    children: (
        <Text typo="body 1">
            Toggle isCollapsed in the controls to collapse this content.
        </Text>
    ),
});

export const Collapsed = getStory({
    behavior: "controlled",
    isCollapsed: true,
    children: <Text typo="body 1">This content is collapsed.</Text>,
});
