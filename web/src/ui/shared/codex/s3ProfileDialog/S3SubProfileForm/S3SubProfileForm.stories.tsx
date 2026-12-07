import type { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";
import { useState } from "react";
import { S3SubProfileForm, type Props } from "./S3SubProfileForm";

const meta = {
    title: "Shared/Codex/S3ProfileDialog/S3SubProfileForm",
    component: S3SubProfileForm,
    decorators: [
        Story => (
            <div
                style={{
                    width: 600,
                    maxWidth: "100vw",
                    height: 720,
                    padding: 16,
                    boxSizing: "border-box"
                }}
            >
                <Story />
            </div>
        )
    ]
} satisfies Meta<typeof S3SubProfileForm>;

export default meta;

type Story = StoryObj<typeof meta>;

const baseArgs: Props = {
    parentProfileName: "default",
    profileName: {
        value: "",
        onChange: action("profileNameChange"),
        errorMessage: "is required"
    },
    locations: [
        {
            s3UriStr: "s3://user-jdoe/",
            displayName: { en: "My bucket", fr: "Mon bucket" },
            access: "none"
        },
        {
            s3UriStr: "s3://projet-onyxia/datasets/",
            displayName: "Project datasets",
            access: "none"
        },
        {
            s3UriStr: "s3://user-jdoe/agent-output/",
            displayName: undefined,
            access: "none"
        }
    ],
    onAccessChange: action("accessChange"),
    locationsErrorMessage: "no location selected",
    onSubmit: undefined,
    onCancel: action("cancel")
};

function StatefulS3SubProfileForm(props: Props) {
    const [profileName, setProfileName] = useState(props.profileName.value);
    const [locations, setLocations] = useState(props.locations);

    const profileNameError = profileName.trim() === "" ? "is required" : undefined;
    const locationsError = locations.every(({ access }) => access === "none")
        ? "no location selected"
        : undefined;

    return (
        <S3SubProfileForm
            {...props}
            profileName={{
                value: profileName,
                onChange: newValue => {
                    props.profileName.onChange(newValue);
                    setProfileName(newValue);
                },
                errorMessage: profileNameError
            }}
            locations={locations}
            onAccessChange={params => {
                props.onAccessChange(params);
                setLocations(locations =>
                    locations.map((location, i) =>
                        i === params.locationIndex
                            ? { ...location, access: params.access }
                            : location
                    )
                );
            }}
            locationsErrorMessage={locationsError}
            onSubmit={
                profileNameError === undefined && locationsError === undefined
                    ? action("submit")
                    : undefined
            }
        />
    );
}

export const Default: Story = {
    args: baseArgs,
    render: args => <StatefulS3SubProfileForm {...args} />
};

export const TooManyLocations: Story = {
    args: {
        ...baseArgs,
        profileName: { ...baseArgs.profileName, value: "ai-agent" },
        locationsErrorMessage: "too many locations"
    },
    render: args => <S3SubProfileForm {...args} />
};
