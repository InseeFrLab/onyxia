import { Tag } from "./Tag.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { css } from "../../tools/storybook/tss.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { Tag },
});

export default meta;

export const VueDefault = getStory({
    text: "Machine learning",
});

export const VueCustom = getStory({
    className: css({
        backgroundColor: "pink",
        "& > p": {
            color: "black",
        },
    }),
    text: "Machine learning",
});
