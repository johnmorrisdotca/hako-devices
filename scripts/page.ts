// The demo's page, made from demo/index.html and the family's shared head, header, footer and language chooser (family-template.mjs). The Pages build (site.ts) writes it
// into site/, and the dev server serves the same files, so the tests play the page that is published.
import { readFileSync } from "node:fs";
import { SKINS, WORDS } from "./page-words.ts";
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
  const settings = prefix ? [] : [{
    say: "skin",
    html: `<div class="fam-seg" id="skin-picker" role="group" data-say-label="skin">${SKINS.map(({ id, en, ja }) =>
      `<button type="button" data-look="${id}" data-text-en="${en}" data-text-ja="${ja}">${en}</button>`).join("")}</div>`,
  }];
  return {
    header: familyHeader({ id, links, settings }),
    footer: familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href, cards: prefix + cards }),
    note: familyUnreviewed({ id }),
  };
}

export const homeTitle = pageTitle({ name: WORDS.en.pageName, what: WORDS.en.pageWhat });

/** The page's text with the family's blocks put in where its comments say. */
export function renderIndex(head = familyHead({ id, title: homeTitle, description: WORDS.en.pitch })): string {
  const html = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
  const { header, footer, note } = familyFrame();
  const page = html
    .replace("<!--family:head-->", head)
    .replace("<!--family:header-->", header
      .replace('data-say="pitch"', 'data-say="shortPitch"')
      // A skin sets its own colours, so this page has no light and dark.
      .replace(/<div class="fam-menu-row"><span[^>]*data-say="menu_theme"><\/span>.*<\/div>/, ""))
    .replace("<!--skins-->", SKINS.map(({ id }) => `<link rel="stylesheet" href="skins/${id}.css" />`).join("\n    "))
    .replace("<!--device-code-->", '<a id="device-code" hidden></a>')
    .replace("<!--family:unreviewed-->", note)
    .replace("<!--family:footer-->", footer)
    .replace("<!--family:scripts js/demo.js-->", `<script type="module" src="kazoku-parts.js"></script>\n    <script type="module" src="js/demo.js"></script>`);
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
  return `function startFamily() {
${FAMILY_SCRIPT}
familyLanguage({
  id: ${JSON.stringify(id)},
  words: ${JSON.stringify(WORDS)},
  onChange(lang) {
    const other = document.querySelector('link[hreflang="' + lang + '"]');
    if (other) location.assign(other.href);
  }
});
}
if (document.currentScript.hasAttribute("data-demo")) {
  const skins = ${JSON.stringify(SKINS.map(({ id }) => id))};
  const key = "${id}.skin";
  const root = document.documentElement;
  function applySkin(name) {
    const skin = skins.includes(name) ? name : skins[0];
    root.dataset.skin = skin;
    for (const button of document.querySelectorAll("#skin-picker button")) {
      button.setAttribute("aria-pressed", String(button.dataset.look === skin));
    }
    const url = new URL(location.href);
    if (url.searchParams.get("skin") === (skin === skins[0] ? null : skin)) return;
    if (skin === skins[0]) url.searchParams.delete("skin");
    else url.searchParams.set("skin", skin);
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  }
  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Storage is optional. */ }
  applySkin(new URLSearchParams(location.search).get("skin") ?? saved);
  window.addEventListener("popstate", () => applySkin(new URLSearchParams(location.search).get("skin")));
  document.addEventListener("readystatechange", () => {
    const picker = document.getElementById("skin-picker");
    for (const button of picker.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.look === root.dataset.skin));
      button.addEventListener("click", () => {
        applySkin(button.dataset.look);
        try { localStorage.setItem(key, root.dataset.skin); } catch { /* The address still works. */ }
      });
    }
    document.querySelector(".fam-menu-pages").append(document.querySelector("header .name"));
    for (const part of document.querySelectorAll("kazoku-menu, kazoku-language-picker")) part.setAttribute("theme", "light");
    startFamily();
  }, { once: true });
} else {
  startFamily();
}
`;
}
