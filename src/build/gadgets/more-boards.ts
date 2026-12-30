import type { Material } from "../kit.ts";
import { circle, type Gadget, roundRect, sheet, solid } from "../solid.ts";
import { aerial, chips, coils, cylinder, key, leds, marks, pads, pcb, rows, traces } from "./banana-parts.ts";
import { layer } from "./flat-shell.ts";
import { at, ethernet, type Face, jack, microUsb, ribbon, slot, usb } from "./sbc-connectors.ts";
import { can, chip, detail, part, passives, pitch, printBox } from "./sbc-parts.ts";
import { traced } from "./traced.ts";

function fins(face: Face, [x, y, w, d]: readonly [number, number, number, number], from: number, to: number, count: number, mat: Material = "case-black") {
  return pitch(y - d / 2 + 0.6, count, (d - 1.2) / (count - 1)).map((v, i) =>
    solid(mat, layer(roundRect(w, 1.2, 0), from, to), at(face, x, v), i % 4 ? detail : {}));
}

/** A bare two-row socket strip, as on an Arduino. */
function sockets(face: Face, x: number, y: number, count: number) {
  return [
    part(face, "plastic-black", [x, y, count * 2.54, 2.5], 8.5, 0, 0.2),
    ...pitch(x - (count - 1) * 1.27, count, 2.54).map(u =>
      sheet("hole", roundRect(1, 1, 0), at(face, u, y), { lift: 8.52, ...detail })),
  ];
}

export function beagleX15(): Gadget {
  const { at: p, box } = traced(107, 102, [14, 46, 383, 398]);
  const { pieces, top, back } = pcb("pcb-black", 107, 102, 4, [p(27, 68), p(370, 68), p(27, 372), p(370, 372)], []);
  const high = at(top, 0, 0, 13.6);
  pieces.push(
    ...key(top, "power", ...p(128, 48), 180), ...jack(top, "dc", ...p(106, 42), 180), ...slot(top, "hdmi", ...p(163, 40), 180),
    ...usb(top, ...p(228, 38), 180, false, true), ...slot(at(top, 0, 0, 7.4), "sata", ...p(228, 38), 180),
    ...ethernet(top, ...p(317, 14), 180), ...ethernet(high, ...p(317, 14), 180),
    ...jack(top, "audio", ...p(70, 404), 0), ...jack(top, "audio", ...p(120, 404), 0), ...key(top, "reset", ...p(163, 402), 0),
    ...leds(top, ...p(190, 374), 5),
    ...usb(top, ...p(263, 406), 0, true, true), ...usb(top, ...p(325, 406), 0, true),
    ...chip(top, box(150, 205, 240, 298), 1.2),
    part(top, "case-black", box(160, 214, 230, 290), 1.2, 1.2),
    ...fins(top, box(160, 214, 230, 290), 2.4, 8, 8),
    ...[box(280, 221, 318, 258), box(285, 270, 320, 303)].flatMap(([x, y, w, d]) => chip(top, [x - 2.5, y, w, d], 0.85).map(piece => ({ ...piece, ...detail }))),
    ...[202, 240, 277, 313].flatMap(y => chip(top, box(88, y - 16, 134, y + 16), 1)),
    ...[box(170, 118, 215, 165), box(245, 140, 285, 180), box(318, 140, 355, 180), box(178, 318, 205, 345)].flatMap(size => chip(top, size, 0.85).map(piece => ({ ...piece, ...detail }))),
    ...coils(top, [p(160, 108), p(160, 182), p(182, 182), p(204, 182), p(182, 100), p(204, 100), p(228, 182)]),
    ...[350, 365].flatMap(x => [300, 322].map(y => part(top, "coil-pearl", [...p(x - 20, y - 22), 7, 3.5], 2.8, 0, 0.5, detail))),
    part(top, "plastic-white", box(355, 195, 380, 232), 6),
    ...rows(top, [[...p(62, 130), 9, true], [...p(78, 130), 9, true], [...p(100, 112), 6], [...p(250, 205), 7], [...p(58, 330), 8]]),
    traces(top, ...p(145, 330), 16, 10, 8),
    ...marks(top, [["BEAGLEBOARD-X15", ...p(362, 290), 90], ["POWER", ...p(72, 70)], ["12V", ...p(108, 98)]]),
    ...slot(back, "micro-sd", 8, 40, -90), part(back, "plastic-char", [55, 74, 30, 8], 4),
    ...chips(back, [[50, 45, 12, 12], [72, 45, 8, 8]]),
  );
  return { pieces };
}

export function pocketBeagle(): Gadget {
  // the photograph is upside down, so its right is the board's left and its top the board's front
  const { at: p, box } = traced(55, 35, [570, 295, 225, 59]);
  const holes = [74, 93, 265, 285].flatMap(y => pads(p(382, y)[0] - 8.5 * 2.54, p(382, y)[1], 18));
  const { pieces, top, back } = pcb("pcb-black", 55, 35, 9, [], [], holes);
  pieces.push(
    ...chip(top, box(366, 118, 511, 243), 1.9),
    ...microUsb(top, -1, p(553, 180)[1], -90),
    ...slot(top, "micro-sd", p(280, 176)[0], p(280, 176)[1], 90),
    ...key(top, "power", ...p(520, 126)), ...leds(top, ...p(545, 235), 1), ...leds(top, ...p(545, 218), 1),
    ...rows(top, [[...p(505, 110), 5, true], [...p(355, 135), 6, true], [...p(470, 108), 4]]),
    ...marks(top, [["POCKETBEAGLE", ...p(440, 205)], ["BEAGLEBOARD.ORG", ...p(440, 170)], ["P1", ...p(540, 279)], ["P2", ...p(540, 80)], ["POWER", ...p(520, 148)]]),
    ...chips(back, [[20, 17.5, 5, 5]]), ...rows(back, [[30, 14, 5], [30, 21, 5], [12, 17, 4, true]]),
  );
  return { pieces };
}

export function rockPro(): Gadget {
  const { at: p, box } = traced(127, 80, [12, 1, 490, 301]);
  const { pieces, top, back } = pcb("pcb-matte-petrol", 127, 80, 3, [p(29, 16), p(475, 16), p(29, 281), p(474, 281), p(183, 44), p(158, 196), p(339, 201)], [[...p(268, 14), 20, 2]]);
  pieces.push(
    ...slot(top, "hdmi", ...p(6, 68), -90), ...ethernet(top, ...p(2, 148), -90), ...jack(top, "dc", ...p(4, 238), -90),
    part(top, "plastic-white", box(49, 214, 72, 262), 7, 0, 0.3, detail),
    ...[[110, 18, 62], [110, 48, 74], [110, 82, 74], [110, 247, 74], [130, 279, 74], [71, 279, 28]].flatMap(([x, y, w]) => [
      part(top, "plastic-white", box(x - w / 2, y - 9, x + w / 2, y + 9), 2, 0, 0.3, x > 80 && y < 100 ? {} : detail),
      part(top, "plastic-char", box(x - w / 2, y + 2, x + w / 2, y + 9), 0.5, 2, 0.1, detail),
    ]),
    ...[390, 420, 446].map((x, i) => part(top, "plastic-white", box(x - [11, 15, 11][i], 4, x + [11, 15, 11][i], 22), 6, 0, 0.3, detail)),
    ...usb(top, ...p(510, 63), 90, true, true), ...usb(top, ...p(510, 132), 90, false, true),
    ...key(top, "reset", ...p(498, 177), 90), ...key(top, "power", ...p(498, 214), 90), ...jack(top, "audio", ...p(500, 249), 90),
    ...chip(top, box(206, 82, 284, 160), 0.8),
    part(top, "lid-silver", [...p(245, 121), 17, 17], 0.6, 0.8, 0.6),
    ...[[309, 75], [308, 165]].map(([x, y]) => solid("chip", layer(roundRect(13.5, 10.5, 0.3), 0, 1.1), at(top, ...p(x, y), 0, -45))),
    part(top, "chip", box(241, 210, 270, 240), 1, 0, 0.2, detail),
    part(top, "plastic-black", box(178, 265, 324, 289), 11, 0, 0.6),
    ...pitch(184, 2, 76).map(x => sheet("hole", roundRect(x < 200 ? 9 : 27, 1.6, 0.4), at(top, ...p(x < 200 ? x + 16 : x, 277)), { lift: 11.02, ...detail })),
    ...[[390, 117], [392, 207]].map(([x, y]) => part(top, "plastic-black", box(x - 30, y - 7, x + 30, y + 7), 2.4)),
    ...[[390, 117], [392, 207]].flatMap(([x, y]) => [-1, 1].flatMap(s => pitch(x - 24, 8, 6.9).map(u =>
      solid("gold", layer(roundRect(0.64, 0.64, 0), 2.4, 6), at(top, ...p(u, y + s * 3.5)), detail)))),
    ...ribbon(top, ...p(409, 232), 14, 0).map(piece => ({ ...piece, ...detail })),
    ...cylinder(top, ...p(35, 197), 4.2, 9),
    ...coils(top, [p(83, 205), p(126, 205), p(167, 240), p(205, 244), p(281, 213), p(281, 234)]),
    ...[box(110, 135, 135, 160), box(342, 265, 368, 288), box(200, 210, 215, 232)].map(size => part(top, "chip", size, 0.85, 0, 0.2, detail)),
    ...rows(top, [[...p(195, 180), 6], [...p(300, 225), 5, true], [...p(155, 110), 6, true], [...p(385, 185), 7]]),
    ...marks(top, [["ROCKPRO64 V2.0", ...p(250, 38)], ["PINE64", ...p(172, 106)], ["WIFI/BT", ...p(372, 106)], ["EMMC", ...p(385, 223)]]),
    traces(top, ...p(120, 120), 14, 8, 8),
    ...slot(back, "micro-sd", 12, 40, -90), ...chips(back, [[60, 45, 10, 10], [80, 30, 7, 7]]),
  );
  return { pieces };
}

export function pineA64(): Gadget {
  const { at: p, box } = traced(127, 80, [250, 145, 888, 548]);
  const { pieces, top, back } = pcb("pcb-matte-teal", 127, 80, 3, [p(265, 167), p(273, 527), p(866, 527), p(873, 167)],
    [[...p(592, 165), 20, 2], [...p(535, 528), 17, 2], [...p(689, 530), 5, 2], [...p(808, 301), 7, 2], [...p(817, 421), 7, 2]]);
  pieces.push(
    ...slot(top, "hdmi", ...p(235, 240), -90), ...ethernet(top, ...p(232, 350), -90), ...microUsb(top, ...p(246, 465), -90),
    ...usb(top, ...p(915, 228), 90),
    ...[[322, 44], [398, 84]].flatMap(([x, w]) => [
      part(top, "plastic-white", box(x - w / 2, 150, x + w / 2, 180), 2),
      part(top, "plastic-char", box(x - w / 2, 150, x + w / 2, 162), 0.5, 2, 0.1, detail),
    ]),
    part(top, "plastic-white", box(308, 515, 420, 545), 2), part(top, "plastic-char", box(308, 532, 420, 545), 0.5, 2, 0.1, detail),
    part(top, "plastic-white", box(755, 155, 800, 180), 6), part(top, "plastic-white", box(808, 155, 840, 180), 6),
    ...chip(top, box(488, 272, 565, 350), 1.2),
    ...chip(top, box(380, 240, 450, 290), 1), ...chip(top, box(380, 330, 450, 380), 1), ...chip(top, box(655, 335, 700, 385), 1),
    ...can(top, box(592, 302, 615, 337), 1.2, "lid-silver"),
    ...[[548, 229, 376, 2], [548, 436, 326, 2], [361, 332, 2, 209], [735, 332, 2, 209]].map(([x, y, w, d]) =>
      part(top, "alu", box(x - w / 2, y - d / 2, x + w / 2, y + d / 2), 0.25, 0, 0.1, detail)),
    ...slot(top, "micro-sd", ...p(776, 545), 0), ...jack(top, "audio", ...p(906, 482), 90),
    part(top, "plastic-gloss", box(868, 420, 900, 455), 5.4, 0, 0.8),
    ...chips(top, [box(325, 420, 362, 456), box(590, 470, 612, 492)]),
    ...coils(top, [p(440, 465), p(510, 465), p(482, 490)]),
    ...rows(top, [[...p(360, 210), 9], [...p(300, 490), 8], [...p(560, 465), 7], [...p(625, 385), 4, true], [...p(755, 215), 6, true]]),
    ...marks(top, [["A64-DB-REV B", ...p(596, 205)], ["PINE64", ...p(690, 490)], ["PI-2-BUS", ...p(597, 190)], ["WIFI BT", ...p(748, 365), 90], ["CSI", ...p(400, 190)], ["DSI", ...p(362, 505)]]),
    traces(top, ...p(330, 470), 16, 8, 8),
    ...chips(back, [[60, 40, 10, 10], [40, 40, 7, 9]]), traces(back, 30, 20, 30, 10),
  );
  return { pieces };
}

export function bananaM5Pro(): Gadget {
  const { at: p, box } = traced(92, 62, [145, 148, 609, 462]);
  const { pieces, top, back } = pcb("pcb-black", 92, 62, 3, [p(162, 165), p(592, 165), p(162, 445), p(589, 368)], [[...p(445, 439), 20, 2]]);
  pieces.push(
    ...usb(top, ...p(186, 133), 180, true), ...usb(top, ...p(274, 133), 180), ...slot(top, "hdmi", ...p(377, 137), 180),
    ...ethernet(top, ...p(470, 133), 180), ...ethernet(top, ...p(572, 133), 180),
    ...slot(top, "usb-c", ...p(206, 471)), ...slot(top, "usb-c", ...p(271, 471)),
    ...chip(top, box(277, 297, 363, 383), 1.1), ...chip(top, box(400, 360, 452, 410), 1), ...chip(top, box(292, 222, 358, 262), 1),
    ...can(top, box(495, 328, 558, 388), 1.8, "plastic-white"),
    ...coils(top, [p(215, 360), p(215, 398)]),
    ...[335, 366, 398].map(y => part(top, "plastic-white", box(147, y - 11, 162, y + 11), 4)),
    ...key(top, "maskrom", ...p(598, 265), 90), ...key(top, "reset", ...p(598, 298), 90), ...key(top, "power", ...p(598, 450), 90),
    ...chips(top, [box(185, 265, 225, 300), box(512, 200, 548, 232)]),
    ...rows(top, [[...p(240, 210), 8, true], [...p(380, 200), 7], [...p(440, 260), 6, true], [...p(250, 420), 7], [...p(575, 330), 4, true]]),
    ...marks(top, [["BANANA PI", ...p(505, 270)], ["BPI-M5 PRO", ...p(505, 290)], ["RK3576", ...p(320, 340)], ["HDMI OUT", ...p(377, 215)]]),
    traces(top, ...p(360, 300), 10, 12, 6),
    ...slot(back, "m2", 84, 27, 90), ...slot(back, "micro-sd", 59, 9), ...ribbon(back, 12, 3, 9, 0), ...ribbon(back, 25, 3, 9, 0), ...ribbon(back, 40, 3, 12, 0),
    ...chips(back, [[22, 16, 9, 9], [14, 42, 5, 12], [28, 42, 5, 12]]), ...marks(back, [["M.2 KEY M", 70, 27, 90]]),
  );
  return { pieces };
}

export function bananaM2(): Gadget {
  const { pieces, top, back } = pcb("pcb-matte-blue", 92, 60, 3, [[3.5, 3.5], [88.5, 3.5], [3.5, 56.5], [88.5, 56.5]], [[57, 4.5, 20, 2]]);
  pieces.push(
    ...ethernet(top, -3, 47, -90), ...usb(top, -3, 27, -90), ...usb(top, -3, 10, -90),
    ...slot(top, "hdmi", 36, 61.5, 180), ...jack(top, "dc", 73, 62, 180), ...microUsb(top, 93, 49, 90),
    ...jack(top, "audio", 24, -2, 0),
    ...chip(top, [42, 22, 19, 19], 1.3), ...chip(top, [63, 32, 14, 9], 1.1), ...chip(top, [68, 19, 14, 9], 1.1),
    ...chip(top, [55, 47, 9, 9], 0.9), ...chip(top, [30, 42, 6, 6], 0.9),
    ...coils(top, [[47, 52], [64, 50], [70, 43]]),
    ...ribbon(top, 88, 30, 20, 90), part(top, "plastic-white", [88, 13, 4, 7], 5),
    ...cylinder(top, 22, 52, 2.4, 4, true), ...key(top, "power", 82, 56, 180),
    ...rows(top, [[30, 33, 6], [50, 38, 7], [62, 11, 6], [78, 40, 5, true], [16, 44, 6, true]]),
    ...marks(top, [["BANANA PI", 24, 38, 90], ["BPI-M2", 28, 38, 90], ["A31S", 42, 22]]),
    traces(top, 45, 34, 14, 8, 8),
    ...slot(back, "micro-sd", 8, 30, -90), ...chips(back, [[45, 28, 12, 12], [65, 40, 8, 8]]),
  );
  return { pieces };
}

export function bananaD1(): Gadget {
  const { at: p, box } = traced(38, 38, [161, 57, 467, 369]);
  const rear = traced(38, 38, [159, 12, 460, 313]);
  const { pieces, top, back } = pcb("pcb-matte-green", 38, 38, 2, [p(445, 76), p(167, 351), p(449, 355)], []);
  pieces.push(
    ...microUsb(top, ...p(362, 52), 180), ...microUsb(top, ...p(158, 228), -90),
    ...cylinder(top, ...p(417, 134), 3.6, 2),
    ...chip(top, box(243, 205, 360, 290), 1.1), ...chip(top, box(204, 117, 250, 162), 0.9), ...chip(top, box(322, 141, 362, 184), 1.4),
    part(top, "plastic-white", box(286, 153, 315, 192), 5), part(top, "plastic-white", box(190, 270, 220, 312), 5),
    ...key(top, "primary", ...p(166, 302), -90),
    part(top, "plastic-white", box(204, 330, 340, 350), 2), part(top, "plastic-char", box(204, 350, 340, 366), 2),
    ...coils(top, [p(228, 85), p(275, 135)]),
    ...rows(top, [[...p(395, 225), 5, true], [...p(410, 255), 4], [...p(375, 275), 4, true], [...p(230, 180), 5]]),
    ...pitch(0, 8, 1).map(i => sheet("gold", circle(0.6, 8), at(top, ...p(418 + (i % 2) * 15, 172 + (i >> 1) * 24)), { lift: 0.05 })),
    part(top, "gold", [19, -3, 8, 7], 0.25, -0.2, 0.2),
    part(top, "plastic-black", [19, -9, 9, 9], 3, 0, 0.6), solid("plastic-gloss", layer(circle(3.3, 20), 3, 7, [circle(1.6, 16)], [0, 0.4]), at(top, 19, -9)),
    solid("lens-grey", layer(circle(1.6, 16), 3, 6.2), at(top, 19, -9)),
    ...slot(back, "micro-sd", ...rear.at(455, 87), 90), ...key(back, "function", ...rear.at(225, 75)),
    ...cylinder(back, ...rear.at(216, 242), 2, 2.5, true), ...chips(back, [rear.box(268, 118, 310, 160)]),
    ...marks(back, [["LAMOBO", ...rear.at(412, 300)]]),
  );
  return { pieces };
}

export function bananaG1(): Gadget {
  const { pieces, top, back } = pcb("pcb-matte-blue", 95, 56, 3, [[4, 4], [91, 4], [4, 52], [91, 52]],
    [[70, 5, 13, 2], [34, 51.5, 10, 2], [56, 52, 8, 1], [62, 31, 6, 1], [6, 30, 3, 2, 90]]);
  pieces.push(
    ...jack(top, "dc", 13, 57, 180), ...key(top, "reset", 24, 50),
    ...chip(top, [25, 19, 9, 9], 0.9), ...chip(top, [48, 30, 7, 7], 1.1), ...chip(top, [67, 41, 6, 6], 0.9), ...chip(top, [74, 23, 6, 6], 0.9),
    ...chips(top, [[20, 38, 5, 4], [34, 43, 4, 4]]),
    ...aerial(top, 6, 18), ...aerial(top, 89, 42), ...aerial(top, 90, 16),
    ...passives(top, [34, 40, 46].flatMap(x => [[x, 20, 3, 1.6], [x, 17, 3, 1.6]] as const), "coil-pearl"),
    ...[[44, 36], [58, 24], [18, 9], [84, 30]].map(([x, y]) => part(top, "plastic-black", [x, y, 5, 2.5], 6)),
    printBox(top, [24, 19, 30, 24]),
    ...rows(top, [[14, 28, 8], [30, 35, 7], [55, 14, 9], [70, 47, 8], [80, 37, 6, true], [40, 11, 8]]),
    ...marks(top, [["BPI-G1", 90, 30, 90], ["BPI", 85, 50], ["J10", 45, 6]]),
    traces(top, 30, 30, 14, 10, 8),
    ...chips(back, [[48, 28, 7, 7]]), ...rows(back, [[30, 28, 6], [62, 28, 6]]),
  );
  return { pieces };
}

export function unoQ(): Gadget {
  const { at: p, box } = traced(68.58, 53.34, [259, 81, 836, 529]);
  const { pieces, top, back } = pcb("pcb-matte-midnight", 68.58, 53.34, 1.5, [p(386, 100), p(816, 228), p(816, 465), p(377, 510)], [[...p(415, 154), 5, 2], [...p(805, 294), 2, 3]]);
  pieces.push(
    part(top, "plastic-white", box(279, 86, 349, 140), 2.2), solid("lid-silver", layer(circle(1.8, 16), 2.2, 3.4, [], [0, 0.3]), at(top, ...p(306, 112)), { press: { names: ["power"], travel: 0.4 } }),
    ...slot(top, "usb-c", ...p(255, 211), -90),
    ...sockets(top, ...p(552, 94), 10), ...sockets(top, ...p(741, 94), 8), ...sockets(top, ...p(570, 510), 8), ...sockets(top, ...p(748, 510), 6),
    ...chip(top, box(488, 135, 608, 220), 1.1), ...chip(top, box(498, 229, 599, 330), 1.2), ...chip(top, box(676, 178, 726, 241), 0.9),
    ...chip(top, box(381, 213, 408, 240), 0.8),
    part(top, "pcb-green", box(328, 373, 435, 517), 0.6), part(top, "lid-silver", box(332, 400, 430, 512), 1.6, 0.6, 0.4),
    part(top, "alu", box(460, 385, 508, 435), 2),
    ...pitch(521, 13, 19).flatMap(x => pitch(363, 8, 18).map(y =>
      part(top, "plastic-white", [...p(x, y), 0.9, 1.5], 0.4, 0, 0.2, detail))),
    part(top, "plastic-white", box(798, 381, 838, 439), 4.3),
    ...leds(top, ...p(270, 280), 1),
    ...rows(top, [[...p(640, 130), 6, true], [...p(700, 150), 5], [...p(745, 260), 6, true], [...p(430, 260), 5, true], [...p(350, 320), 5]]),
    ...marks(top, [["ARDUINO", ...p(452, 317)], ["UNO Q", ...p(452, 345)], ["POWER", ...p(313, 158)], ["JCTL", ...p(382, 190)], ["JSPI", ...p(808, 265)], ["QWIIC", ...p(805, 370)]]),
    ...chips(back, [[34, 26, 9, 9]]), part(back, "plastic-char", [22, 36, 22, 3], 1.6), part(back, "plastic-char", [44, 14, 22, 3], 1.6),
  );
  return { pieces };
}

export function orangeAiPro(): Gadget {
  const { pieces, top, back } = pcb("pcb-matte-ink", 115, 83, 3, [[4, 4], [111, 4], [4, 79], [111, 79]], [[33, 80, 20, 2]]);
  pieces.push(
    ...slot(top, "usb-c", 7, -2), ...jack(top, "audio", 18, -2, 0), ...slot(top, "usb-c", 29, -2),
    ...usb(at(top, 0, 0, 3.4), 43, -3, 0, true, true), ...slot(top, "usb-c", 43, -2),
    ...slot(top, "hdmi", 67, -3), ...slot(at(top, 0, 0, 8), "hdmi", 67, -3),
    ...[88, 108].flatMap(x => [...usb(top, x, -3, 0, true, true), ...ethernet(at(top, 0, 0, 6.8), x, -3, 0)]),
    ...chip(top, [57, 48, 27, 27], 1.3), part(top, "lid-silver", [57, 48, 22, 22], 1.4, 1.3, 0.8),
    ...[63, 48].flatMap(y => chip(top, [80, y, 14, 10], 1.1).map(piece => ({ ...piece, ...detail }))),
    ...[71, 58, 45].map(y => part(top, "case-carbon", [20, y, 11, 10], 4.5, 0, 1, detail)),
    ...coils(top, [[10, 35], [52, 19], [92, 66]]),
    part(top, "pcb-green", [103, 55, 13, 14], 0.6), part(top, "lid-silver", [103, 55, 11, 11], 1.5, 0.6, 0.4, detail),
    part(top, "plastic-white", [101, 68, 8, 5], 5),
    ...[96, 108].flatMap(x => ribbon(top, x, 80, 9, 180)).map(piece => ({ ...piece, ...detail })), part(top, "plastic-white", [103, 73, 20, 3], 2),
    ...key(top, "boot", 68, 80), ...key(top, "reset", 76, 80, 180), ...key(top, "power", 87, 80, 180),
    ...pitch(20, 30, 1.6).map(y => part(top, "gold", [3, y, 1.8, 0.8], 0.15, 0, 0.1, detail)),
    ...rows(top, [[32, 62, 8, true], [38, 30, 8], [12, 25, 6], [72, 33, 9], [96, 40, 6, true], [40, 70, 7]]),
    ...marks(top, [["ORANGE PI", 78, 72], ["OPI AIPRO 20T", 80, 55.5], ["BOOT", 68, 76], ["RESET", 76, 76], ["CAMERA0", 96, 75], ["DISPLAY", 101, 76]]),
    traces(top, 62, 32, 16, -10, 8),
    ...slot(back, "m2", 30, 40, -90), ...slot(back, "micro-sd", 6, 62, -90), ...chips(back, [[58, 48, 12, 12], [80, 45, 10, 14]]),
  );
  return { pieces };
}
