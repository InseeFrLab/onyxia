import { describe, it, expect } from "vitest";
import { buildSessionPolicy } from "./buildSessionPolicy";
import { parseS3Uri } from "core/tools/S3Uri";

const s3Uri = (value: string) => parseS3Uri({ value, delimiter: "/" });

describe("buildSessionPolicy", () => {
    it("grants read only access to a prefix", () => {
        const got = JSON.parse(
            buildSessionPolicy({
                grants: [{ s3Uri: s3Uri("s3://bucket/a/b/"), access: "read" }]
            })
        );

        expect(got).toStrictEqual({
            Version: "2012-10-17",
            Statement: [
                {
                    Effect: "Allow",
                    Action: ["s3:ListBucket"],
                    Resource: ["arn:aws:s3:::bucket"],
                    Condition: { StringLike: { "s3:prefix": ["a/b/*"] } }
                },
                {
                    Effect: "Allow",
                    Action: ["s3:GetObject"],
                    Resource: ["arn:aws:s3:::bucket/a/b/*"]
                }
            ]
        });
    });

    it("adds write actions only for read-write grants and groups by bucket", () => {
        const got = JSON.parse(
            buildSessionPolicy({
                grants: [
                    { s3Uri: s3Uri("s3://bucket1/ro/"), access: "read" },
                    { s3Uri: s3Uri("s3://bucket1/rw/"), access: "read-write" },
                    { s3Uri: s3Uri("s3://bucket2"), access: "read-write" }
                ]
            })
        );

        expect(got.Statement).toStrictEqual([
            {
                Effect: "Allow",
                Action: ["s3:ListBucket"],
                Resource: ["arn:aws:s3:::bucket1"],
                Condition: { StringLike: { "s3:prefix": ["ro/*", "rw/*"] } }
            },
            {
                Effect: "Allow",
                Action: ["s3:ListBucket"],
                Resource: ["arn:aws:s3:::bucket2"],
                Condition: { StringLike: { "s3:prefix": ["*"] } }
            },
            {
                Effect: "Allow",
                Action: ["s3:GetObject"],
                Resource: [
                    "arn:aws:s3:::bucket1/ro/*",
                    "arn:aws:s3:::bucket1/rw/*",
                    "arn:aws:s3:::bucket2/*"
                ]
            },
            {
                Effect: "Allow",
                Action: [
                    "s3:PutObject",
                    "s3:DeleteObject",
                    "s3:AbortMultipartUpload",
                    "s3:ListMultipartUploadParts"
                ],
                Resource: ["arn:aws:s3:::bucket1/rw/*", "arn:aws:s3:::bucket2/*"]
            }
        ]);
    });

    it("handles a non delimiter terminated uri as a key prefix", () => {
        const got = JSON.parse(
            buildSessionPolicy({
                grants: [
                    { s3Uri: s3Uri("s3://bucket/data/file.parquet"), access: "read" }
                ]
            })
        );

        expect(got.Statement[1].Resource).toStrictEqual([
            "arn:aws:s3:::bucket/data/file.parquet*"
        ]);
    });
});
