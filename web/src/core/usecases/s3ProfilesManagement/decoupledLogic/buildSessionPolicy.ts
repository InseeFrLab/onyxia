import { getS3UriKey, type S3Uri } from "core/tools/S3Uri";

export type S3Grant = {
    s3Uri: S3Uri;
    access: "read" | "read-write";
};

/**
 * AWS STS rejects packed session policies longer than this.
 * MinIO enforces the same limit.
 */
export const SESSION_POLICY_MAX_LENGTH = 2048;

const ACTIONS_READ = ["s3:GetObject"];

const ACTIONS_WRITE = [
    "s3:PutObject",
    "s3:DeleteObject",
    "s3:AbortMultipartUpload",
    "s3:ListMultipartUploadParts"
];

/**
 * Build an IAM session policy (to be passed to AssumeRoleWithWebIdentity)
 * that only grants access to the given S3 locations.
 * Returns a compact JSON string.
 */
export function buildSessionPolicy(params: { grants: S3Grant[] }): string {
    const { grants } = params;

    const getObjectArn = (s3Uri: S3Uri) =>
        `arn:aws:s3:::${s3Uri.bucket}/${getS3UriKey(s3Uri)}*`;

    const prefixesByBucket = new Map<string, string[]>();

    for (const { s3Uri } of grants) {
        const prefixes = prefixesByBucket.get(s3Uri.bucket) ?? [];
        const prefix = `${getS3UriKey(s3Uri)}*`;
        if (!prefixes.includes(prefix)) {
            prefixes.push(prefix);
        }
        prefixesByBucket.set(s3Uri.bucket, prefixes);
    }

    const removeDuplicates = (arr: string[]) => Array.from(new Set(arr));

    const statements: Record<string, unknown>[] = [
        ...Array.from(prefixesByBucket.entries()).map(([bucket, prefixes]) => ({
            Effect: "Allow",
            Action: ["s3:ListBucket"],
            Resource: [`arn:aws:s3:::${bucket}`],
            Condition: { StringLike: { "s3:prefix": prefixes } }
        }))
    ];

    const resources_read = removeDuplicates(
        grants.map(({ s3Uri }) => getObjectArn(s3Uri))
    );

    if (resources_read.length !== 0) {
        statements.push({
            Effect: "Allow",
            Action: ACTIONS_READ,
            Resource: resources_read
        });
    }

    const resources_write = removeDuplicates(
        grants
            .filter(({ access }) => access === "read-write")
            .map(({ s3Uri }) => getObjectArn(s3Uri))
    );

    if (resources_write.length !== 0) {
        statements.push({
            Effect: "Allow",
            Action: ACTIONS_WRITE,
            Resource: resources_write
        });
    }

    return JSON.stringify({
        Version: "2012-10-17",
        Statement: statements
    });
}
