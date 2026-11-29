// Post-build checks on the generated site: every page has a language, title, description and one h1,
// every internal link points at a file that exists, and no page contains emoji.
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const emoji = /\p{Emoji_Presentation}|\p{Extended_Pictographic}️/u;
const errors = [];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function resolveTarget(url) {
  const clean = decodeURI(url.split(/[?#]/)[0]);
  const target = join(dist, clean);
  if (clean.endsWith("/")) return exists(join(target, "index.html"));
  return exists(target);
}

const files = await walk(dist);
const pages = files.filter((f) => f.endsWith(".html"));
if (pages.length === 0) errors.push("no HTML pages in dist/");

for (const file of pages) {
  const name = relative(dist, file).split(sep).join("/");
  const html = await readFile(file, "utf8");
  const fail = (msg) => errors.push(`${name}: ${msg}`);

  if (!/<html[^>]*\slang="(en|sv)"/.test(html)) fail("missing or unknown <html lang>");
  if (!/<title>[^<]+<\/title>/.test(html)) fail("missing <title>");
  if (!/<meta name="description" content="[^"]+"/.test(html)) fail("missing meta description");
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(`expected one <h1>, found ${h1s.length}`);

  const text = html
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<script[\s\S]*?<\/script>/g, "");
  if (emoji.test(text)) fail("contains emoji");
  const body = text.replace(/[\s\S]*<body[^>]*>/, "");
  for (const [glued] of body.matchAll(/[^\s>]{1,20}<a\s|<\/a>[\p{L}\p{N}]{1,20}/gu)) {
    fail(`text runs into a link without a space: ${glued}`);
  }

  for (const [, url] of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    if (url.startsWith("//")) continue;
    if (!(await resolveTarget(url))) fail(`broken internal link ${url}`);
  }
  for (const [, set] of html.matchAll(/\ssrcset="([^"]*)"/g)) {
    for (const candidate of set.split(",")) {
      const url = candidate.trim().split(/\s+/)[0];
      if (url.startsWith("/") && !(await resolveTarget(url))) fail(`broken srcset entry ${url}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`check-dist: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`check-dist: ${pages.length} pages OK`);
