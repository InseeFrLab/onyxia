import React from "react";
import { useState, useEffect } from "react";
import { useConstCallback } from "powerhooks/useConstCallback";
import { Checkbox } from "./Checkbox.js";
import type { CheckboxProps } from "./Checkbox.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { symToStr } from "tsafe/symToStr";

function ComponentControlled(props: { defaultIsChecked: boolean }) {
    const { defaultIsChecked } = props;

    const [isChecked, setIsChecked] = useState<boolean>(defaultIsChecked);

    useEffect(() => setIsChecked(defaultIsChecked), [defaultIsChecked]);

    const onChange = useConstCallback<CheckboxProps["onChange"]>(
        (_event, checked) => setIsChecked(checked),
    );

    return <Checkbox checked={isChecked} onChange={onChange} />;
}

function ComponentUncontrolled(props: { defaultIsChecked: boolean }) {
    const { defaultIsChecked } = props;

    return <Checkbox defaultChecked={defaultIsChecked} />;
}

function Component(props: {
    mode: "controlled" | "uncontrolled";
    defaultIsChecked: boolean;
}) {
    const { mode, ...rest } = props;

    switch (mode) {
        case "controlled":
            return <ComponentControlled {...rest} />;
        case "uncontrolled":
            return <ComponentUncontrolled {...rest} />;
    }
}

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { [symToStr({ Checkbox })]: Component },
});

export default { ...meta, title: "sandbox/Checkbox" };

export const VueControlled = getStory({
    mode: "controlled",
    defaultIsChecked: false,
});

export const VueUncontrolled = getStory({
    mode: "uncontrolled",
    defaultIsChecked: false,
});
