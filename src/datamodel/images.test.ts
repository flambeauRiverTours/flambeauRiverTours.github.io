import { describe, expect, it } from "vitest";
import { FullPageData } from "./FullPageData";

//every photo's bytes, as data URLs keyed by file name
const files = Object.fromEntries(Object.entries(
    import.meta.glob<string>("../assets/*.{jpg,png}", { query: "?inline", import: "default", eager: true }),
).map(([path, dataUrl]) => [path.split("/").pop(), dataUrl]));

/**
 * Reads a PNG's or JPEG's pixel size from its header
 * @param dataUrl The image file as a base64 data URL
 * @returns The image's width and height in pixels
 */
function pixelSize(dataUrl: string): { width: number; height: number } {
    const bytes = Uint8Array.from(atob(dataUrl.split(",")[1] ?? ""), (char) => char.charCodeAt(0));
    const view = new DataView(bytes.buffer);
    if (view.getUint32(0) === 0x89504e47) {
        return { width: view.getUint32(16), height: view.getUint32(20) };
    }
    for (let offset = 2; offset < bytes.length; offset += 2 + view.getUint16(offset + 2)) {
        const marker = view.getUint8(offset + 1);
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
            return { width: view.getUint16(offset + 7), height: view.getUint16(offset + 5) };
        }
    }
    throw new Error("no JPEG frame header");
}

const images = new FullPageData().getSectionDataArray()
    .flatMap((section) => section.bodyTextSections)
    .flatMap((entry) => entry.image ? [{ title: entry.title, ...entry.image }] : []);

describe("the page's photos", () => {
    it("exist", () => {
        expect(images.length).toBeGreaterThan(0);
    });

    //a wrong size reserves the wrong space, and the page still shifts when the photo loads
    it.each(images)("$title declares its file's real size", ({ src, width, height }) => {
        const file = files[src.split("/").pop() ?? ""];

        expect(file).toBeDefined();
        expect({ width, height }).toEqual(pixelSize(file ?? ""));
    });
});
