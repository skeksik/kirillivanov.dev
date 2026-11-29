import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { languages, routes } from "../src/i18n/routes";

function pageFile(path: string): string {
  const trimmed = path.replace(/^\/|\/$/g, "");
  return trimmed === "" ? "src/pages/index.astro" : `src/pages/${trimmed}/index.astro`;
}

function flatPageFile(path: string): string {
  return `src/pages/${path.replace(/^\/|\/$/g, "")}.astro`;
}

describe("routes", () => {
  for (const [key, paths] of Object.entries(routes)) {
    for (const lang of languages) {
      const path = paths[lang];

      it(`${key} (${lang}) is a directory-style URL in the right language`, () => {
        expect(path.startsWith("/")).toBe(true);
        expect(path.endsWith("/")).toBe(true);
        if (lang === "sv") expect(path.startsWith("/sv/")).toBe(true);
        else expect(path.startsWith("/sv/")).toBe(false);
      });

      it(`${key} (${lang}) has a page file`, () => {
        expect(existsSync(pageFile(path)) || existsSync(flatPageFile(path))).toBe(true);
      });
    }
  }

  it("has no duplicate paths", () => {
    const all = Object.values(routes).flatMap((p) => Object.values(p));
    expect(new Set(all).size).toBe(all.length);
  });
});
