// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FullPageData } from "./FullPageData";
import { buildSiteKnowledge } from "../../scripts/knowledge";

function renderCertificationsEntry() {
    const experience = new FullPageData().getSectionDataArray().find((section) => section.id === "experience");
    const certifications = experience?.bodyTextSections.find((entry) => entry.id === "experience-certifications");
    render(<>{certifications?.body}</>);
}

describe("the Certifications & Education entry", () => {
    afterEach(cleanup);

    it.each([
        ["Microsoft Certified: DevOps Engineer Expert", "https://learn.microsoft.com/api/credentials/share/en-us/JT-6036/FC962156931EAE4C?sharingId"],
        ["Microsoft Certified: Azure Administrator Associate", "https://learn.microsoft.com/api/credentials/share/en-us/JT-6036/A944A16E30EDC092?sharingId"],
    ])("links %s to its Microsoft Learn credential", (name, url) => {
        renderCertificationsEntry();

        expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(url);
    });

    it("gives the assistant the certification names without the credential URLs", () => {
        const { siteMd } = buildSiteKnowledge();

        expect(siteMd).toContain("- Microsoft Certified: DevOps Engineer Expert (2026)");
        expect(siteMd).toContain("- Microsoft Certified: Azure Administrator Associate (2026)");
        expect(siteMd).not.toContain("learn.microsoft.com");
    });
});
