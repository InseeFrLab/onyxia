import React from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { useDarkMode } from "storybook-dark-mode";
import { OnyxiaUi } from "../../theme.js";
import { css } from "../../tss.js";
import { useTheme } from "../../../../lib/index.js";

export default {
    title: "Documentation/Fundamentals/Colors",
    decorators: [
        Story => (
            <OnyxiaUi darkMode={useDarkMode()}>
                <Story />
            </OnyxiaUi>
        ),
    ],
} satisfies Meta;

export const OnyxiaBrandColors: StoryFn = () => (
    <>
        <div
            className={css({
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gridAutoRows: 20,
                alignItems: "center",
                gridGap: 40,
            })}
        >
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.focus.main,
                })}
            />
            <h4>Exeburant Orange (Focus)</h4>
            <p>#FF562C</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor: useTheme().legacy.colors.palette.dark.main,
                })}
            />
            <h4>Midnight Blue (Dark)</h4>
            <p>#2C323F</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.light.main,
                })}
            />
            <h4>White snow (Light)</h4>
            <p>#F1F0EB</p>
        </div>
    </>
);
OnyxiaBrandColors.storyName = "Onyxia brand colors";

export const OrangeFocusColor: StoryFn = () => (
    <>
        <div
            className={css({
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gridAutoRows: 20,
                alignItems: "center",
                gridGap: 40,
            })}
        >
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.focus.main,
                })}
            />
            <h4 className={css({})}>Orange (Focus) - Main</h4>
            <p className={css({})}>#FF562C</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.focus.light,
                })}
            />
            <h4 className={css({})}>Orange (Focus) - Light</h4>
            <p className={css({})}>#FFAD99</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.focus.light2,
                })}
            />
            <h4 className={css({})}>Orange (Focus) - Light 2</h4>
            <p className={css({})}>#FF562C</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor: useTheme().legacy.colors.palette.dark.main,
                })}
            />
            <h4 className={css({})}>Blue (Dark) - Main</h4>
            <p className={css({})}>#2C323F</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.dark.light,
                })}
            />
            <h4 className={css({})}>Blue (Dark) - Light</h4>
            <p className={css({})}>#373E4F</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.dark.greyVariant1,
                })}
            />
            <h4 className={css({})}>Blue (Dark) - Tones Variant 1</h4>
            <p className={css({})}>#242C39</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.dark.greyVariant2,
                })}
            />
            <h4 className={css({})}>Blue (Dark) - Tones Variant 2</h4>
            <p className={css({})}>#5A6270</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.dark.greyVariant3,
                })}
            />
            <h4 className={css({})}>Blue (Dark) - Tones Variant 3</h4>
            <p className={css({})}>#8A9099</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.dark.greyVariant4,
                })}
            />
            <h4 className={css({})}>Blue (Dark) - Tones Variant 4</h4>
            <p className={css({})}>#B8BABF</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.light.main,
                })}
            />
            <h4 className={css({})}>White (Light) - Main</h4>
            <p className={css({})}>#F1F0EB</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.light.light,
                })}
            />
            <h4 className={css({})}>White (Light) - Light</h4>
            <p className={css({})}>#FDFDFC</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.light.greyVariant1,
                })}
            />
            <h4 className={css({})}>White (Light) - Tones Variant 1</h4>
            <p className={css({})}>#E6E6E6</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.light.greyVariant2,
                })}
            />
            <h4 className={css({})}>White (Light) - Tones Variant 2</h4>
            <p className={css({})}>#C9C9C9</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.light.greyVariant3,
                })}
            />
            <h4 className={css({})}>White (Light) - Tones Variant 3</h4>
            <p className={css({})}>#9E9E9E</p>
            <div
                className={css({
                    height: 40,
                    marginRight: 20,
                    backgroundColor:
                        useTheme().legacy.colors.palette.light.greyVariant4,
                })}
            />
            <h4 className={css({})}>White (Light) - Tones Variant 4</h4>
            <p className={css({})}>#747474</p>
        </div>
    </>
);
OrangeFocusColor.storyName = "Orange Focus color";
