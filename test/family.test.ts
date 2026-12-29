// What this package holds the same way as every package of the family: the shared template and the README writer, the one list of the family, and the README
// block written from it. This copy is the template of 2026-11-03 with Hako Devices added to the list (thirty-six packages, the geography group, a line in English and Japanese), and the README writer's number words reaching thirty-six. The other packages take the same files when they are next touched.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { renderIndex } from "../scripts/page.ts";

interface Template {
  FAMILY: { id: string; name: string; kana: string }[];
  FAMILY_GROUPS: { members: string[] }[];
  FAMILY_PITCH: Record<string, string>;
  FAMILY_NOT_ON_NPM: string[];
  FAMILY_TEMPLATE_VERSION: string;
  familyRepo(id: string): string;
  familyHeader(options: { id: string }): string;
}
interface Writer {
  familyBlockOf(readme: string): string | null;
  familyReadmeBlock(id: string): string;
}
const template = (await import("@johnmorrisdotca/kazoku-ui/family-template")) as Template;
const writer = (await import("@johnmorrisdotca/kazoku-ui/family-readme")) as Writer;

const read = (path: string) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const pkg = JSON.parse(read("package.json")) as { name: string };
const id = pkg.name.replace(/^@[^/]+\//, "");


test("it lists every package of the family, in order, each with its Japanese name and a line on it", () => {
  assert.deepEqual(
    template.FAMILY_GROUPS.flatMap((group) => group.members),
    template.FAMILY.map((one) => one.id),
  );
  for (const group of template.FAMILY_GROUPS) assert.deepEqual(group.members, [...group.members].sort());
  for (const one of template.FAMILY) {
    const slug = one.id === "michroma-jp" && one.name === "Microma JP" ? one.id : one.name.toLowerCase().replaceAll(" ", "-");
    assert.ok(one.id === slug || one.id.startsWith(`${slug}-`), one.id);
    assert.match(one.kana, /\S/, one.id);
    assert.match(template.FAMILY_PITCH[one.id] ?? "", /^(?:Japanese |[^A-Z.]).*[^.]$/, one.id);
  }
  assert.deepEqual(
    Object.keys(template.FAMILY_PITCH).sort(),
    template.FAMILY.map((one) => one.id).sort(),
  );
  assert.ok(template.FAMILY.some((one) => one.id === id));
});

test("this package is on npm: the header has the npm pill and Use it has the install line", () => {
  assert.ok(!template.FAMILY_NOT_ON_NPM.includes(id));
  assert.ok(template.familyHeader({ id }).includes(`https://www.npmjs.com/package/@johnmorrisdotca/${id}`));
  assert.ok(renderIndex().split('id="use"')[1].includes(`npm install @johnmorrisdotca/${id}`));
});

test("the demo page is made with the family's header and footer, with the kazoku-ui language picker and theme switch in the header", () => {
  const page = read("scripts/page.ts");
  for (const call of ["familyHead(", "familyHeader(", "familyFooter(", "withFamilyTabs(", "familyUnreviewed(", "FAMILY_SCRIPT"]) assert.ok(page.includes(call), call);
  const html = read("demo/index.html");
  for (const marker of ["family:head", "family:header", "family:tabs", "family:unreviewed", "family:footer", "family:scripts"]) assert.ok(html.includes(`<!--${marker}`), marker);
  const header = template.familyHeader({ id });
  assert.ok(header.includes("<kazoku-language-picker"));
  assert.ok(header.includes("<kazoku-theme-switch"));
});

test("the drawing tabs keep the device and its embed together and the footer credits the work once", () => {
  const html = renderIndex();
  assert.deepEqual([...html.matchAll(/class="fam-page" role="tabpanel" id="([^"]+)"/g)].map((match) => match[1]), ["browse", "builder", "lineup", "screen", "more", "use"]);
  const browse = html.slice(html.indexOf('id="browse"'), html.indexOf('id="builder"'));
  assert.deepEqual([...browse.matchAll(/role="tabpanel" id="device-page-([^"]+)"/g)].map((match) => match[1]), ["choose", "look", "facts", "code"]);
  assert.ok(browse.includes('id="hero"'));
  assert.ok(browse.includes('id="embed-panel"'));
  const { credits } = JSON.parse(read("docs/site.json"));
  const footer = html.slice(html.indexOf("<footer"));
  assert.equal(html.split(`data-text-en="${credits.en}"`).length, 2);
  assert.ok(footer.includes(`data-text-en="${credits.en}" data-text-ja="${credits.ja}">${credits.en}</p>`));
  assert.equal(html.split(credits.href).length, 2);
  assert.ok(footer.includes(credits.href));
});

test("the README's family is the block scripts/family-readme.mjs writes from the template, under a heading of its own, naming every package once", () => {
  const readme = read("README.md");
  const block = writer.familyBlockOf(readme);
  assert.notEqual(block, null, "README.md has no family markers");
  assert.equal(block, writer.familyReadmeBlock(id));
  assert.equal(readme.split("<!-- family:start").length - 1, 1);
  assert.match(readme, /\n#{2,3} The family \/ ファミリー\n+<!-- family:start/);
  for (const one of template.FAMILY) assert.equal((block ?? "").split(`](${template.familyRepo(one.id)})`).length - 1, 1, one.id);
});
