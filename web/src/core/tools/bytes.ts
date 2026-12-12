import bytes from "bytes";

export function toBytes(str: string) {
    const validBytesInput = (() => {
        const s = str.trim();

        if (s === "0") {
            return "0b";
        }

        if (/^\d+$/.test(s)) {
            return s + "b";
        }

        if (s.endsWith("B")) {
            return s.toLowerCase();
        }

        // NOTE: "Ki" -> "K", so that the unit is always a single trailing letter.
        const sWithoutI = s.replace(/([KMGTP])i$/, "$1");

        if (sWithoutI.endsWith("K")) {
            return sWithoutI.slice(0, -1) + "kb";
        }

        if (sWithoutI.endsWith("M")) {
            return sWithoutI.slice(0, -1) + "mb";
        }

        if (sWithoutI.endsWith("G")) {
            return sWithoutI.slice(0, -1) + "gb";
        }

        if (sWithoutI.endsWith("T")) {
            return sWithoutI.slice(0, -1) + "tb";
        }

        if (sWithoutI.endsWith("P")) {
            return sWithoutI.slice(0, -1) + "pb";
        }

        return undefined;
    })();

    if (validBytesInput === undefined) {
        throw new Error(`${str} is not a valid bytes input`);
    }

    return bytes(validBytesInput);
}
