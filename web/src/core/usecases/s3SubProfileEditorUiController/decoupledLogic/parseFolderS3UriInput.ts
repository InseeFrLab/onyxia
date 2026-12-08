import { parseS3Uri, type S3Uri } from "core/tools/S3Uri";

/**
 * Parse a location typed by the user ("s3://bucket/path", "bucket/path/", ...)
 * into a folder S3 URI. Returns undefined if it isn't a valid location.
 */
export function parseFolderS3UriInput(input: string): S3Uri | undefined {
    const value = input.trim().replace(/^s3:\/\//, "");

    const [bucket, ...rest] = value.split("/");

    // NOTE: S3 bucket naming rules (simplified).
    if (!/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(bucket)) {
        return undefined;
    }

    const keySegments = rest.filter(segment => segment !== "");

    if (keySegments.length !== rest.length - (rest.at(-1) === "" ? 1 : 0)) {
        // NOTE: Empty segment in the middle ("a//b")
        return undefined;
    }

    return parseS3Uri({
        value: `s3://${[bucket, ...keySegments].join("/")}/`,
        delimiter: "/"
    });
}
