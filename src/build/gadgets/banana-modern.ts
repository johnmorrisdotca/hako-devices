import { circle, type Gadget, place, roundRect, sheet, solid } from "../solid.ts";
import { aerial, chips, coils, ir, key, leds, marks, pcb, posts, rows, traces } from "./banana-parts.ts";
import { at, ethernet, jack, slot, usb } from "./sbc-connectors.ts";
import { can, detail, part, printBox } from "./sbc-parts.ts";
import { layer } from "./flat-shell.ts";

function modern(five: boolean) {
  const w = five ? 85 : 92;
  const d = five ? 56 : 60;
  const hole = five ? 61.5 : 67;
  const { pieces, top, back } = pcb(five ? "pcb-azure" : "pcb-petrol", w, d, 3,
    [[3.5, 3.5], [3.5, d - 3.5], [hole, 3.5], [hole, d - 3.5]],
    [[five ? 32 : 33, d - 3.4, 20, 2], [w - 18.5, d - 4.2, 3, 1, 90],
      ...(five ? [] : [[65.5, 50, 2, 2] as const])]);
  pieces.push(
    ...usb(top, w + 4, d - 9.5, 90, five), ...usb(top, w + 4, d - 28, 90, five),
    ...ethernet(top, w + 3.5, 8.5, 90), ...slot(top, "usb-c", 11.5, -1.7),
    ...slot(top, "hdmi", five ? 31.5 : 35, -2.2), ...jack(top, "audio", five ? 53.5 : 58, -3.4, 0),
    ...key(top, "reset", five ? 20 : 22, -1, 0), ...key(top, five ? "sw3" : "power", five ? 45 : 49, -1, 0),
    ...leds(top, 1.3, 8.5, 2, true),
    ...marks(top, [["1", 5, d - 6], ["40", hole - 2, d - 7.5], ["GND", w - 22, d - 1.8],
      ["RXD", w - 22, d - 4.2], ["TXD", w - 22, d - 6.6], ["USB", w - 8, d - 1],
      ["RST", five ? 20 : 22, 4], [five ? "SW3" : "PWR", five ? 45 : 49, 4],
      ["USB", 11.5, 7.3], ["HDMI", five ? 31.5 : 35, 10.6], ["A/V", five ? 53.5 : 58, 11.5]]),
    ...slot(back, "micro-sd", w - 0.5, d / 2, 90),
    posts(back, 6, d - 14), posts(back, 6, d - 32.5), posts(back, 9, 5),
    ...rows(back, [[18, d - 13, 8], [26, d - 16, 7], [19, d - 25, 6], [18, 17, 9], [29, 9, 7],
      [43, 13, 8], [49, 23, 8], [59, 36, 7], [66, 10, 5], [75, d - 12, 6]]),
    traces(back, 22, 29, 17, 6), traces(back, 40, 22, 17, -9),
  );
  return { pieces, top, back };
}

export function bananaM4(): Gadget {
  const { pieces, top, back } = modern(false);
  const selector = at(back, 89.5, 14);
  const groove = roundRect(1.65, 4.8, 0.22, 1);
  pieces.push(
    ...slot(top, "m2", 12.5, 41), ...aerial(top, 1.8, 18.5),
    ...key(top, "uboot", 49, 50), ...key(top, "install", 56, 50),
    ...chips(top, [[39, 32.5, 17, 17], [23, 31, 12, 14], [59.5, 35, 15, 10], [59.5, 22, 15, 10],
      [7, 31, 8, 8], [70, 37, 3, 3]]),
    ...marks(top, [["BOOT", 49, 46], ["INSTALL", 56, 46], ["POE", 66, 44], ["OTG", 12, 9.5]]),
    ...rows(top, [[5, 37, 7], [14, 22, 8], [24, 17, 8], [30, 13, 8], [45, 14, 5],
      [66, 43, 5], [70, 18, 6, true], [28, 49, 7]]),
    traces(top, 26, 40, 16, 6), traces(top, 47, 31, 17, -12),
    ...chips(back, [[66, 45, 8, 8], [52, 18, 6, 6], [70, 18, 5, 5]]),
    ...coils(back, [[57, 6], [64, 6]]), ...marks(back, [["BOOT", 83, 16, 90]]),
    solid("plastic-white", layer(roundRect(3, 6.8, 0.42, 1), 0, 1.5, [groove], [0, 0.2]), selector, {
      line: layer(roundRect(3, 6.8, 0), 0, 1.5),
    }),
    sheet("hole", groove, selector, { lift: 0.05, ...detail }),
    part(selector.clone().multiply(place(0, 0.8, 0, -90)), "plastic-grey", [0, -1.1, 1.4, 1.5], 1.6, -0.8, 0.3, {
      press: { names: ["boot-select"], travel: 1.6 },
    }),
    solid("gold", layer(circle(3, 12), 0, 2.6, [circle(1.25, 10)], [0, 0.2]), at(top, 12, 14.5), {
      line: layer(circle(3, 8), 0, 2.6, [circle(1.25, 8)]),
    }),
  );
  return { pieces };
}

export function bananaM5(): Gadget {
  const { pieces, top, back } = modern(true);
  pieces.push(
    ...key(top, "sw1", 13, 13.5), ...key(top, "sw4", 48.3, 46), ir(top, 3.4, 13.2),
    ...chips(top, [[10.5, 31.5, 12, 14], [25.5, 32.5, 14.5, 14.5], [45, 32.5, 10, 15],
      [56.8, 36, 9, 9], [58.5, 18.5, 5, 5]]),
    ...can(top, [62.5, 26, 3.4, 2.7], 0.9), printBox(top, [10.5, 31.5, 13, 16]),
    ...marks(top, [["SW1", 18, 13.5], ["SW4", 53, 46], ["IR", 3, 17], ["PWR", 3, 7, 90]]),
    ...rows(top, [[2, 46, 9], [4, 43, 8], [4, 21.5, 9], [20, 21.5, 7], [30, 14, 8],
      [51, 43, 8], [61, 32, 7, true], [50, 20, 6], [40, 9, 6]]),
    traces(top, 18, 27, 19, -6), traces(top, 34, 37, 15, 6), traces(top, 40, 24, 17, -8),
    ...coils(back, [[30, 45], [63, 42], [76, 42], [51, 14], [72, 13]]),
    ...chips(back, [[28, 26, 6, 4], [42, 9, 3, 3], [54, 38, 4, 4]]),
    ...can(back, [66, 35, 3, 2.5], 0.9),
    ...rows(back, [[23, 34, 6], [36, 37, 8], [53, 30, 6], [57, 46, 7], [60, 8, 6]]),
    traces(back, 26, 35, 16, 6), traces(back, 39, 31, 17, -8),
  );
  return { pieces };
}
