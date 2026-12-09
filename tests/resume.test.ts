import { describe, expect, it } from "vitest";
import { isValidResumePdfHeader, normalizeResumeProfessionalData, safeResumeDocumentTitle } from "@/lib/cms/resume";

describe("résumé input validation", () => {
  it("requires the PDF signature prefix and rejects HTML renamed as PDF", () => {
    expect(isValidResumePdfHeader(new TextEncoder().encode("%PDF-1.7"))).toBe(true);
    expect(isValidResumePdfHeader(new TextEncoder().encode("%PDFx"))).toBe(false);
    expect(isValidResumePdfHeader(new TextEncoder().encode("<html"))).toBe(false);
  });

  it("keeps professional links on HTTP(S) or valid mailto schemes", () => {
    const data = normalizeResumeProfessionalData({
      links: [
        { id: "a", label: "Portfolio", url: "https://example.com/profile", visible: true },
        { id: "b", label: "Unsafe", url: "javascript:alert(1)", visible: true },
        { id: "c", label: "Email", url: "mailto:person@example.com", visible: true },
        { id: "d", label: "Credential URL", url: "https://user:pass@example.com", visible: true },
      ],
    });
    expect(data.links.map((item) => item.url)).toEqual([
      "https://example.com/profile",
      "",
      "mailto:person@example.com",
      "",
    ]);
  });

  it("bounds text and caps administrator-managed collections", () => {
    const data = normalizeResumeProfessionalData({
      experience: Array.from({ length: 80 }, (_, index) => ({ id: String(index), role: "x" })),
    });
    expect(data.experience).toHaveLength(50);
    expect(safeResumeDocumentTitle(`  My\nRésumé  `)).toBe("MyRésumé");
  });
});
