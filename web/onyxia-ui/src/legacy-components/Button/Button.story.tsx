import { Button } from "./Button.js";
import {
    getStoryFactory,
    logCallbacks,
} from "../../tools/storybook/getStory.js";
import GoogleIcon from "@mui/icons-material/Google";
import HelpIcon from "@mui/icons-material/Help";

const { meta, getStory } = getStoryFactory({
    argTypes: {
        variant: {
            options: ["primary", "secondary", "ternary"],
            control: { type: "radio" },
        },
    },
    wrappedComponent: { Button },
});

export default { ...meta, title: "sandbox/Button" };

export const VueNoIcon = getStory({
    children: "Default",
    variant: "primary",
    ...logCallbacks(["onClick"]),
});

export const VueWithStartIcon = getStory({
    children: "Foo bar",
    startIcon: HelpIcon,
    variant: "primary",
    ...logCallbacks(["onClick"]),
});

export const WithManuallyAddedIcons = getStory({
    children: "Foo bar",
    startIcon: GoogleIcon,
    variant: "primary",
    ...logCallbacks(["onClick"]),
});
