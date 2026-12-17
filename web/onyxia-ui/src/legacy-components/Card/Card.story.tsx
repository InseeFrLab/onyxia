import React from "react";
import { Card } from "./Card.js";
import { Text } from "../Text/Text.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { Card },
});

export default { ...meta, title: "sandbox/Card" };

export const VueNoTitle = getStory({
    children: <Text typo="body 1">I am the body</Text>,
});

export const VueWithDivider = getStory({
    aboveDivider: <Text typo="object heading">This is the title</Text>,
    children: <Text typo="body 1">I am the body</Text>,
});
