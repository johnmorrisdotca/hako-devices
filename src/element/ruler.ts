import { type HakoLanguage, hakoSay } from "../strings.ts";

/** A ruler in millimetres at `unit` pixels a millimetre, a tick every 10 mm and a number at every 50 mm or more. */
export function rulerSvg(mm: number, unit: number, language: HakoLanguage): SVGSVGElement {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const width = mm * unit;
  svg.setAttribute("class", "ruler");
  svg.setAttribute("part", "ruler");
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", "26");
  svg.setAttribute("viewBox", `0 0 ${width} 26`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", hakoSay(language, "ruler", { mm }));
  const add = (name: string, attrs: Record<string, string | number>, text?: string) => {
    const node = document.createElementNS(ns, name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    if (text) node.textContent = text;
    svg.appendChild(node);
  };
  add("line", { x1: 0, y1: 1, x2: width, y2: 1 });
  const step = mm <= 200 ? 10 : mm <= 600 ? 50 : 100;
  // a number needs about 36 pixels of room
  const label = [50, 100, 200, 500, 1000].find((value) => value % step === 0 && value * unit >= 36) ?? 1000;
  for (let at = 0; at <= mm; at += step) {
    const big = at % label === 0;
    add("line", { x1: at * unit, y1: 1, x2: at * unit, y2: big ? 9 : 5 });
    if (big && at < mm) add("text", { x: at * unit, y: 22, "text-anchor": at === 0 ? "start" : "middle" }, String(at));
  }
  add("line", { x1: width, y1: 1, x2: width, y2: 9 });
  add("text", { x: width + 6, y: 12 }, `${mm} mm`);
  return svg;
}
