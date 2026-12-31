// The device on show: the one large view, the only one in the gallery that draws in 3D, with its name, colours, options, facts and the code to copy beside it.
import { deviceByKey, meshOf, PARTS, type StyleName } from "../src/index.ts";
import { deviceToParams, EMBED_KINDS, embedCode, type DeviceOptions, type EmbedKind } from "../src/embed.ts";
import { HakoDevice } from "../src/element.ts";
import { hasSticker, openingsOf, placesOf, pressingOf, WIRES } from "../src/moving.ts";
import { hasRoundCells } from "../src/round-cells.ts";
import { datesOf, FACETS, tagsOf, yearOf } from "../src/tags.ts";
import { qrMatrix } from "@johnmorrisdotca/kazoku-ui/print";
import { applyParams, createAddressState } from "@johnmorrisdotca/kazoku-ui/address-state";
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import type { EmbedPanelElement } from "@johnmorrisdotca/kazoku-ui/embed-panel/element";
import type { ViewControlsElement } from "@johnmorrisdotca/kazoku-ui/view-controls/element";
import { colourRow } from "./colour-row.ts";
import { byId, el, siteRoot } from "./dom.ts";
import { japanese, t } from "./words.ts";
import { type Item, itemPath, realSize, YEAR_LABELS } from "./gallery-model.ts";

const address = createAddressState({ defaults: { look: "3d", fireflies: "off", ground: "on", turned: "off", wire: "on", cells: "duracell", sticker: "art", large: "off" } });
/** The tags already said by the size, ports and parts rows. */
const SAID = new Set<string>(["ports", "parts"]);

export function createStage(startStyle: () => string) {
  const hero = byId<HakoDevice>("hero");
  const bar = byId<HTMLElement>("view-bar") as ViewControlsElement;
  const nameNode = byId("device-name");
  const statusNode = byId("device-status");
  const coloursRow = byId("device-colours");
  const optionsBox = byId("device-options");
  const facts = byId("device-facts");
  const panel = byId<EmbedPanelElement>("embed-panel");
  const viewNote = byId("view-note");
  let current: Item | null = null;
  /** The colour the row was drawn for, as the address names it. */
  let colourNow: string | null = null;

  // The large view: the device over the whole window, to press its keys. Escape or the same button goes back.
  const largeButton = byId<HTMLButtonElement>("device-large");
  const section = largeButton.closest("section") as HTMLElement;
  const large = () => address.get("large") === "on";
  function applyLarge() {
    section.classList.toggle("is-large", large());
    largeButton.setAttribute("aria-pressed", String(large()));
    largeButton.title = largeButton.ariaLabel = t(large() ? "Close" : "Large view");
  }
  const setLarge = (on: boolean) => {
    address.set("large", on ? "on" : "off");
    applyLarge();
    largeButton.focus();
  };
  largeButton.addEventListener("click", () => setLarge(!large()));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && large() && pressingOf(current?.key ?? "")?.typed?.Escape === undefined) setLarge(false);
  });

  const look = () => address.get("look") as "3d" | "drawing";
  const flag = (name: string) => address.get(name) === "on";
  /** Whether the machine on show has a wire that can be left out. */
  const wired = () => current?.status === "built" && Object.hasOwn(WIRES, current.key);
  const battery = () => current?.status === "built" && !current.part && hasRoundCells(placesOf(current.key));
  /** Whether it carries a label that can be plain or taken off. */
  const stickered = () => current?.status === "built" && !current.part && hasSticker(current.key);
  /** What the reader can press on the machine on show: its keys, and its lid. */
  const keyed = () => current?.status === "built" && !current.part && pressingOf(current.key) !== undefined;
  const lidded = () => current?.status === "built" && !current.part && Object.keys(openingsOf(current.key)).length > 0;
  /** Sound is on until the reader turns it off, and that is remembered from visit to visit. */
  const sound = () => (localStorage.getItem("hako-sound") === "off" ? "off" : "on");
  const drawingStyle = (): StyleName | null => {
    const style = startStyle();
    return style === "thick" ? "thick" : null;
  };

  /** What the code to copy says: what is on the screen. A drawing is the drawn machine's own, and a machine with none says so. */
  function optionsNow(forDrawing: boolean): DeviceOptions {
    const item = current;
    if (item?.status === "planned") return { key: item.key };
    // the key on the view: a colour with its own drawing changes it
    const key = hero.getAttribute("key") ?? item?.key ?? "";
    const options: DeviceOptions = item?.part ? { part: item.part.id } : { key: forDrawing ? (meshOf(key) ?? key) : key };
    const style = drawingStyle();
    if (style) options.drawingStyle = style;
    if (look() === "drawing") options.mode = "drawing";
    if (flag("fireflies")) options.fireflies = true;
    if (!flag("ground")) options.noGround = true;
    if (flag("turned")) options.flipped = true;
    if (battery() && address.get("cells") !== "duracell") options.cells = address.get("cells") as string;
    if (wired() && !flag("wire")) options.wire = "none";
    if (stickered() && address.get("sticker") !== "art") options.sticker = address.get("sticker") as string;
    return options;
  }
  const asKind = (kind: string): EmbedKind => ((EMBED_KINDS as readonly string[]).includes(kind) ? (kind as EmbedKind) : "element");
  const labelPanel = () => {
    panel.labels = { data: t("Data") };
    panel.note = t("Copy the code for the machine on the screen. The embed page is for a site that cannot run script.");
  };
  labelPanel();
  panel.docsHref = new URL("docs/", siteRoot).href;
  panel.generate = ({ kind }) => {
    const one = asKind(kind);
    return embedCode(optionsNow(one === "svg" || one === "data" || one === "module"), one);
  };
  function drawEmbed() {
    const query = deviceToParams(optionsNow(false)).toString();
    panel.openHref = new URL(`embed.html?${query}`, siteRoot).href;
    panel.update();
  }

  // The family's view controls turn, tip, zoom and move it; the device follows, and another device keeps the view.
  bar.addEventListener("kazoku-viewchange", (event) => hero.drive((event as CustomEvent).detail));
  // the flat drawing cannot turn
  const flat = () => bar.setAttribute("flat", "");
  hero.addEventListener("hako-fallback", flat);
  hero.addEventListener("hako-planned", flat);
  hero.addEventListener("hako-ready", () => bar.removeAttribute("flat"));

  function applyAttributes() {
    const set = (name: string, on: boolean, value = "") => (on ? hero.setAttribute(name, value) : hero.removeAttribute(name));
    const style = drawingStyle();
    set("drawing-style", style !== null, style ?? "");
    set("mode", look() === "drawing", "drawing");
    set("fireflies", flag("fireflies"));
    set("no-ground", !flag("ground"));
    set("flipped", flag("turned"));
    set("cells", battery() && address.get("cells") !== "duracell", address.get("cells") as string);
    set("wire", wired() && !flag("wire"), "none");
    set("sticker", stickered() && address.get("sticker") !== "art", address.get("sticker") as string);
    // what can be pressed is built to move; a lid the reader has opened, or a key that is down, is left as it is
    if (!keyed() || !hero.hasAttribute("pressed")) set("pressed", keyed());
    if (!lidded() || !hero.hasAttribute("open")) set("open", lidded(), "0");
    set("sound", (keyed() || lidded()) && sound() === "on");
    if (look() === "drawing") flat();
  }

  // ----------------------------------------------------------- the options
  function choiceRow(label: string, choices: readonly [string, string][], now: string, testid: string, pick: (value: string) => void) {
    const row = el("div", { className: "option-row" }, el("span", { className: "option-label", textContent: t(label) }));
    const buttons = el("div", { className: "fam-seg" });
    buttons.setAttribute("role", "group");
    buttons.setAttribute("aria-label", t(label));
    for (const [value, words] of choices) {
      const button = el("button", { type: "button", textContent: t(words) });
      button.dataset.testid = `${testid}-${value}`;
      button.setAttribute("aria-pressed", String(value === now));
      button.addEventListener("click", () => {
        pick(value);
        if (!button.isConnected) optionsBox.querySelector<HTMLButtonElement>(`[data-testid="${button.dataset.testid}"]`)?.focus({ preventScroll: true });
      });
      buttons.append(button);
    }
    row.append(buttons);
    return row;
  }
  const change = (name: string, value: string) => {
    address.set(name, value);
    applyAttributes();
    drawOptions();
    drawEmbed();
  };
  function drawOptions() {
    optionsBox.replaceChildren();
    if (!current || current.status !== "built") return;
    const onOff: readonly [string, string][] = [
      ["on", "On"],
      ["off", "Off"],
    ];
    optionsBox.append(
      choiceRow(
        "Show as",
        [
          ["3d", "3D"],
          ["drawing", "Drawing"],
        ],
        look(),
        "option-look",
        (value) => change("look", value),
      ),
      choiceRow("Fireflies", onOff, address.get("fireflies") as string, "option-fireflies", (value) => change("fireflies", value)),
      choiceRow("Ground", onOff, address.get("ground") as string, "option-ground", (value) => change("ground", value)),
      choiceRow(
        "Turned round",
        [
          ["off", "No"],
          ["on", "Yes"],
        ],
        address.get("turned") as string,
        "option-turned",
        (value) => change("turned", value),
      ),
    );
    if (wired()) optionsBox.append(choiceRow("Wire", onOff, address.get("wire") as string, "option-wire", (value) => change("wire", value)));
    if (battery()) {
      optionsBox.append(choiceRow("Battery", [
        ["duracell", "Duracell"], ["energizer", "Energizer"], ["plain", "Plain"],
      ], address.get("cells") as string, "option-cells", (value) => change("cells", value)));
    }
    if (stickered())
      optionsBox.append(
        choiceRow(
          "Label",
          [
            ["art", "Picture"],
            ["plain", "Plain"],
            ["none", "None"],
          ],
          address.get("sticker") as string,
          "option-sticker",
          (value) => change("sticker", value),
        ),
      );
    if (keyed() || lidded())
      optionsBox.append(
        choiceRow("Sound", onOff, sound(), "option-sound", (value) => {
          localStorage.setItem("hako-sound", value);
          applyAttributes();
          drawOptions();
        }),
      );
  }
  /** A colour changes the machine on the screen, so it is a step for Back, and the address keeps it for a reload. */
  function pickColour(name: string) {
    address.flush();
    history.pushState(history.state, "", `${location.pathname}${applyParams(location.search, { colour: name })}${location.hash}`);
    colourNow = name;
  }
  function drawColours(item: Item) {
    colourNow = address.get("colour");
    coloursRow.hidden = item.part !== null;
    hero.removeAttribute("body-colour");
    if (!item.part) hero.setAttribute("key", item.key);
    coloursRow.replaceChildren(...(item.part ? [] : [colourRow(hero, item.key, colourNow, pickColour)]));
  }
  const code = byId<HTMLAnchorElement>("device-code");
  function drawCode(item: Item) {
    const url = new URL(itemPath(item), siteRoot).href;
    code.setAttribute("aria-label", t(`The permanent page of ${t(item.name)}`));
    if (code.href === url) return;
    const matrix = qrMatrix(url);
    const side = matrix.length + 8;
    let path = "";
    matrix.forEach((row, y) => {
      row.forEach((dark, x) => {
        if (dark) path += `M${x} ${y}h1v1h-1z`;
      });
    });
    code.innerHTML = `<svg viewBox="-4 -4 ${side} ${side}" aria-hidden="true" shape-rendering="crispEdges"><path d="${path}"/></svg>`;
    code.href = url;
    code.hidden = false;
  }
  function drawFacts(item: Item) {
    drawCode(item);
    const name = t(item.name);
    const model = / \([^()]{1,12}\)$/.exec(name)?.[0] ?? "";
    nameNode.title = name;
    nameNode.replaceChildren(name.slice(0, name.length - model.length), model && el("small", { textContent: model }));
    nameNode.classList.toggle("long", name.length - model.length > 26);
    const maker = item.part ? null : tagsOf(item.key).maker?.[0];
    byId("device-maker").textContent = maker && maker !== "Generic" ? t(maker) : "—";
    byId("device-year").textContent = String(item.part ? "—" : yearOf(item.key) ?? "—");
    byId("device-size").textContent = realSize(item)?.join(" × ") ?? "—";
    facts.replaceChildren();
    const fact = (term: string, value: string) => {
      const dt = el("dt", { textContent: t(term) });
      const dd = el("dd", { textContent: t(value) });
      dd.dataset.fact = term;
      facts.append(dt, dd);
    };
    if (item.part) {
      fact("Id", item.part.id);
      fact("Real size", `${item.part.size[0]} by ${item.part.size[1]} by ${item.part.size[2]} mm`);
      return;
    }
    fact("Key", item.key);
    const mesh = meshOf(item.key);
    const drawn = mesh ? deviceByKey(mesh) : undefined;
    if (mesh && mesh !== item.key && drawn) fact("Drawn as", drawn.name);
    if (drawn) {
      fact("Real size", drawn.size ? `${drawn.size[0]} by ${drawn.size[1]} by ${drawn.size[2]} mm` : "No real size: a stand-in");
      fact("Ports", drawn.ports.map((port) => (japanese() ? `${t(port.kind)}×${port.count}` : `${port.count} ${port.kind}`)).join(japanese() ? "、" : ", ") || "None");
      const parts = Object.entries(drawn.parts).filter(([word]) => word !== "base").map(([word, value]) => `${japanese() ? t(word[0].toUpperCase() + word.slice(1)) : word}: ${typeof value === "string" && Object.hasOwn(PARTS, value) ? t(PARTS[value].name) : String(value)}`);
      if (parts.length) fact("Parts", parts.join(japanese() ? "、" : ", "));
    }
    const dates = datesOf(item.key);
    for (const [field, value] of Object.entries(dates)) {
      if (value) fact(YEAR_LABELS[field as keyof typeof YEAR_LABELS], value);
    }
    const tags = tagsOf(item.key);
    for (const { id, title } of FACETS) {
      if (id === "discontinued" && dates.discontinued) continue;
      const values = tags[id];
      if (!SAID.has(id) && values?.length) fact(title, values.map(t).join(japanese() ? "、" : ", "));
    }
  }

  new MutationObserver(drawEmbed).observe(hero, { attributes: true, attributeFilter: ["key"] });
  applyAttributes();
  applyLarge();
  return {
    show(item: Item) {
      current = item;
      if (item.part) {
        hero.removeAttribute("key");
        hero.setAttribute("part", item.part.id);
      } else hero.removeAttribute("part");
      statusNode.textContent = item.status === "planned" ? t("Coming soon") : "";
      statusNode.hidden = item.status !== "planned";
      viewNote.hidden = item.status === "planned";
      applyAttributes();
      drawColours(item);
      drawOptions();
      drawFacts(item);
      drawEmbed();
    },
    onStyle() {
      applyAttributes();
      drawEmbed();
    },
    /** Writes everything again in the page's language. */
    relabel() {
      labelPanel();
      applyLarge();
      if (!current) return;
      statusNode.textContent = current.status === "planned" ? t("Coming soon") : "";
      drawColours(current);
      drawOptions();
      drawFacts(current);
      drawEmbed();
    },
    /** Reads the address again after Back or Forward. */
    sync() {
      applyLarge();
      applyAttributes();
      drawOptions();
      if (current && address.get("colour") !== colourNow) drawColours(current);
      drawEmbed();
    },
  };
}
