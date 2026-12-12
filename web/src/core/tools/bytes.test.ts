import { describe, expect, it } from "vitest";
import { toBytes } from "./bytes";

describe("toBytes", () => {
    it("parses plain numbers as bytes", () => {
        expect(toBytes("0")).toBe(0);
        expect(toBytes("512")).toBe(512);
    });

    it("parses units with the i suffix", () => {
        expect(toBytes("1Ki")).toBe(1024);
        expect(toBytes("10Mi")).toBe(10 * 1024 ** 2);
        expect(toBytes("10Gi")).toBe(10 * 1024 ** 3);
        expect(toBytes("2Ti")).toBe(2 * 1024 ** 4);
        expect(toBytes("1Pi")).toBe(1024 ** 5);
    });

    it("parses single letter units", () => {
        expect(toBytes("1K")).toBe(1024);
        expect(toBytes("500M")).toBe(500 * 1024 ** 2);
        expect(toBytes("10G")).toBe(10 * 1024 ** 3);
        expect(toBytes("5T")).toBe(5 * 1024 ** 4);
        expect(toBytes("1P")).toBe(1024 ** 5);
    });

    it("gives the same result with and without the i suffix", () => {
        for (const unit of ["K", "M", "G", "T", "P"]) {
            expect(toBytes(`3${unit}`)).toBe(toBytes(`3${unit}i`));
        }
    });

    it("parses units ending with B", () => {
        expect(toBytes("10GB")).toBe(10 * 1024 ** 3);
    });

    it("throws on an unknown unit", () => {
        expect(() => toBytes("10 apples")).toThrow();
    });
});
