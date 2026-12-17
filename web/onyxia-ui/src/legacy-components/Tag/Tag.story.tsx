import { Tag } from "./Tag.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { css } from "../../tools/storybook/tss.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { Tag },
});

export default { ...meta, title: "sandbox/Tag" };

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
