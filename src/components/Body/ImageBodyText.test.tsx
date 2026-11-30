// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { BodyBlockStyle } from "../../datamodel/SectionData";
import ImageBodyText from "./ImageBodyText";

function renderEntry() {
    render(<ImageBodyText bodyTextSection={{
        title: "Peru",
        body: "Machu Picchu.",
        style: BodyBlockStyle.imageBlock,
        image: { src: "peru.jpg", width: 1200, height: 800 },
    }} />);
    return screen.getByRole("img", { name: "Peru" });
}

describe("an entry's photo", () => {
    afterEach(cleanup);

    //a lazy image with no size takes no space until it loads, then pushes the page down
    it("reserves its space before it loads", () => {
        const image = renderEntry();

        expect(image.getAttribute("loading")).toBe("lazy");
        expect(image.getAttribute("width")).toBe("1200");
        expect(image.getAttribute("height")).toBe("800");
    });

    //the stylesheet caps the height, so the width follows from the aspect ratio
    it("passes its aspect ratio to the stylesheet", () => {
        const image = renderEntry();

        expect(image.style.getPropertyValue("--entry-image-ratio")).toBe("1.5");
    });
});
