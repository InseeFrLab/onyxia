import { CopyToClipboardIconButton } from "./CopyToClipboardIconButton.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { css } from "../../tools/storybook/tss.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { CopyToClipboardIconButton },
    defaultWidth: 600,
});

export default meta;

export const View = getStory({
    className: css({
        margin: "30px",
    }),
    textToCopy: "Text to be copied",
    copyToClipboardText: "Copy to clipboard",
    copiedToClipboardText: " Copied!",
    disabled: false,
});
