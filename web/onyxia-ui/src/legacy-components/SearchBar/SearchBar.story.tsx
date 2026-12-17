import React from "react";
import { useState } from "react";
import { SearchBar } from "./SearchBar.js";
import type { SearchBarProps } from "./SearchBar.js";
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
    wrappedComponent: { [symToStr({ SearchBar })]: Component },
    defaultWidth: 700,
});

export default { ...meta, title: "sandbox/SearchBar" };

export const VueDefault = getStory({
    ...logCallbacks(["onKeyPress"]),
});
