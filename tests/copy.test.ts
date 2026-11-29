import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ai } from "../src/copy/ai";
import { contactPage } from "../src/copy/contact";
import { home } from "../src/copy/home";
import { work } from "../src/copy/work";
import { ui } from "../src/i18n/ui";

const copies = { ai, contactPage, home, work, ui };

// Same shape in both languages: same keys, same array lengths, no empty strings.
function compare(en: unknown, sv: unknown, path: string, problems: string[]): void {
  if (typeof en === "string" || typeof sv === "string") {
    if (typeof en !== "string" || typeof sv !== "string") problems.push(`${path}: type differs`);
    else if (en.trim() === "" || sv.trim() === "") problems.push(`${path}: empty string`);
    return;
  }
  if (Array.isArray(en) || Array.isArray(sv)) {
    if (!Array.isArray(en) || !Array.isArray(sv) || en.length !== sv.length) {
      problems.push(`${path}: array length differs`);
      return;
    }
    en.forEach((item, i) => compare(item, sv[i], `${path}[${i}]`, problems));
    return;
  }
  if (en && sv && typeof en === "object" && typeof sv === "object") {
    const keys = new Set([...Object.keys(en), ...Object.keys(sv)]);
    for (const key of keys) {
      compare(
        (en as Record<string, unknown>)[key],
        (sv as Record<string, unknown>)[key],
        `${path}.${key}`,
        problems,
      );
    }
  }
}

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? files(full) : [full];
  });
}

describe("copy", () => {
  for (const [name, copy] of Object.entries(copies)) {
    it(`${name} has matching English and Swedish text`, () => {
      const problems: string[] = [];
      compare(copy.en, copy.sv, name, problems);
      expect(problems).toEqual([]);
    });
  }

  it("has no emoji anywhere in the source", () => {
    const emoji = /\p{Emoji_Presentation}|\p{Extended_Pictographic}️/u;
    const offenders = files("src")
      .filter((f) => /\.(astro|ts|css|md)$/.test(f))
      .filter((f) => emoji.test(readFileSync(f, "utf8")));
    expect(offenders).toEqual([]);
  });
});
