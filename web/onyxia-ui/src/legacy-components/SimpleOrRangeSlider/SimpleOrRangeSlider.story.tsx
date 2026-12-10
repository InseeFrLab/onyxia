import React from "react";
import { SimpleOrRangeSlider } from "./index.js";
import type { SimpleOrRangeSliderProps } from "./index.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { useState } from "react";
import { symToStr } from "tsafe/symToStr";
import { useConstCallback } from "powerhooks/useConstCallback";

function Component(
    props: Omit<
        SimpleOrRangeSliderProps,
        "onValueChange" | "valueHigh" | "valueLow"
    >,
) {
    const [valueLow, setValueLow] = useState(props.min);
    const [valueHigh, setValueHigh] = useState(props.max);

    const onValueChange = useConstCallback<
        SimpleOrRangeSliderProps["onValueChange"]
    >(({ valueLow, valueHigh }) => {
        setValueLow(valueLow);
        setValueHigh(valueHigh);
    });

    return (
        <SimpleOrRangeSlider
            {...props}
            valueLow={valueLow}
            valueHigh={valueHigh}
            onValueChange={onValueChange}
        />
    );
}

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { [symToStr({ SimpleOrRangeSlider })]: Component },
});

export default meta;

export const Vue1 = getStory({
    label: "Random-access memory (RAM)",
    lowExtremitySemantic: "guaranteed",
    highExtremitySemantic: "maximum",
    unit: "Mi",
    min: 900,
    max: 1100,
    step: 1,
});
