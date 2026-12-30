import type { Material } from "../kit.ts";
import { circle, type Gadget, type Piece, place, roundRect, sheet, solid } from "../solid.ts";
import { chips, coils, cylinder, key, leds, marks, pcb, rows, traces } from "./banana-parts.ts";
import { layer } from "./flat-shell.ts";
import { at, ethernet, type Face, jack, microUsb, ribbon, slot, usb } from "./sbc-connectors.ts";
import { chip, detail, part, pitch, printBox } from "./sbc-parts.ts";
import { traced } from "./traced.ts";

/** Thin fins running left to right, one behind another. */
function fins(face: Face, [x, y, w, d]: readonly [number, number, number, number], from: number, to: number, count: number, mat: Material = "case-black") {
  return pitch(y - d / 2 + 0.6, count, (d - 1.2) / (count - 1)).map((v, i) =>
    solid(mat, layer(roundRect(w, 1.2, 0), from, to), at(face, x, v), i % 4 ? detail : {}));
}

const mounts = (face: Face, points: [number, number][]) => points.map(([x, y]) =>
  solid("plastic-black", layer(circle(2.6, 12), 0, 1.4, [circle(1.1, 8)], [0, 0.2]), at(face, x, y), detail));

export function odroidC4(): Gadget {
  const { pieces, top, back } = pcb("pcb-matte-red", 85, 56, 3, [[3.5, 3.5], [61.5, 3.5], [3.5, 52.5], [61.5, 52.5]], [[32.5, 52.5, 20, 2]]);
  pieces.push(
    ...jack(top, "dc", 7.5, -2, 0), ...microUsb(top, 22, -1, 0), ...slot(top, "hdmi", 39, -1.8),
    ...ethernet(top, 87.5, 10.5, 90), ...usb(top, 87.5, 29, 90, true), ...usb(top, 87.5, 47, 90, true),
    part(top, "plastic-black", [32, 30, 40, 32], 3, 1.2),
    ...fins(top, [32, 30, 40, 32], 4.2, 11, 11),
    ...[[14, 30], [50, 30]].map(([x, y]) => solid("plastic-char", layer(circle(2.2, 12), 0, 7), at(top, x, y))),
    ...chips(top, [[58, 17, 8, 8], [58, 39, 9, 9], [12, 45, 6, 6]]),
    part(top, "plastic-white", [2.4, 29, 4.4, 11], 6, 0, 0.3),
    ...key(top, "boot", 4, 45, -90), ...leds(top, 66, 3, 2),
    ...coils(top, [[14, 11], [22, 11]]), ...rows(top, [[30, 8, 7], [45, 8, 6], [56, 27, 5, true], [8, 20, 5]]),
    ...marks(top, [["ODROID-C4", 46, 45], ["HARDKERNEL", 18, 5.6]]),
    ...slot(back, "micro-sd", 6, 28, -90),
    ...chips(back, [[40, 28, 14, 14], [62, 28, 10, 13]]), traces(back, 20, 14, 20, 8),
  );
  return { pieces };
}

export function odroidH3(): Gadget {
  const { at: p, box } = traced(110, 110, [54, 39, 1215, 1200]);
  const { pieces, top, back } = pcb("pcb-matte-navy", 110, 110, 3, [p(89, 79), p(1181, 79), p(89, 1020), p(1181, 943)], [[...p(76, 275), 8, 2, 90]]);
  const stack = at(top, 0, 0, 13.6);
  pieces.push(
    ...jack(top, "dc", ...p(119, 1232), 0),
    ...[353, 635].flatMap(x => [...usb(top, ...p(x, 1280), 0, x > 400), ...ethernet(stack, ...p(x, 1280), 0)]),
    ...slot(top, "hdmi", ...p(887, 1248)), ...slot(at(top, 0, 0, 7.5), "hdmi", ...p(887, 1248)),
    part(top, "lid-silver", box(1092, 1005, 1238, 1262), 30, 0, 0.8),
    ...[1070, 1140, 1210].map(y => part(top, "plastic-black", [...p(1165, y + 45), 6, 6], 6, 30, 2.5)),
    part(top, "plastic-black", [...p(765, 560), 70, 68], 4, 3, 1),
    ...fins(top, [...p(765, 560), 70, 68], 7, 40, 17),
    part(top, "plastic-black", box(1140, 110, 1225, 315), 8), part(top, "plastic-black", box(1140, 320, 1225, 490), 8),
    part(top, "plastic-white", box(1150, 500, 1222, 645), 9), part(top, "plastic-white", box(1150, 650, 1222, 790), 9),
    part(top, "plastic-white", box(60, 470, 105, 590), 7),
    ...key(top, "power", ...p(188, 72)), ...key(top, "reset", ...p(313, 72)),
    ...coils(top, [p(224, 147), p(250, 442), p(250, 528), p(331, 623), p(104, 751), p(104, 886), p(1030, 770)]),
    ...chip(top, box(1000, 330, 1100, 440), 1.2), ...chips(top, [box(1030, 140, 1095, 225), box(1010, 870, 1070, 940)]),
    ...rows(top, [[...p(380, 180), 10], [...p(620, 180), 9], [...p(380, 900), 8], [...p(720, 930), 9], [...p(150, 640), 6, true]]),
    ...marks(top, [["ODROID-H3", ...p(360, 98)], ["HARDKERNEL", ...p(780, 98)], ["REV2.1", ...p(520, 300)]]),
    part(back, "plastic-char", [55, 78, 72, 9], 4.2), part(back, "plastic-char", [20, 40, 8, 23], 3.4),
    ...chips(back, [[60, 46, 14, 14], [88, 30, 8, 8]]), traces(back, 30, 20, 40, 14),
  );
  return { pieces };
}

/** The black finned plate the M1 and the N2+ are sold on, under the board, with a rail up each side. */
function cradle(w: number, wide: number, deep: number, high: number): Piece[] {
  const under = place(0, -0.8, 0, 90);
  const base = [wide, deep] as const;
  return [
    solid("case-black", layer(roundRect(base[0], base[1], 0.6), 0, 4), under),
    ...pitch(-wide / 2 + 0.7, 17, (wide - 1.4) / 16).map(x =>
      solid("case-black", layer(roundRect(1.4, deep, 0), 4, high), place(x, -0.8, 0, 90), detail)),
    ...[-1, 1].map(s => solid("case-black", layer(roundRect((wide - w) / 2 - 0.3, deep, 0.4), -1.6, 2.2),
      place(s * (w / 2 + (wide - w) / 4 + 0.1), -0.8, 0, -90))),
  ];
}

export function odroidM1(): Gadget {
  const { at: p, box } = traced(90, 122, [74, 48, 943, 1231]);
  const { pieces, top, back } = pcb("pcb-matte-green", 90, 122, 2,
    [p(106, 329), p(914, 329), p(106, 1201), p(914, 1201), p(305, 297), p(913, 700)], [[...p(105, 892), 20, 2, 90]]);
  pieces.push(
    ...cradle(90, 100, 123, 19),
    ...ethernet(top, ...p(162, 19), 180), ...slot(top, "hdmi", ...p(336, 24), 180),
    ...usb(top, ...p(532, 19), 180), ...usb(top, ...p(714, 19), 180, true), ...jack(top, "dc", ...p(890, 30), 180),
    ...slot(top, "m2", ...p(880, 510), 90), ...mounts(top, [p(106, 508)]),
    ...ribbon(top, ...p(274, 776), 18, 0), ...ribbon(top, ...p(270, 996), 10, 0).map(piece => ({ ...piece, ...detail })),
    ...jack(top, "audio", ...p(200, 1262), 0),
    part(top, "plastic-white", box(290, 1195, 345, 1235), 4.5, 0, 0.3, detail), ...key(top, "recovery", ...p(430, 1212)),
    ...ribbon(top, ...p(556, 1200), 9, 0),
    part(top, "plastic-gloss", box(665, 1205, 720, 1262), 6, 0, 1.2),
    ...slot(top, "micro-sd", ...p(825, 1150)),
    part(top, "plastic-white", box(902, 885, 940, 1005), 7, 0, 0.3, detail), part(top, "plastic-white", box(902, 1025, 940, 1140), 7, 0, 0.3, detail),
    part(at(top, ...p(700, 995), 0, 55), "plastic-white", [0, 0, 11, 21], 1.6, 0, 3),
    ...[-7.5, 7.5].map(y => part(at(top, ...p(700, 995), 0, 55), "gold", [0, y, 7, 3.5], 2.4, 1, 0.6, detail)),
    ...chips(top, [box(195, 290, 260, 340), box(880, 395, 930, 450), box(190, 1030, 245, 1070), box(580, 1100, 630, 1150)]),
    ...coils(top, [p(880, 228), p(880, 285)]),
    ...rows(top, [[...p(300, 340), 8], [...p(560, 290), 8], [...p(330, 560), 6], [...p(690, 620), 7, true], [...p(520, 880), 9]]),
    traces(top, ...p(400, 700), 20, 16, 8), traces(top, ...p(600, 540), -18, 12, 8),
    ...marks(top, [["ODROID-M1", ...p(600, 330)], ["HDMI", ...p(330, 200)], ["MADE IN KOREA", ...p(215, 1025)],
      ["HARDKERNEL", ...p(215, 1100)], ["BACKUP BATTERY", ...p(640, 950), 55], ["EMMC", ...p(555, 1100)]]),
    ...chips(back, [[46, 56, 17, 17], [46, 40, 10, 8], [62, 100, 6, 6]]),
  );
  return { pieces };
}

export function odroidN2Plus(): Gadget {
  const { at: p, box } = traced(90, 90, [57, 40, 930, 908]);
  const { pieces, top, back } = pcb("pcb-matte-navy", 90, 90, 2,
    [p(78, 315), p(895, 315), p(78, 866), p(891, 866), p(294, 282), p(891, 648)], [[...p(95, 605), 20, 2, 90]]);
  const cell = at(top, ...p(333, 448));
  pieces.push(
    ...cradle(90, 100, 91, 18.75),
    ...ethernet(top, ...p(145, 21), 180), ...slot(top, "hdmi", ...p(325, 24), 180),
    ...usb(top, ...p(520, 16), 180, true), ...usb(top, ...p(698, 16), 180, true), ...jack(top, "dc", ...p(870, 24), 180),
    part(cell, "plastic-white", [0, 0, 22, 13], 1.6, 0, 4),
    ...[-9, 9].map(x => part(cell, "gold", [x, 0, 6, 5], 3, 0.4, 0.6, detail)),
    ...chip(top, box(432, 285, 515, 365), 1), ...coils(top, [p(835, 190), p(835, 232), p(690, 402), p(835, 405), p(835, 450), p(835, 515)]),
    ...jack(top, "audio", ...p(185, 938), 0), ...microUsb(top, ...p(320, 918), 0),
    part(top, "plastic-black", box(362, 872, 432, 900), 2), part(top, "alu", [...p(385, 886), 1.6, 3], 2.2, 0, 0.3, detail),
    ...ribbon(top, ...p(540, 830), 9, 0).map(piece => ({ ...piece, ...detail })),
    part(top, "plastic-gloss", box(635, 848, 710, 905), 6, 0, 1.2),
    ...slot(top, "micro-sd", ...p(800, 845)),
    part(top, "plastic-white", box(868, 710, 925, 845), 7), part(top, "plastic-white", box(228, 690, 266, 760), 5),
    part(top, "plastic-white", box(620, 480, 712, 735), 0.15, 0, 1),
    ...[580, 615, 650, 685, 720].map(x => sheet("gold", circle(0.8, 8), at(top, ...p(x, 434)), { lift: 0.05 })),
    ...chips(top, [box(165, 290, 225, 350), box(178, 720, 240, 780), box(368, 790, 420, 850)]),
    ...cylinder(top, ...p(880, 130), 2.2, 4),
    ...rows(top, [[...p(250, 300), 6], [...p(460, 250), 8], [...p(440, 520), 7, true], [...p(780, 560), 5, true], [...p(470, 690), 5]]),
    ...marks(top, [["ODROID-N2", ...p(600, 300)], ["HDMI", ...p(328, 240)], ["KC FC CE", ...p(345, 630)], ["HARDKERNEL", ...p(385, 750)],
      ["FORUM.ODROID.COM", ...p(665, 605), -90], ["UART", ...p(870, 685)], ["EMMC", ...p(545, 768)]]),
    ...chips(back, [[45, 46, 16, 16], [28, 46, 8, 12], [62, 46, 8, 12]]), traces(back, 24, 20, 30, 12),
  );
  return { pieces };
}

export function odroidN2L(): Gadget {
  const { at: p, box } = traced(69, 56, [39, 24, 991, 800]);
  const { pieces, top, back } = pcb("pcb-matte-olive", 69, 56, 3, [p(122, 62), p(800, 62), p(290, 637), p(800, 637)], [[...p(460, 62), 20, 2]]);
  const [x, y] = p(505, 338);
  const hub = at(top, x, y);
  const blade: [number, number][] = [[8.6, 1.2], [16, 2.4], [15.2, 6.4], [8, 3.8]];
  pieces.push(
    ...jack(top, "dc", ...p(20, 138), -90), ...slot(top, "hdmi", ...p(12, 320), -90), ...usb(top, ...p(14, 548), -90, true),
    part(top, "alu-cyan", box(262, 95, 748, 580), 3, 2),
    ...fins(top, box(290, 110, 720, 565), 5, 9, 13, "alu-cyan"),
    ...[[292, 122], [715, 122], [292, 550], [715, 550]].map(([u, v]) => solid("steel", layer(circle(1.4, 10), 9, 14), at(top, ...p(u, v)), detail)),
    ...[95, 580].map(v => part(top, "usb-blue", [...p(505, v + (v > 300 ? -14 : 14)), 35, 2], 3, 11, 0.6)),
    ...[262, 748].map(u => part(top, "usb-blue", [...p(u + (u > 500 ? -14 : 14), 338), 2, 35], 3, 11, 0.6)),
    ...pitch(0, 11, 360 / 11).map(angle => solid("alu-cyan", layer(blade, 10, 12.4), at(hub, 0, 0, 0, angle), detail)),
    solid("lid-silver", layer(circle(9.3, 28), 9, 13.6, [circle(6.4, 28)], [0, 0.4]), hub),
    solid("case-carbon", layer(circle(6.4, 24), 9, 11.5), hub), solid("gold", layer(circle(1.2, 10), 11.5, 13), hub, detail),
    part(top, "plastic-white", box(196, 110, 232, 185), 5), part(top, "plastic-white", box(778, 275, 835, 418), 6),
    ...[[208, 225], [810, 460]].map(([u, v]) => solid("plastic-white", layer(circle(3, 6), 0, 8), at(top, ...p(u, v)), detail)),
    ...ribbon(top, ...p(425, 718), 9, 0).map(piece => ({ ...piece, ...detail })), ...slot(top, "micro-sd", ...p(578, 700)),
    ...coils(top, [p(815, 532)]), ...leds(top, ...p(62, 80), 1), ...leds(top, ...p(52, 206), 1),
    ...marks(top, [["MADE IN KOREA", ...p(152, 780)], ["HARDKERNEL", ...p(715, 705)], ["UP USB 3", ...p(100, 468)], ["FAN", ...p(245, 145), 90], ["UART", ...p(800, 260)]]),
    ...chips(back, [[34, 30, 13, 13], [20, 16, 6, 6]]), ...coils(back, [[20, 44], [28, 44]]), ...ribbon(back, 56, 42, 9, 0),
    solid("wire-red", layer(roundRect(0.9, 15, 0.4), 6, 6.9), at(top, ...p(170, 330), 0, -12), detail),
    printBox(top, box(255, 88, 756, 588)),
  );
  return { pieces };
}
