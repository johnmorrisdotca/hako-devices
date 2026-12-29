import { circle, type Gadget, place, type Point, sheet } from "../solid.ts";
import { aerial, coils, marks, rows, traces } from "./banana-parts.ts";
import { leads } from "./board-components.ts";
import { fingers, lid } from "./compute-modules.ts";
import { plate } from "./flat-shell.ts";
import { batch, board, can, chip, detail, part, pitch, printBox, silk } from "./sbc-parts.ts";

export function cmOne(): Gadget {
  const w = 67.6;
  const edge = (x: number, side: number): Point[] => [
    [x, 3.2], [x + 0.85 * side, 3.6], [x + 0.85 * side, 10.9], [x, 11.4],
    ...pitch(0, 9, Math.PI / 8).map((a): Point => [x + side * 2.05 * Math.sin(a), 20.05 - 2.05 * Math.cos(a)]),
  ];
  const outline: Point[] = [
    [0.35, 0], [15.4, 0],
    ...pitch(0, 7, Math.PI / 6).map((a): Point => [16.3 - 0.9 * Math.cos(a), 3.1 + 0.9 * Math.sin(a)]),
    [17.2, 0], [w - 0.35, 0], [w, 0.35], ...edge(w, -1),
    [w, 29.6], [w - 0.4, 30], [0.4, 30], [0, 29.6], ...edge(0, 1).reverse(), [0, 0.35],
  ];
  const { pieces, top, back } = board("pcb-emerald", w, 30, 1.2, outline, [
    [3.1, 27.1, 1.3, 2.35], [64.5, 27.1, 1.3, 2.35],
    [1.95, 6, 0.62, 0.95], [65.65, 6, 0.62, 0.95],
  ], outline, 0.12);
  const contacts = [...pitch(2.05, 22, 0.6), ...pitch(18.35, 78, 0.6)];
  pieces.push(
    fingers(top, contacts), fingers(back, contacts.map(x => w - x).reverse()),
    ...chip(top, [16.5, 18.55, 11.3, 11.3], 1.15),
    ...chip(top, [41.1, 18.55, 14.2, 14.2], 1.7, 2),
    printBox(top, [16.5, 18.55, 13.2, 13.2]), printBox(top, [41.1, 18.55, 15.5, 15.5]),
    ...marks(top, [["U2", 9.8, 25.5], ["U1", 35.3, 26.6], ["GND", 56.45, 26.5, 90],
      ["VDAC", 57.2, 8.8, 90], ["TRST_N", 62, 23.1], ["TDI", 61, 21.5], ["TDO", 61, 19.9],
      ["TMS", 61, 18.3], ["TCK", 61, 16.7], ["GND", 61, 15.1]]),
    ...rows(top, [[39.1, 5.65, 4], [50, 11, 2, true], [52, 17.5, 5, true], [32, 17.4, 2]]),
    ...tracesForModule(top),
  );
  const pads = [1, 3, 2, 5, 7, 9, 10, 6, 8, 11].map((number, i) => {
    const y = 28.6 - i * 1.63;
    const x = i < 3 ? 52.1 : 56.6;
    if (i < 3) pieces.push(silk(top, ["VBAT", "1V8", "3V3"][i], x - 2, y, 0.7));
    pieces.push(silk(top, "TP" + number, x + 2.1, y, 0.65));
    return sheet("contact-gold", circle(0.6, 8), place(x, y), { lift: 0.02 });
  });
  pieces.push(batch("contact-gold", pads, top));
  for (const [x, y] of [[43.7, 27.65], [43.7, 29.1], [59.5, 6.1], [62.6, 6.1], [59.5, 11.45], [62.6, 11.45]]) {
    pieces.push(part(top, "smd", [x, y, 1.9, y > 25 ? 1.25 : 3.2], 1.05, 0, 0.23, detail));
  }
  return { pieces };
}

function tracesForModule(top: ReturnType<typeof place>) {
  return [
    traces(top, 6.5, 8.7, 25.5, 5.6, 7), traces(top, 20.5, 21.3, 13, 2.7, 6),
    traces(top, 24, 5.6, 9, 6.6, 5), traces(top, 48.3, 15, 9, -8.5, 5),
  ];
}

export function cmFive(): Gadget {
  const { pieces, top } = board("pcb-mint", 55, 40, 1.2, plate(0, 0, 55, 40, 2.5), [
    [3.5, 3.5, 1.4, 2.9], [3.5, 36.5, 1.4, 2.9], [51.5, 3.5, 1.4, 2.9], [51.5, 36.5, 1.4, 2.9],
  ], plate(0, 0, 55, 40, 2.5, 2), 0.13);
  pieces.push(
    ...lid(top, 30.9, 17.6, 17.3, "lid-pearl", 2.3),
    ...chip(top, [29.25, 33.1, 14.3, 12.4], 1.15),
    ...chip(top, [47.7, 23.05, 12.3, 13.8], 1.22, 2),
    ...leads(top, [47.6, 10.4, 7.9, 7.9], 14, 0.5, 1),
    ...chip(top, [8.45, 10.1, 6.1, 6.1], 1.05),
    ...can(top, [13.55, 28.1, 11.4, 15.2], 1.85, "lid-silver"),
    ...aerial(top, 2.65, 30.8),
    printBox(top, [13.55, 28.1, 12.3, 16]), printBox(top, [30.9, 17.6, 18.7, 18.7]),
    ...coils(top, [[5.1, 16.3], [9.7, 16.3], [14.3, 16.3]]),
    ...rows(top, [[3.2, 8.4, 4, true], [6.9, 4.4, 5], [13.1, 7.5, 5, true], [16.8, 10.6, 4, true],
      [18.8, 32, 5, true], [42, 32.1, 5], [42, 34.2, 5], [42, 36.3, 5], [47.3, 4.8, 3]]),
    traces(top, 19.35, 23, 5.5, -6, 5), traces(top, 36.1, 24.6, 6, 4, 4),
    traces(top, 32.5, 9, 8, -4, 4),
  );
  for (const [x, y] of [[9, 37.95], [18.5, 12.6], [48.5, 32.2]]) {
    pieces.push(part(top, "alu-dark", [x, y, 2.8, 2.8], 0.06, 0, 1.3, detail),
      sheet("contact-gold", circle(0.94, 10, x, y), top, { lift: 0.07, ...detail }));
  }
  return { pieces };
}
