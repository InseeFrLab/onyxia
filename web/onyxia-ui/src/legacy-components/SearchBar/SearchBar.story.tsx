import React from "react";
import { useState } from "react";
import { SearchBar } from "./SearchBar.js";
import type { SearchBarProps } from "./SearchBar.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import {
    getStoryFactory,
    logCallbacks,
} from "../../tools/storybook/getStory.js";
import { symToStr } from "tsafe/symToStr";

function Component(props: Omit<SearchBarProps, "search" | "onSearchChange">) {
    const [search, setState] = useState("");

    return <SearchBar search={search} onSearchChange={setState} {...props} />;
}

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { [symToStr({ SearchBar })]: Component },
    defaultWidth: 700,
});

export default meta;

export const VueDefault = getStory({
    ...logCallbacks(["onKeyPress"]),
});
