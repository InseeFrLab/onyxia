import * as React from "react";
import { Alert } from "./Alert.js";
import { Text } from "../Text/Text.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { Alert },
    defaultWidth: 500,
});

export default meta;

export const VueNoTitle = getStory({
    doDisplayCross: true,
    severity: "success",
    children: <Text typo="body 1">This is the text</Text>,
});
