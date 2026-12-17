import * as React from "react";
import { Alert } from "./Alert.js";
import { Text } from "../Text/Text.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { Alert },
    defaultWidth: 500,
});

export default { ...meta, title: "sandbox/Alert" };

export const VueNoTitle = getStory({
    doDisplayCross: true,
    severity: "success",
    children: <Text typo="body 1">This is the text</Text>,
});
