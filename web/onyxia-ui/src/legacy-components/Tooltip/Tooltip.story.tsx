import React from "react";
import { Tooltip } from "./Tooltip.js";
import { Icon } from "../../components/Icon/Icon.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import type { MuiIconComponentName } from "../MuiIconComponentName";
import { id } from "tsafe/id";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { Tooltip },
});

export default meta;

export const Vue1 = getStory({
    children: <Icon icon={id<MuiIconComponentName>("Help")} />,
    title: "This is the title",
});
