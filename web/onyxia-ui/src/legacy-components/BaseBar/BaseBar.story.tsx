import { BaseBar } from "./BaseBar.js";
import { Text } from "../Text/index.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { sectionName } from "../../tools/storybook/sectionName.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { BaseBar },
    defaultWidth: 400,
});

export default meta;

export const Default = getStory({
    children: <Text typo="body 1">Content inside a bar</Text>,
});
