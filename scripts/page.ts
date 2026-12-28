// The demo's page, made from demo/index.html and the family's shared head, header, footer and language chooser (family-template.mjs). The Pages build (site.ts) writes it
// into site/, and the dev server serves the same files, so the tests play the page that is published.
import { readFileSync } from "node:fs";
import { WORDS } from "./page-words.ts";
import { pageCreditsHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { FAMILY_SCRIPT, familyFooter, familyHead, familyHeader, familyUnreviewed, withFamilyTabs } from "@johnmorrisdotca/kazoku-ui/family-template";

const id = "hako-devices";
const { credits } = JSON.parse(readFileSync(new URL("../docs/site.json", import.meta.url), "utf8")) as {
  credits: { en: string; ja: string; href: string };
};
const cards = "cards/";
const LINKS = [
  { href: "embed.html", say: "pageEmbed" },
  { href: "machines.json", say: "pageList" },
  { href: "docs/index.html", say: "pageDocs" },
];

export function familyFrame(prefix = "", links = LINKS) {
  return {
    header: familyHeader({ id, links }),
    footer: familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href, cards: prefix + cards }),
    note: familyUnreviewed({ id }),
  };
}

/** The page's text with the family's blocks put in where its comments say. */
export function renderIndex(): string {
  const html = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
  const { header, footer, note } = familyFrame();
  const page = html
    .replace("<!--family:head-->", familyHead({ id, title: pageTitle({ name: WORDS.en.pageName, what: WORDS.en.pageWhat }), description: WORDS.en.pitch }))
    .replace("<!--family:header-->", header)
    .replace("<!--family:unreviewed-->", note)
    .replace("<!--family:footer-->", footer)
    .replace("<!--family:scripts js/demo.js-->", `<script src="family-boot.js"></script>\n    <script type="module" src="kazoku-parts.js"></script>\n    <script type="module" src="js/demo.js"></script>`);
  return withFamilyTabs(page, {
    id,
    cards,
    own: [
      { id: "builder", en: WORDS.en.navBuild, ja: WORDS.ja.navBuild },
      { id: "lineup", en: WORDS.en.navScale, ja: WORDS.ja.navScale },
      { id: "screen", en: WORDS.en.navScreen, ja: WORDS.ja.navScreen },
    ],
  });
}

/** The embed page with its small credit line. */
export function renderEmbed(): string {
  return readFileSync(new URL("../demo/embed.html", import.meta.url), "utf8").replace(
    "<!--frame:credits-->",
    pageCreditsHtml({ en: WORDS.en.embedCredit, ja: WORDS.ja.embedCredit }, { embed: true, href: credits.href }).replace("<kazoku-page-credits", '<kazoku-page-credits theme="dark"'),
  );
}

/** The classic script that defines familyLanguage and fills the header. An external file, so the page's script policy stays 'self'. */
export function familyBoot(): string {
  return `${FAMILY_SCRIPT}
familyLanguage({
  id: ${JSON.stringify(id)},
  words: ${JSON.stringify(WORDS)},
  onChange(lang) {
    const other = document.querySelector('link[hreflang="' + lang + '"]');
    if (other) location.assign(other.href);
  }
});
`;
}
