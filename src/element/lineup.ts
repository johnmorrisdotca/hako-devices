// `<hako-lineup>`: machines side by side at true relative size.
import { deviceByKey } from "../catalogue.ts";
import { parseUnit } from "../scale.ts";
import { STYLE_NAMES } from "../styles.ts";
import { languageOf } from "./attributes.ts";
import { rulerSvg } from "./ruler.ts";
import { HTMLBase } from "./support.ts";

const LINEUP_CSS = `
:host { display: block; }
.row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: var(--hako-lineup-gap, 28px 24px); padding: 12px 2px; overflow: clip; }
.item { flex: none; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; max-width: 100%; }
.name { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; font-size: 0.8rem; line-height: 1.2; height: 2.4em; opacity: 0.85; width: 9rem; overflow: hidden; }
.item hako-device { max-width: 100%; }
.ruler { display: block; margin-top: 0.75rem; overflow: visible; }
.ruler line { stroke: currentColor; stroke-width: 1; vector-effect: non-scaling-stroke; opacity: 0.7; }
.ruler text { fill: currentColor; font: 11px system-ui, sans-serif; opacity: 0.8; }
`;

let lineupSheet: CSSStyleSheet | null = null;

/**
 * Machines side by side at true relative size on one shared baseline: `<hako-lineup keys="pi-zero,pi5,nas-2bay" unit="1.5px/mm" ruler labels>`. What does not fit wraps onto
 * another row on the same scale, so nothing is ever out of sight.
 *
 * @example
 * ```ts
 * import { HakoLineup } from "@johnmorrisdotca/hako-devices/element";
 * console.log(HakoLineup.observedAttributes.join()); // keys,unit,style,drawing-style,assets,mode,ruler,labels
 * ```
 */
export class HakoLineup extends HTMLBase {
  static readonly observedAttributes = ["keys", "unit", "style", "drawing-style", "assets", "mode", "ruler", "labels"];

  connectedCallback(): void {
    if (!this.shadowRoot) {
      const root = this.attachShadow({ mode: "open" });
      try {
        if (!lineupSheet) {
          lineupSheet = new CSSStyleSheet();
          lineupSheet.replaceSync(LINEUP_CSS);
        }
        root.adoptedStyleSheets = [lineupSheet];
      } catch {
        const style = document.createElement("style");
        style.textContent = LINEUP_CSS;
        root.appendChild(style);
      }
    }
    this.render();
  }

  attributeChangedCallback(name: string, before: string | null, after: string | null): void {
    if (before !== after && this.shadowRoot) this.render();
  }

  private render(): void {
    const root = this.shadowRoot;
    if (!root) return;
    for (const child of [...root.childNodes]) child.remove();
    const row = document.createElement("div");
    row.className = "row";
    row.setAttribute("part", "row");
    const unit = parseUnit(this.getAttribute("unit"));
    const keys = (this.getAttribute("keys") ?? "")
      .split(",")
      .map((key) => key.trim())
      .filter(Boolean);
    for (const key of keys) {
      const item = document.createElement("div");
      item.className = "item";
      const device = document.createElement("hako-device");
      device.setAttribute("key", key);
      device.setAttribute("scale", "real");
      device.setAttribute("unit", String(unit));
      device.setAttribute("mode", this.getAttribute("mode") ?? "drawing");
      for (const name of ["assets", "drawing-style"]) {
        const value = this.getAttribute(name);
        if (value) device.setAttribute(name, value);
      }
      const style = this.getAttribute("style");
      if (style && (STYLE_NAMES as string[]).includes(style)) device.setAttribute("drawing-style", style);
      item.appendChild(device);
      if (this.hasAttribute("labels")) {
        const name = document.createElement("div");
        name.className = "name";
        name.setAttribute("part", "name");
        name.textContent = deviceByKey(key)?.name ?? key;
        name.title = name.textContent;
        item.appendChild(name);
      }
      row.appendChild(item);
    }
    root.appendChild(row);
    if (this.hasAttribute("ruler")) {
      const raw = this.getAttribute("ruler");
      const mm = raw && Number(raw) > 0 ? Number(raw) : 200;
      root.appendChild(rulerSvg(mm, unit, languageOf(this)));
    }
  }
}
