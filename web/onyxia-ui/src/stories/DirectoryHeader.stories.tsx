import React from "react";
import { memo } from "react";
import { DirectoryHeader } from "../DirectoryHeader";
import { sectionName } from "./sectionName";
import { getStoryFactory, logCallbacks } from "./getStory";
import { ReactComponent as ServicesSvg } from "./assets/svg/Services.svg";
import imgUrl from "./assets/img/utilitr.png";
import { useStyles } from "../lib/tss";
import Avatar from "@mui/material/Avatar";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { DirectoryHeader },
    defaultWidth: 600,
});

export default meta;

const ImageSvg = memo(() => {
    const { css, theme } = useStyles();

    return (
        <ServicesSvg
            className={css({
                fill: theme.legacy.colors.useCases.typography.textPrimary,
                height: "100%",
                width: "unset",
            })}
        ></ServicesSvg>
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
