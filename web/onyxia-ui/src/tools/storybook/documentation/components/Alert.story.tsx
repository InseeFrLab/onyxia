import React from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { Fragment } from "react";
import { OnyxiaUi } from "../../theme.js";
import { Text } from "../../../../legacy-components/Text/Text.js";
import { Alert } from "../../../../legacy-components/Alert/Alert.js";
import { useDarkMode } from "storybook-dark-mode";
import { css } from "../../tss.js";

export default {
    title: "Documentation/Components/Alert",
    component: Alert,
    decorators: [
        Story => (
            <OnyxiaUi darkMode={useDarkMode()}>
                <Story />
            </OnyxiaUi>
        ),
    ],
} satisfies Meta;

export const ErrorAlert: StoryFn = () => (
    <>
        {[false, true].map(darkMode => (
            <Fragment key={String(darkMode)}>
                <div className={css({ margin: 20 })} />
                <OnyxiaUi darkMode={darkMode}>
                    <Alert severity="error">
                        <Text typo="body 1">This is an error</Text>
                    </Alert>
                </OnyxiaUi>
            </Fragment>
        ))}
    </>
);
ErrorAlert.storyName = "Error  Alert";

export const SuccessAlert: StoryFn = () => (
    <>
        {[false, true].map(darkMode => (
            <Fragment key={String(darkMode)}>
                <div className={css({ margin: 20 })} />
                <OnyxiaUi darkMode={darkMode}>
                    <Alert severity="success">
                        <Text typo="body 1">This is an success</Text>
                    </Alert>
                </OnyxiaUi>
            </Fragment>
        ))}
    </>
);
SuccessAlert.storyName = "Success Alert";

export const InfoAlert: StoryFn = () => (
    <>
        <OnyxiaUi darkMode={false}>
            <Alert severity="info">
                <Text typo="body 1">This is an info</Text>
            </Alert>
        </OnyxiaUi>
        <div className={css({ margin: 20 })} />
        <OnyxiaUi darkMode={true}>
            <Alert severity="info">
                <Text typo="body 1">This is an info</Text>
            </Alert>
        </OnyxiaUi>
    </>
);
InfoAlert.storyName = "Info Alert";

export const WarningAlert: StoryFn = () => (
    <>
        <OnyxiaUi darkMode={false}>
            <Alert severity="warning">
                <Text typo="body 1">This is a warning</Text>
            </Alert>
        </OnyxiaUi>
        <div className={css({ margin: 20 })} />
        <OnyxiaUi darkMode={true}>
            <Alert severity="warning">
                <Text typo="body 1">This is a warning</Text>
            </Alert>
        </OnyxiaUi>
    </>
);
WarningAlert.storyName = "Warning Alert";
