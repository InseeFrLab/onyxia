import React from "react";
import { memo } from "react";
import { DirectoryHeader } from "./DirectoryHeader.js";
import {
    getStoryFactory,
    logCallbacks,
} from "../../tools/storybook/getStory.js";
import servicesSvgUrl from "../../tools/storybook/assets/svg/Services.svg";
import { LazySvg } from "../../tools/LazySvg.js";
import imgUrl from "../../tools/storybook/assets/img/utilitr.png";
import { useStyles } from "../../lib/tss.js";
import Avatar from "@mui/material/Avatar";

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { DirectoryHeader },
    defaultWidth: 600,
});

export default { ...meta, title: "sandbox/DirectoryHeader" };

const ImageSvg = memo(() => {
    const { css, theme } = useStyles();

    return (
        <LazySvg
            svgUrl={servicesSvgUrl}
            className={css({
                fill: theme.legacy.colors.useCases.typography.textPrimary,
                height: "100%",
                width: "unset",
            })}
        />
    );
});

export const VueDefaultSvg = getStory({
    image: <ImageSvg />,
    title: "This is the title",
    subtitle: "This is the subtitle",
    ...logCallbacks(["onGoBack"]),
});

export const VueWithoutSubtitle = getStory({
    image: <ImageSvg />,
    title: "This is the title",
    ...logCallbacks(["onGoBack"]),
});

export const VueImg = getStory({
    image: (
        <Avatar style={{ height: "100%", width: "100%" }} src={imgUrl} alt="" />
    ),
    title: "This is the title",
    subtitle: "This is the subtitle",
    ...logCallbacks(["onGoBack"]),
});
