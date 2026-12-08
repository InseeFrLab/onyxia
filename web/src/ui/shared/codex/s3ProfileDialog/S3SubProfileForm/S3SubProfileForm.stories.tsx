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
                    width: 620,
                    maxWidth: "100vw",
                    height: 760,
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

const folders = [
    "s3://user-jdoe/",
    "s3://user-jdoe/agent-output/",
    "s3://user-jdoe/notebooks/",
    "s3://user-jdoe/notebooks/2026/",
    "s3://projet-onyxia/datasets/",
    "s3://projet-onyxia/datasets/raw/",
    "s3://projet-onyxia/datasets/clean/"
];

const isAccessibleByParent = (s3UriStr: string) =>
    folders.some(folder => s3UriStr.startsWith(folder));

const MAX_LENGTH = 2048;

const baseArgs: Props = {
    mode: "create",
    parentProfileName: "default",
    profileName: {
        value: "",
        onChange: action("profileNameChange"),
        errorMessage: "is required"
    },
    grants: [],
    onGrantAccessChange: action("grantAccessChange"),
    onRemoveGrant: action("removeGrant"),
    canReadEverything: { value: false, onChange: action("canReadEverythingChange") },
    newGrant: {
        onChange: action("newGrantChange"),
        errorMessage: undefined,
        isAddable: false,
        onAdd: action("addGrant")
    },
    suggestions: [
        {
            s3UriStr: "s3://user-jdoe/",
            displayName: { en: "My bucket", fr: "Mon bucket" }
        },
        { s3UriStr: "s3://projet-onyxia/datasets/", displayName: "Project datasets" }
    ],
    onListSubFolders: async ({ s3UriStr }) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return {
            isSuccess: true,
            s3UriStrs: folders.filter(
                folder =>
                    folder.startsWith(s3UriStr) &&
                    folder !== s3UriStr &&
                    !folder.slice(s3UriStr.length, -1).includes("/")
            )
        };
    },
    policy: {
        isCustom: false,
        json: "",
        length: 0,
        maxLength: MAX_LENGTH,
        errorMessage: "no permission",
        onCustomJsonChange: action("customJsonChange")
    },
    onSubmit: undefined,
    onCancel: action("cancel")
};

/**
 * Like useCoreState, publish the new value on the next animation frame,
 * so the stories catch caret issues in controlled fields.
 */
const onNextFrame =
    <T,>(setter: (value: T) => void) =>
    (value: T) =>
        requestAnimationFrame(() => setter(value));

/** Mimics s3SubProfileEditorUiController, good enough to play with the form */
function StatefulS3SubProfileForm(props: Props) {
    const [profileName, setProfileName] = useState(props.profileName.value);
    const [grants, setGrants] = useState(props.grants);
    const [canReadEverything, setCanReadEverything] = useState(
        props.canReadEverything.value
    );
    const [newGrantValue, setNewGrantValue] = useState("");
    const [customJson, setCustomJson] = useState(
        props.policy.isCustom ? props.policy.json : undefined
    );

    const normalize = (value: string) => {
        const trimmed = value.trim().replace(/^s3:\/\//, "");
        if (!/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9](\/|$)/.test(trimmed)) {
            return undefined;
        }
        return `s3://${trimmed.replace(/\/*$/, "")}/`;
    };

    const newGrantS3UriStr = normalize(newGrantValue);
    const newGrantError =
        newGrantValue.trim() === ""
            ? undefined
            : newGrantS3UriStr === undefined
              ? ("invalid location" as const)
              : grants.some(grant => grant.s3UriStr === newGrantS3UriStr)
                ? ("location already added" as const)
                : undefined;

    const generatedJson = JSON.stringify(
        {
            Version: "2012-10-17",
            Statement: [
                ...(canReadEverything
                    ? [
                          {
                              Effect: "Allow",
                              Action: ["s3:GetObject", "s3:ListBucket"],
                              Resource: ["*"]
                          }
                      ]
                    : []),
                ...grants.map(grant => ({
                    Effect: "Allow",
                    Action:
                        grant.access === "read"
                            ? ["s3:GetObject"]
                            : ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"],
                    Resource: [`arn:aws:s3:::${grant.s3UriStr.slice("s3://".length)}*`]
                }))
            ]
        },
        null,
        2
    );

    const json = customJson ?? generatedJson;

    const policyError = (() => {
        if (customJson === undefined) {
            if (grants.length === 0 && !canReadEverything) {
                return "no permission" as const;
            }
        } else {
            try {
                const parsed = JSON.parse(customJson);
                if (!Array.isArray(parsed?.Statement) || parsed.Statement.length === 0) {
                    return "missing statement" as const;
                }
            } catch {
                return "invalid json" as const;
            }
        }
        if (json.replace(/\s/g, "").length > MAX_LENGTH) {
            return "policy too long" as const;
        }
        return undefined;
    })();

    const profileNameError =
        props.mode === "edit" || profileName.trim() !== ""
            ? undefined
            : ("is required" as const);

    const addGrant = (s3UriStr: string | undefined) => {
        const normalized = normalize(s3UriStr ?? newGrantValue);
        if (
            normalized === undefined ||
            grants.some(grant => grant.s3UriStr === normalized)
        ) {
            return;
        }
        setGrants([
            ...grants,
            {
                s3UriStr: normalized,
                displayName: props.suggestions.find(
                    suggestion => suggestion.s3UriStr === normalized
                )?.displayName,
                access: "read",
                parentAccess: isAccessibleByParent(normalized)
                    ? "accessible"
                    : "not accessible"
            }
        ]);
        setNewGrantValue("");
    };

    return (
        <S3SubProfileForm
            {...props}
            profileName={{
                value: profileName,
                onChange: onNextFrame(setProfileName),
                errorMessage: profileNameError
            }}
            grants={grants}
            onGrantAccessChange={({ grantIndex, access }) =>
                setGrants(
                    grants.map((grant, i) =>
                        i === grantIndex ? { ...grant, access } : grant
                    )
                )
            }
            onRemoveGrant={({ grantIndex }) =>
                setGrants(grants.filter((_, i) => i !== grantIndex))
            }
            canReadEverything={{
                value: canReadEverything,
                onChange: setCanReadEverything
            }}
            newGrant={{
                onChange: onNextFrame(setNewGrantValue),
                errorMessage: newGrantError,
                isAddable: newGrantS3UriStr !== undefined && newGrantError === undefined,
                onAdd: ({ s3UriStr }) => addGrant(s3UriStr)
            }}
            suggestions={props.suggestions.filter(
                suggestion =>
                    !grants.some(grant => grant.s3UriStr === suggestion.s3UriStr)
            )}
            policy={{
                isCustom: customJson !== undefined,
                json,
                length: json.replace(/\s/g, "").length,
                maxLength: MAX_LENGTH,
                errorMessage: policyError,
                onCustomJsonChange: onNextFrame(setCustomJson)
            }}
            onSubmit={
                profileNameError === undefined && policyError === undefined
                    ? action("submit")
                    : undefined
            }
        />
    );
}

export const Create: Story = {
    args: baseArgs,
    render: args => <StatefulS3SubProfileForm {...args} />
};

export const Edit: Story = {
    args: {
        ...baseArgs,
        mode: "edit",
        profileName: {
            ...baseArgs.profileName,
            value: "ai-agent",
            errorMessage: undefined
        },
        grants: [
            {
                s3UriStr: "s3://projet-onyxia/datasets/",
                displayName: "Project datasets",
                access: "read",
                parentAccess: "accessible"
            },
            {
                s3UriStr: "s3://user-jdoe/agent-output/",
                displayName: undefined,
                access: "read-write",
                parentAccess: "checking"
            },
            {
                s3UriStr: "s3://other-team/secret/",
                displayName: undefined,
                access: "read",
                parentAccess: "not accessible"
            }
        ]
    },
    render: args => <StatefulS3SubProfileForm {...args} />
};

export const EditCustomPolicy: Story = {
    args: {
        ...baseArgs,
        mode: "edit",
        profileName: {
            ...baseArgs.profileName,
            value: "ci-runner",
            errorMessage: undefined
        },
        policy: {
            ...baseArgs.policy,
            isCustom: true,
            json: JSON.stringify(
                {
                    Version: "2012-10-17",
                    Statement: [
                        {
                            Effect: "Allow",
                            Action: ["s3:GetObject"],
                            Resource: ["arn:aws:s3:::projet-onyxia/models/*.onnx"]
                        }
                    ]
                },
                null,
                2
            ),
            errorMessage: undefined
        }
    },
    render: args => <StatefulS3SubProfileForm {...args} />
};
