import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { CONTACT_FORM_IDS } from "./forms";

function tsxFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : tsxFiles(path);
    return entry.name.endsWith(".tsx") && !/\.(test|spec)\.tsx$/.test(entry.name) ? [path] : [];
  });
}

describe("CONTACT_FORM_IDS", () => {
  it("matches every literal form ID used by ContactForm", () => {
    const root = process.cwd();
    const files = ["app", "components"].flatMap((directory) => tsxFiles(join(root, directory)));
    const actual = files.flatMap((path) => {
      const source = ts.createSourceFile(path, readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const ids: string[] = [];
      let uses = 0;
      function visit(node: ts.Node) {
        if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.tagName.getText(source) === "ContactForm") {
          uses++;
          const attribute = node.attributes.properties.find((property) => ts.isJsxAttribute(property) && ts.isIdentifier(property.name) && property.name.text === "formId");
          if (attribute && ts.isJsxAttribute(attribute) && attribute.initializer && ts.isStringLiteral(attribute.initializer)) {
            ids.push(attribute.initializer.text);
          }
        }
        ts.forEachChild(node, visit);
      }
      visit(source);
      expect(ids.length, `${relative(root, path)}: every <ContactForm> needs a literal formId`).toBe(uses);
      return ids;
    });
    expect([...CONTACT_FORM_IDS].sort()).toEqual([...new Set(actual)].sort());
  });
});
