import { CopyToClipboardIconButton } from "./CopyToClipboardIconButton.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { css } from "../../tools/storybook/tss.js";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { CopyToClipboardIconButton },
    defaultWidth: 600,
});

export default { ...meta, title: "sandbox/CopyToClipboardIconButton" };

export const View = getStory({
    className: css({
        margin: "30px",
    }),
    textToCopy: "Text to be copied",
    copyToClipboardText: "Copy to clipboard",
    copiedToClipboardText: " Copied!",
    disabled: false,
});
