import { Text } from "./Text.js";
import type { LegacyTypography } from "../../lib/typography.legacy.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { assert } from "tsafe/assert";
import type { Equals } from "tsafe";

const variantNameBase = [
    "display heading",
    "page heading",
    "subtitle",
    "section heading",
    "object heading",
    "label 1",
    "label 2",
    "navigation label",
    "body 1",
    "body 2",
    "body 3",
    "caption",
] as const;

{
    type A = LegacyTypography.VariantName;
    type B = (typeof variantNameBase)[number];

    type X = Exclude<A, B>;
    type Y = Exclude<B, A>;

    assert<Equals<X, never>>();
    assert<Equals<Y, never>>();
}

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { Text },
    argTypes: {
        typo: {
            options: variantNameBase,
            control: { type: "radio" },
        },
    },
});

export default { ...meta, title: "sandbox/Text" };

export const Vue1 = getStory({
    typo: "body 1",
    children: "Lorem ipsum dolor sit amet",
});
