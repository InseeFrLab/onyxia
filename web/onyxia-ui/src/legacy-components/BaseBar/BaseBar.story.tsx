import { BaseBar } from "./BaseBar.js";
import { Text } from "../Text/index.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { BaseBar },
    defaultWidth: 400,
});

export default { ...meta, title: "sandbox/BaseBar" };

export const Default = getStory({
    children: <Text typo="body 1">Content inside a bar</Text>,
});
