import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CONTACT_FORM_IDS } from "./forms";

function pageFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return pageFiles(path);
    return entry.name === "page.tsx" ? [path] : [];
  });
}

describe("CONTACT_FORM_IDS", () => {
  it("lists the active form and gives every listed form a page", () => {
    const actual = pageFiles(join(process.cwd(), "app")).flatMap((path) => {
      const source = readFileSync(path, "utf8");
      return [...source.matchAll(/<ContactForm\b[\s\S]*?formId="([^"]+)"/g)].map((match) => match[1]);
    });
    expect(CONTACT_FORM_IDS).toContain("mobius-contact");
    for (const id of CONTACT_FORM_IDS) expect(actual).toContain(id);
  });
});
