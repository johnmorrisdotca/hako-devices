// The demo's page, made from demo/index.html and the family's shared head, header, footer and language chooser (family-template.mjs). The Pages build (site.ts) writes it
// into site/, and the dev server serves the same files, so the tests play the page that is published.
import { readFileSync } from "node:fs";
import { WORDS } from "./page-words.ts";
import { pageCreditsHtml, pageHeaderHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { FAMILY_SCRIPT, familyFooter, familyHead, familyHeader, familyUnreviewed } from "@johnmorrisdotca/kazoku-ui/family-template";

const id = "hako-devices";
const NOTICE = "https://github.com/johnmorrisdotca/hako-devices/blob/main/NOTICE.md";
// What the page says it is (kazoku-ui's page-frame): the header line, the title and the description are these same words.
const FRAME_TEXTS = {
  en: { name: "Hako Devices 箱", what: "computers drawn from published sizes", description: "Line drawings and 3D views of computers, boards, hats, NAS boxes, tablets and more, as a web component, with a typed way to assemble machines from parts." },
  ja: { name: "箱 Hako Devices", what: "公開されている寸法で描いたコンピューター", description: "コンピューター、基板、HAT、NAS、タブレットなどを線画と3Dで表示するウェブコンポーネントです。型定義のあるAPIで、部品から機器を組み立てることもできます。" },
};
const LINKS = [
  { href: "docs/index.html", say: "pageDocs" },
  { href: "embed.html", say: "pageEmbed" },
  { href: "machines.json", say: "pageList" },
];

/** The page's text with the family's blocks put in where its comments say. */
export function renderIndex(): string {
  const html = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
  return html
    .replace("<!--family:head-->", familyHead({ id, title: pageTitle(FRAME_TEXTS.en), description: FRAME_TEXTS.en.description }))
    .replace("<!--family:header-->", familyHeader({ id, links: LINKS }).replace("</header>", `${pageHeaderHtml(FRAME_TEXTS, { meta: true }).replace("<kazoku-page-header", '<kazoku-page-header theme="dark"')}\n</header>`))
    .replace("<!--frame:header-->", "")
    .replace(
      "<!--frame:credits-->",
      pageCreditsHtml(
        {
          en: "The 3D models and drawings are this package's own (MIT). Sizes, specifications and colour names of real machines are from their makers' pages, Wikipedia (CC BY-SA 4.0) and other pages.",
          ja: "3Dモデルと線画はこのパッケージ独自のものです（MIT）。実際の機器の寸法、仕様、色の名前は、メーカーのページ、Wikipedia（CC BY-SA 4.0）などによります。",
        },
        { href: NOTICE },
      ).replace("<kazoku-page-credits", '<kazoku-page-credits theme="dark"'),
    )
    .replace("<!--family:unreviewed-->", familyUnreviewed({ id }))
    .replace("<!--family:footer-->", familyFooter({ id }))
    .replace("<!--family:scripts js/demo.js-->", `<script src="family-boot.js"></script>\n    <script type="module" src="kazoku-parts.js"></script>\n    <script type="module" src="js/demo.js"></script>`);
}

/** The embed page with its small credit line. */
export function renderEmbed(): string {
  return readFileSync(new URL("../demo/embed.html", import.meta.url), "utf8").replace(
    "<!--frame:credits-->",
    pageCreditsHtml({ en: "Drawn by Hako Devices (MIT)", ja: "描画：Hako Devices（MIT）" }, { embed: true, href: NOTICE }).replace("<kazoku-page-credits", '<kazoku-page-credits theme="dark"'),
  );
}

/** The classic script that defines familyLanguage and fills the header. An external file, so the page's script policy stays 'self'. */
export function familyBoot(): string {
  return `${FAMILY_SCRIPT}\nfamilyLanguage({ id: ${JSON.stringify(id)}, words: ${JSON.stringify(WORDS)} });\n`;
}
