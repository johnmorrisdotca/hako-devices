// The gallery uses permanent paths for devices and parts. The other views use the shared tabs.
import { deviceByKey } from "../src/index.ts";
import { HakoDevice, setAssetBase } from "../src/element.ts";
import "@johnmorrisdotca/kazoku-ui/view-controls/define";
import { createBuilder } from "./builder.ts";
import { byId, el, siteRoot } from "./dom.ts";
import { createGallery } from "./gallery.ts";
import { FEATURED, itemAtPath, itemById, itemPath } from "./gallery-model.ts";
import { createStage } from "./stage.ts";
import { t } from "./words.ts";

// Keep assets rooted at the site as history moves. With no base, inline SVG fragments
// (including gradients, clips and <use>) always refer to the current document.
setAssetBase(new URL("assets/", siteRoot).href);
for (const node of document.querySelectorAll('link[href], a[href]:not([href^="#"]), img[src], script[src]')) {
  const attr = node.hasAttribute("href") ? "href" : "src";
  const path = node.getAttribute(attr)!;
  if (!path.startsWith("docs/")) {
    const url = new URL(path, siteRoot);
    if (url.href !== path) node.setAttribute(attr, url.href);
  }
}
const guides = document.querySelectorAll('a[href^="docs/"]');
document.querySelector("base")?.remove();

// ------------------------------------------------------------- the gallery and the device on show
let gallery: ReturnType<typeof createGallery> | null = null;
const stage = createStage(() => gallery?.style() ?? new URLSearchParams(location.search).get("style") ?? "thin");
const deviceTabs = [...byId("device-tabs").querySelectorAll("button")];
function openDeviceTab(tab: HTMLButtonElement) {
  if (tab.getAttribute("aria-selected") === "true") return;
  for (const button of deviceTabs) {
    const on = button === tab;
    button.setAttribute("aria-selected", String(on));
    button.tabIndex = on ? 0 : -1;
    byId(button.getAttribute("aria-controls")!).hidden = !on;
  }
  if (tab.id === "device-tab-choose") gallery?.reveal();
}
byId("use-drawing").addEventListener("click", () => {
  const code = byId<HTMLButtonElement>("device-tab-code");
  openDeviceTab(code);
  code.focus();
  byId("device-page-code").scrollIntoView({ block: "nearest" });
});
deviceTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => openDeviceTab(tab));
  tab.addEventListener("keydown", (event) => {
    const last = deviceTabs.length - 1;
    const next = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last };
    if (!Object.hasOwn(next, event.key)) return;
    event.preventDefault();
    const target = deviceTabs[next[event.key as keyof typeof next]];
    target.focus();
    openDeviceTab(target);
  });
});
gallery = createGallery({
  onChoose: () => {
    sync(true);
    (byId("hero").closest(".hero") ?? byId("hero")).scrollIntoView({ block: "nearest" });
  },
  onStyle: () => stage.onStyle(),
});
const choose = () => openDeviceTab(byId("device-tab-choose"));
byId("gallery-search").addEventListener("input", choose);
byId("filter-bar").addEventListener("click", (event) => {
  if ((event.target as Element).closest("button")) choose();
});
byId("year-row").addEventListener("input", choose);

// ------------------------------------------------------------- the builder
const builder = createBuilder();
// a saved parts list or a device's address opens on the device's look, unless the address is also in the middle of choosing
const choosing = () => new URLSearchParams(location.search).has("pane");
const linkedParts = builder.linked && !choosing();

// ------------------------------------------------------------- the lineup
const lineup = byId("lineup-view");
const lineupKeys = byId<HTMLInputElement>("lineup-keys");
const lineupUnit = byId<HTMLSelectElement>("lineup-unit");
lineupKeys.addEventListener("change", () => lineup.setAttribute("keys", lineupKeys.value));
lineupUnit.addEventListener("change", () => lineup.setAttribute("unit", lineupUnit.value));

// ------------------------------------------------------------- a live screen
const screenHolder = byId("screen-holder");
const screenDevice = new HakoDevice();
screenDevice.id = "screen-device";
screenDevice.setAttribute("key", "pi4-pitft");
screenDevice.setAttribute("spin", "off");
screenDevice.dataset.testid = "screen-device";
const screenPick = byId<HTMLSelectElement>("screen-pick");
for (const key of ["pi4-pitft", "pi3b-oled", "pi4-epaper", "pi4-touch7", "macbook-air-13", "ipad-air", "iphone", "client-computer"]) {
  screenPick.append(el("option", { value: key, textContent: deviceByKey(key)?.name ?? key }));
}
const titleInput = byId<HTMLInputElement>("screen-title-input");
const lineInput = byId<HTMLInputElement>("screen-line-input");
function paintWords() {
  screenDevice.paintScreen({ title: titleInput.value, subtitle: t("Your words"), lines: [lineInput.value], status: "good", badge: "OK", buttons: [t("One"), t("Two")] });
}
// the two lines the page starts with follow its language, until someone types their own
function startWords() {
  for (const input of [titleInput, lineInput]) if (input.value === input.defaultValue || input.value === input.dataset.said) input.value = input.dataset.said = t(input.defaultValue);
}
startWords();
paintWords();
titleInput.addEventListener("input", paintWords);
lineInput.addEventListener("input", paintWords);
screenPick.addEventListener("change", () => screenDevice.setAttribute("key", screenPick.value));
byId("screen-canvas").addEventListener("click", () => {
  screenDevice.paintScreen((ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#14304f");
    g.addColorStop(1, "#6cd0ff");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    ctx.font = `700 ${Math.round(h / 6)}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(titleInput.value, w / 2, h / 2);
  });
});
byId<HTMLFormElement>("screen-form").addEventListener("submit", (event) => event.preventDefault());

// ------------------------------------------------------------- which view, which device
const tabs = document.querySelector<HTMLElement>("[data-family-tabs] > [role=tablist]")!;
let shown = "";
let chosen = "";
const homeTitle = document.querySelector("main")!.dataset.homeTitle ?? document.title;
const tabLinks = tabs.querySelectorAll<HTMLAnchorElement>('[role="tab"]');
function linkTab(tab: HTMLAnchorElement) {
  const panel = tab.getAttribute("aria-controls");
  const path = panel === "browse" ? chosen : "";
  const url = new URL(path, siteRoot);
  url.search = location.search;
  if (!path && panel) url.hash = panel;
  tab.href = url.href;
}
tabs.addEventListener("click", (event) => {
  const tab = (event.target as Element).closest<HTMLAnchorElement>('[role="tab"]');
  if (tab) linkTab(tab);
}, true);

function sync(fromPicker = false) {
  const item = itemAtPath(location.pathname.slice(siteRoot.pathname.length));
  const panel = tabs.querySelector('[aria-selected="true"]')?.getAttribute("aria-controls") ?? "browse";
  const view = panel === "browse" ? "gallery" : panel;
  document.body.dataset.view = view;
  // only the view on the screen has a live device, and leaving takes its WebGL context back; the large one stops by itself when it is out of sight
  builder.setOpen(view === "builder");
  if (view === "screen" && !screenDevice.isConnected) screenHolder.append(screenDevice);
  if (view !== "screen" && screenDevice.isConnected) screenDevice.remove();
  if (item) {
    if (item.id !== shown) {
      stage.show(item);
      if (!fromPicker) openDeviceTab(byId(choosing() ? "device-tab-choose" : item.part || item.status === "planned" ? "device-tab-facts" : "device-tab-look"));
    }
    shown = item.id;
    chosen = itemPath(item);
  } else if (!shown || view === "gallery") {
    // an address that names nothing is the page as it opens, so Back to it shows what it showed
    const first = itemById(FEATURED[0]);
    if (first && shown !== first.id) stage.show(first);
    shown = FEATURED[0];
    chosen = "";
    openDeviceTab(byId(linkedParts && !location.hash ? "device-tab-look" : "device-tab-choose"));
  }
  for (const tab of tabLinks) linkTab(tab);
  // The family's language picker switches relative guide links between docs/ and docs/ja/.
  for (const link of guides) {
    const path = link.getAttribute("href")!.replace("../../", "");
    link.setAttribute("href", item ? `../../${path}` : path);
  }
  document.title = item ? `${item.name} · Hako Devices 箱` : homeTitle;
  stage.sync();
  gallery?.sync(shown, item ? item.id : null);
}
document.addEventListener("family-tab", () => sync());
window.addEventListener("hashchange", () => sync());
window.addEventListener("popstate", () => sync());
sync();

// the header's chooser says the language on the page's own element
new MutationObserver(() => {
  gallery?.relabel();
  stage.relabel();
  builder.relabel();
  startWords();
  paintWords();
}).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

export {};
