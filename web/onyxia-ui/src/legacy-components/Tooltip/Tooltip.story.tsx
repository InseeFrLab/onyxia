import React from "react";
import { Tooltip } from "./Tooltip.js";
import { Icon } from "../../components/Icon/Icon.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import HelpIcon from "@mui/icons-material/Help";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { Tooltip },
});

export default { ...meta, title: "sandbox/Tooltip" };

export const Vue1 = getStory({
    children: <Icon icon={HelpIcon} />,
    title: "This is the title",
});
