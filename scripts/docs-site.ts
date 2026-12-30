import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { DOCS_CSS, DOCS_WORDS, escapeHtml, guidesOf, packageOf, renderMarkdown } from "@johnmorrisdotca/kazoku-ui/docs-site";
import { familyHead } from "@johnmorrisdotca/kazoku-ui/family-template";
import { familyFrame } from "./page.ts";
import { WORDS } from "./page-words.ts";

type Guide = { slug: string; lang: "en" | "ja"; title: string; body: string };

function resolveLink(href: string) {
  const repo = "https://github.com/johnmorrisdotca/hako-devices";
  if (href.startsWith("api:")) return `${repo}/search?q=${encodeURIComponent(href.slice(4))}`;
  const file = href.replace(/^(?:\.\.\/)+/, "");
  if (["NOTICE.md", "CHANGELOG.md", "LICENSES/MIT.txt", "data/wishlist.json"].includes(file)) return `${repo}/blob/main/${file}`;
  return href.replace(/\.md(?=#|$)/, ".html");
}

// The demo publishes the written guides and the existing article addresses alongside the drawings.
export function renderDocs(root: string, site: string) {
  const folder = join(root, "docs");
  const out = join(site, "docs");
  const guides = guidesOf(packageOf(root)) as Guide[];
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "docs.css"), DOCS_CSS);

  function page(path: string, lang: "en" | "ja", title: string, body: string, twin?: string) {
    const prefix = "../".repeat(path.split("/").length);
    const { header, footer, note } = familyFrame(prefix, [
      { href: prefix + "index.html", say: "pageDemo" },
      { href: prefix + "docs/index.html", say: "pageDocs" },
    ]);
    const head = familyHead({ id: "hako-devices", title: title + " · " + WORDS[lang].pageName, description: WORDS[lang].pitch });
    const otherLang = lang === "en" ? "ja" : "en";
    const alternate = twin ? `<link rel="alternate" hreflang="${otherLang}" href="${twin}?lang=${otherLang}" />` : "";
    const file = join(out, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `<!doctype html>
<html lang="${lang}">
<head>
  ${head}
  ${alternate}
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'self'; form-action 'none'" />
  <link rel="stylesheet" href="${prefix}family.css" />
  <link rel="stylesheet" href="${prefix}docs/docs.css" />
  <link rel="icon" type="image/png" href="${prefix}icon.png" />
</head>
<body>
  <a class="docs-skip" href="#content">${DOCS_WORDS[lang].skip}</a>
  <div class="docs-page">
    ${header}
    ${note}
    <main id="content" class="docs-content" lang="${lang}">${body}</main>
    ${footer}
  </div>
  <script src="${prefix}family-boot.js"></script>
  <script type="module" src="${prefix}kazoku-parts.js"></script>
</body>
</html>
`);
  }

  const guidePath = (lang: string, slug: string) => `${lang === "ja" ? "ja/" : ""}guides/${slug}.html`;
  const guideList = (lang: "en" | "ja") => {
    const links = guides.filter((guide) => guide.lang === lang).map(({ slug, title }) => `<li><a href="guides/${slug}.html">${escapeHtml(title)}</a></li>`);
    return `<h2>${DOCS_WORDS[lang].guides}</h2><ul>${links.join("")}</ul>`;
  };
  const articles = readdirSync(folder).filter((name) => name.endsWith(".md")).sort();
  for (const name of articles) {
    const source = readFileSync(join(folder, name), "utf8");
    const title = /^# (.+)$/m.exec(source)?.[1] ?? name;
    const body = renderMarkdown(source, { headingOffset: 1, resolve: resolveLink });
    const home = name === "index.md";
    page(name.replace(/\.md$/, ".html"), "en", title, body + (home ? guideList("en") : ""), home ? "ja/index.html" : undefined);
  }
  page("ja/index.html", "ja", WORDS.ja.pageDocs, guideList("ja"), "../index.html");

  for (const { lang, slug, title, body } of guides) {
    const path = guidePath(lang, slug);
    const twin = posix.relative(posix.dirname(path), guidePath(lang === "ja" ? "en" : "ja", slug));
    page(path, lang, title, `<h2>${escapeHtml(title)}</h2>${renderMarkdown(body, { resolve: resolveLink, headingOffset: 1 })}`, twin);
  }
}
