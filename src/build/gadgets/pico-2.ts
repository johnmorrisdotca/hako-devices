import { type Gadget, type Piece, place, type Point, roundRect, solid } from "../solid.ts";
import type { Face } from "./sbc-connectors.ts";
import { layer, plate } from "./flat-shell.ts";
import { board, can, castellations, chip, detail, part, type Part, passives, pitch, printBox, silk, socket, tracks } from "./sbc-parts.ts";

const gpio = [
  "GP0", "GP1", "GND", "GP2", "GP3", "GP4", "GP5", "GND", "GP6", "GP7",
  "GP8", "GP9", "GND", "GP10", "GP11", "GP12", "GP13", "GND", "GP14", "GP15",
];
const power = [
  "VBUS", "VSYS", "GND", "3V3_EN", "3V3", "ADC_VREF", "GP28_A2", "AGND", "GP27_A1", "GP26_A0",
  "RUN", "GP22", "GND", "GP21", "GP20", "GP19", "GP18", "GND", "GP17", "GP16",
];

export function picoBoard(wireless: boolean) {
  const [w, d, t] = [51, 21, 1.2];
  const pins = pitch(1.37, 20, 2.54);
  const lower = castellations(0, 0, 0, pins, t);
  const upper = castellations(w, d, 180, pins, t);
  const debug = castellations(0, d, 270, pitch(7.96, 3, 2.54), t);
  const outline: Point[] = [
    [0.3, 0], ...lower.outline, [w - 0.3, 0], [w, 0.3], [w, d - 0.3], [w - 0.3, d],
    ...upper.outline, [0.3, d], [0, d - 0.3], ...(wireless ? [] : debug.outline), [0, 0.3],
  ];
  const { pieces, top, back } = board(wireless ? "pcb-forest" : "pcb-teal", w, d, t, outline, [
    ...lower.holes, ...upper.holes,
    ...(wireless ? pitch(4.85, 3, 2.54).map(y => [19.85, y, 0.5, 0.88] as const) : debug.holes),
    [1.95, 4.85, 1.05, 1.75], [1.95, 16.15, 1.05, 1.75],
    [49.05, 4.85, 1.05, 1.75], [49.05, 16.15, 1.05, 1.75],
  ], plate(0, 0, w, d, 0.3, 1));
  const underside = back.clone().multiply(place(w, d, 0, 0, 0, 180));
  pieces.push(lower.gold(top), upper.gold(top));
  if (!wireless) pieces.push(debug.gold(top));

  const usb = top.clone().multiply(place(52.35, 10.5, 1.35, 90, 90, 0));
  pieces.push(...socket(usb, "micro-usb"), printBox(top, [47.9, 10.5, 5.9, 8.3]), silk(top, "USB", 44.9, 10.5, 0.8, -90));
  for (const y of [8.15, 12.85]) {
    pieces.push(
      part(top, "alu-dark", [50.6, y, 1.1, 0.65], 0.1, 2.7, 0.12, detail),
      part(top, "steel", [47.4, y, 0.7, 1.15], 0.12, 2.7, 0.12, detail),
      part(underside, "steel", [49.5, y, 1.5, 0.8], 0.12, 0, 0.3, detail),
      part(underside, "steel", [46.4, y, 1.5, 0.8], 0.12, 0, 0.3, detail),
    );
  }
  for (const y of pitch(9.2, 5, 0.65)) pieces.push(part(top, "alu", [45.35, y, 0.8, 0.3], 0.17, 0, 0.06, detail));

  const key = top.clone().multiply(place(39.55, 14.15, 0));
  const bezel = roundRect(4.3, 3.45, 0.35, 2);
  const well = roundRect(3.55, 2.65, 1.2, 3);
  pieces.push(
    part(key, "plastic-black", [0, 0, 4.45, 3.6], 0.38, 0, 0.3, detail),
    solid("steel", layer(bezel, 0.38, 1.1, [well], [0, 0.12]), key, { line: layer(roundRect(4.3, 3.45, 0), 0, 1.1) }),
    solid("plastic-white", layer(roundRect(3.15, 2.25, 1.05, 3), 0.62, 1.85, [], [0, 0.3]), key, {
      press: { names: ["bootsel"], travel: 0.2 }, line: layer(roundRect(3.15, 2.25, 0.8, 1), 0.62, 1.85),
    }),
    silk(top, "BOOTSEL", 39.55, 16.75, 0.9, wireless ? 0 : -90),
    silk(top, "LED", 44.65, 16.15, 0.72, -90),
    part(top, "plastic-white", [46.2, 16.15, 0.85, 1.7], 0.65, 0, 0.15, detail),
    part(top, "contact-gold", [43.5, 16.1, 1.5, 1.5], 0.07, 0, 0.65, detail),
    part(top, "steel", [43.5, 16.1, 1.1, 1.1], 0.07, 0.07, 0.48, detail),
    ...chip(top, [25.55, 10.5, 7, 7], 0.95),
  );
  return { pieces, top, underside };
}

export function picoPinNames(pieces: Piece[], underside: Face, wireless: boolean) {
  const labels = wireless ? pitch(49.63, 20, -2.54) : [46.55, 45.45, 44.35, ...pitch(41.7, 14, -2.54), 6.45, 5.35, 4.25];
  for (const [i, x] of labels.entries()) {
    pieces.push(silk(underside, gpio[i], x, 3.95, 0.88, -90), silk(underside, power[i], x, 17.05, 0.88, -90));
  }
}

export function picoTwo(): Gadget {
  const { pieces, top, underside } = picoBoard(false);
  pieces.push(
    ...chip(top, [32.15, 14.65, 3.1, 1.95], 0.85),
    ...chip(top, [40.4, 7.65, 2.55, 2.55], 0.85),
    part(top, "plastic-char", [40.4, 4.65, 2.7, 2.4], 1.45),
    part(top, "chip", [44.75, 4.75, 3.2, 1.65], 0.95),
    part(top, "chip", [32.15, 8.55, 1.8, 2.1], 0.8, 0, 0.2, detail),
    ...can(top, [18.5, 13.1, 2.65, 3.4], 0.85),
    printBox(top, [18.5, 13.1, 3.2, 4.2]),
    printBox(top, [40.4, 4.65, 3.15, 2.9]),
    silk(top, "DEBUG", 3.9, 10.5, 0.8, -90),
    part(top, "contact-gold", [6.4, 4.45, 1.25, 1.25], 0.07, 0, 0.55, detail),
  );

  const pass: Part[] = [
    [37.85, 7.65, 1.55, 2.2], [42.95, 7.65, 1.55, 2.2], [30.3, 8.55, 0.65, 1.2],
    [29.25, 15.2, 0.65, 1.15], [20.8, 12.9, 0.8, 1.2], [17.8, 11, 0.65, 0.9],
    ...pitch(29.6, 4, 1.3).map((x): Part => [x, 4.1, 0.65, 1.1]),
    ...pitch(30.15, 3, 1.25).map((x): Part => [x, 6.1, 0.65, 0.9]),
    ...pitch(22.6, 4, 1.5).map((x): Part => [x, 5.8, 0.7, 0.95]),
    ...pitch(31, 3, 1.1).map((x): Part => [x, 16.35, 0.8, 0.45]),
  ];
  pieces.push(...passives(top, pass), tracks(top, [
    ...pitch(0, 4, 0.35).map((v): Point[] => [[22, 11.6 + v], [20.4 - v, 11.6 + v], [16.4 - v, 15.6 + v], [8, 15.6 + v], [4.8, 18.8 + v]]),
    ...pitch(0, 4, 0.35).map((v): Point[] => [[22, 8.8 - v], [20.4 - v, 8.8 - v], [16.4 - v, 4.8 - v], [8, 4.8 - v], [5.5, 2.3 - v]]),
    ...pitch(0, 4, 0.35).map((v): Point[] => [[27.5 + v, 14], [31 + v, 17.5], [39, 17.5], [41, 19.5]]),
    [[29, 10.2], [40, 10.2], [42, 10.5], [45.3, 10.5]], [[29, 10.75], [40, 10.75], [42, 11.1], [45.3, 11.1]],
  ]));

  const tests: Part[] = [[46.3, 10.5, 1.45, 1.45], [49.65, 9.5, 1.55, 1.55], [49.65, 11.5, 1.55, 1.55],
    [42.85, 8, 1.45, 1.45], [40.35, 8, 1.45, 1.45], [37.85, 8, 1.45, 1.45], [30.55, 11.5, 1.55, 1.55]];
  for (const [i, pad] of tests.entries()) {
    pieces.push(part(underside, "contact-gold", pad, 0.06, 0, 0.23, detail));
    if (i < 6) pieces.push(silk(underside, `TP${i + 1}`, pad[0] - 1.55, pad[1], 0.72, -90));
  }
  picoPinNames(pieces, underside, false);
  for (const [i, word] of ["SWCLK", "GND", "SWDIO"].entries()) {
    pieces.push(silk(underside, word, 4.25, 7.96 + i * 2.54, 0.85));
  }
  pieces.push(tracks(underside, [
    [[46.3, 10.5], [43, 10.5], [42, 11.5], [30.55, 11.5]], [[42.85, 8], [38, 8], [36, 9.5], [31, 9.5], [27, 11.5], [25, 11.5]],
    [[33, 19.5], [33, 15.5], [30, 12.5], [27, 12.5], [25, 10.5], [23, 10.5]], [[28, 19.5], [28, 15.5], [26, 13.5], [24, 13.5]],
  ]));
  return { pieces };
}
