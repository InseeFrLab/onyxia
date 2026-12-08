import { describe, it, expect } from "vitest";
import { parseFolderS3UriInput } from "./parseFolderS3UriInput";
import { stringifyS3Uri } from "core/tools/S3Uri";

const parse = (input: string) => {
    const s3Uri = parseFolderS3UriInput(input);
    return s3Uri === undefined ? undefined : stringifyS3Uri(s3Uri);
};

describe(parseFolderS3UriInput.name, () => {
    it("normalizes to a folder URI", () => {
        expect(parse("s3://my-bucket/a/b")).toBe("s3://my-bucket/a/b/");
        expect(parse("my-bucket/a/b/")).toBe("s3://my-bucket/a/b/");
        expect(parse("  my-bucket ")).toBe("s3://my-bucket/");
        expect(parse("s3://my-bucket/")).toBe("s3://my-bucket/");
    });

    it("rejects invalid locations", () => {
        expect(parse("")).toBe(undefined);
        expect(parse("s3://")).toBe(undefined);
        expect(parse("My_Bucket/a")).toBe(undefined);
        expect(parse("my-bucket/a//b")).toBe(undefined);
    });
});
