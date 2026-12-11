// What goes into the figure of a device element: the drawing as markup, and the box a real-scale drawing hangs from.
import { type ArtMetrics, realPlacement } from "../scale.ts";
import { languageOf } from "./attributes.ts";
import { rulerSvg } from "./ruler.ts";

export function placeInline(picture: HTMLElement, svg: string, label: string): void {
  // the HTML parser: an XML one may answer with a viewer's own styled page, which a strict policy refuses
  const template = document.createElement("template");
  template.innerHTML = svg;
  const node = template.content.firstElementChild;
  if (!node) return;
  node.setAttribute("role", "img");
  node.setAttribute("aria-label", label);
  const wrap = document.createElement("div");
  wrap.className = "drawing";
  wrap.setAttribute("part", "drawing");
  wrap.appendChild(node);
  picture.appendChild(wrap);
}

/** At real scale the host is the device's own box, and the whole picture hangs from it, so machines side by side share a baseline. */
export function applyReal(host: HTMLElement, frame: HTMLElement, picture: HTMLElement, metrics: ArtMetrics, unit: number): void {
  const place = realPlacement(metrics, unit);
  frame.style.width = `${place.width}px`;
  frame.style.height = `${place.height}px`;
  picture.style.left = `${place.left}px`;
  picture.style.top = `${place.top}px`;
  picture.style.width = `${place.pictureWidth}px`;
  picture.style.height = `${place.pictureHeight}px`;
  host.dataset.mmPerUnit = String(metrics.mmPerUnit);
  host.dataset.widthPx = place.width.toFixed(1);
  host.dataset.heightPx = place.height.toFixed(1);
  if (host.hasAttribute("ruler") && host.shadowRoot) {
    const asked = Number(host.getAttribute("ruler"));
    const mm = asked > 0 ? asked : Math.max(10, Math.round(place.width / unit / 10) * 10);
    host.shadowRoot.appendChild(rulerSvg(mm, unit, languageOf(host)));
  }
}
