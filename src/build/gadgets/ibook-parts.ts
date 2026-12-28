// The 300 MHz iBook. The keyboard, battery and fittings are measured from
// the open computer. All the small dimensions and switch travels are estimates.
import { Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { IBOOK_WIRES } from "../../ibook-moving.ts";
import { type CapLayout, caps } from "../caps.ts";
import { keyPlacements, type KeyLayout } from "../keys.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, solid, stud, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { layer, plate } from "./flat-shell.ts";
import { detail } from "./organiser-parts.ts";
import { crossScrew, eased } from "./pocket-parts.ts";
import { tub } from "./usb-parts.ts";

const fine = { plain: true, weight: 0.45 };
const unit = 18.6;
const shape = { high: 3.4, side: 1.25, front: 1.2, back: 1.15, round: 0.85 };
const letters = (n: number) => Array<number>(n).fill(1);
const rows: CapLayout["rows"] = [
  { y: 48, deep: 10, keys: [1, -0.5, ...letters(4), -0.5, ...letters(4), -0.5, ...letters(4)],
    names: ["escape", ...Array.from({ length: 12 }, (_, i) => `f${i + 1}`)] },
  { y: 34, keys: [...letters(13), 1.5], names: ["backquote", ..."1234567890", "minus", "equal", "backspace"] },
  { y: 15.4, keys: [1.5, ...letters(13)], names: ["tab", ..."qwertyuiop", "bracket-left", "bracket-right", "backslash"] },
  { y: -3.2, keys: [1.75, ...letters(11), 1.75], names: ["caps-lock", ..."asdfghjkl", "semicolon", "quote", "return"] },
  { y: -21.8, keys: [2.25, ...letters(10), 2.25], names: ["shift", ..."zxcvbnm", "comma", "period", "slash", "shift-right"] },
  { y: -40.4, keys: [1, 1, 1, 1.25, 5, 1.25, 1], names: ["fn", "control", "option", "command", "space", "enter", "option-right"] },
  { y: -45, from: 11.5, deep: 9.3, keys: letters(3), names: ["left", "down", "right"] },
  { y: -35.7, from: 12.5, deep: 9.3, keys: [1], names: ["up"] },
];
const layout: CapLayout = { unit, gap: 1.25, across: 14.5, mat: "frosted", shape, rows, travel: 1.8, legends: "ibook" };
const typing: KeyLayout = {
  u: unit,
  rows: rows.map(row => {
    const keys = row.keys.filter(k => k > 0).map(k => k - layout.gap / unit);
    const length = row.keys.reduce((sum, k) => sum + Math.abs(k), 0);
    return { keys, x: ((row.from ?? 0) + length / 2 - layout.across / 2) * unit, y: row.y, h: (row.deep ?? unit) - layout.gap, gap: layout.gap, profile: "flat" };
  }),
};

export const keyboardWell = roundRect(277, 109, 3, 3);
export function ibookKeyboard(): Gadget {
  const face = facing.top(0, 1.45, 0);
  const rim = roundRect(274, 106, 2.5, 3);
  const base = solid("case-silver", layer(rim, 0, 1.45), facing.top(0, 0, 0), { plain: true, weight: 0.9 });
  const pieces: Piece[] = [
    base,
    sheet("plastic-dove-grey", roundRect(271, 103, 2, 2), face, { weight: 0.45 }),
    ...caps(layout, face, { plain: true, weight: 0.55, group: "keys" }).map(row => ({
      ...row, mesh: row.line ?? row.mesh,
      split: (at: ReturnType<typeof place>) => row.split?.(at).map(cap => ({ ...cap, mesh: cap.line ?? cap.mesh, group: "keys" })) ?? [],
    })),
    // A bright centre under the clear cap and the two tabs on the function row.
    solid("plastic-white", mergeGeometries(keyPlacements(typing).map(({ x, y, w, h }) => sheet("plastic-white", roundRect(w - 2, h - 2, 0), facing.top(x, 1.65, -y), detail).mesh.applyMatrix4(facing.top(x, 1.65, -y)))), place(), detail),
    ...[-116.25, 41.85].map(x => bar("band-grey", 7, 8, 2.5, 0, facing.top(x, 2.6, -48), {
      ...fine, press: { names: [x < 0 ? "release-left" : "release-right"], travel: 1.1 },
    }, 1)),
    stud("steel", 3.5, 1.1, 0, facing.top(-37.2, 1.45, -48), fine, 12),
    sheet("hole", roundRect(5, 0.75, 0.2, 1), facing.top(-37.2, 2.6, -48), detail),
    ...[-105, -61, 61, 105].map(x => bar("steel", 9, 0.9, 3, 0, place(x, 0.6, 54.3), detail)),
    // Stamped back plate and the folded ribbon.
    sheet("alu-dark", roundRect(267, 100, 1, 2), facing.bottom(0, 0, 0), { lift: 0.05, weight: 0.45 }),
    ...[-99, -56, -13, 30, 73, 116].flatMap(x => [-36, 0, 36].map(z => sheet("hole", roundRect(4, 1.8, 0.45, 1), facing.bottom(x, -0.05, z), detail))),
    bar("plastic-bondi", 29, 0.5, 28, 0, place(-53, -0.2, 32), fine),
    bar("steel", 31, 1.3, 6, 0, place(-53, -0.6, 45), fine),
  ];
  return { pieces };
}

const batteryShape = plate(-144, -21, 144, 21, 7, 4);
const tab = plate(-27, -31, 45, -20, 2, 2);
const terminal = -24;
export const doorShape = plate(-155, -33, 155, 33, [28, 12, 12, 28], 4);
export const bayShape = plate(-146, -23, 146, 23, 7, 4);

export function ibookBattery(): Gadget {
  return { pieces: [
    solid("case-silver", eased(batteryShape, 0, 14, { front: 3.6, back: 2.6, steps: 2 }), facing.top(0, 0, 0), { plain: true, weight: 1.1 }),
    solid("plastic-grey", layer(tab, 1, 13, [circle(2.2, 10, 35, -26)]), facing.top(0, 0, 0), fine),
    bar("plastic-char", 23, 11, 9, 0, place(terminal, 7, 26), fine, 1),
    ...Array.from({ length: 6 }, (_, i) => bar("gold", 1.2, 8, 0.6, 0, place(terminal - 7.5 + i * 3, 7, 30.5), detail)),
    sheet("band-grey", roundRect(275, 33, 5, 3), facing.bottom(0, 0, 0), { lift: 0.1, weight: 0.4 }),
    bar("frosted", 28, 0.8, 21, 0, place(0, 0, 15), fine, 1),
    ...[-130, 130].map(x => bar("plastic-char", 5, 1.4, 32, 0, place(x, 14, 0), detail, 1)),
  ] };
}

export function ibookBatteryDoor(): Gadget {
  const plateAt = facing.top(0, 0, 0);
  const edges = plate(-150, -10, 150, 28, [7, 11, 11, 7], 5);
  const pieces: Piece[] = [
    solid("frosted", eased(doorShape, 1.6, 4.2, { back: 1.5, front: 0.6, steps: 1 }), plateAt, { plain: true, weight: 1.3 }),
    sheet("frosted-teal", edges, facing.bottom(0, 1.56, 0), { weight: 0.6 }),
    ...[-1, 1].flatMap(side => [
      solid("switch-teal", eased(roundRect(20, 9, 4.5, 3), 0, 2, { back: 0.8, steps: 1 }), facing.top(side * 112, 0, 17), fine),
      stud("steel", 7.4, 0.75, 0, facing.bottom(side * 87, 1.66, 17), fine, 16),
      sheet("hole", roundRect(11, 1.4, 0.3, 1), facing.bottom(side * 87, 0.86, 17), { weight: 0.3, lift: 0.05 }),
      bar("alu-dark", 6, 2.5, 12, 0, place(side * 87, 5.4, 17), fine),
      ...Array.from({ length: 6 }, (_, i) => sheet("frosted", roundRect(13 - Math.abs(i - 3), 2, 0.75, 2), facing.bottom(side * 143, 1.44, -19 + i * 5), detail)),
    ]),
    ...[-115, -38, 38, 115].map(x => bar("console-aqua", 13, 1.7, 5, 0, place(x, 4.4, -31), fine, 1)),
  ];
  return { pieces };
}

export function ibookBay(): Piece[] {
  return [
    sheet("brushed-silver", bayShape, facing.bottom(0, 16.9, 98), { plain: true, weight: 0.45 }),
    ...[-98, 98].map(x => bar("alu-dark", 1, 0.5, 42, 0, place(x, 16.5, 98), detail)),
    bar("plastic-char", 23, 11, 5, 0, place(terminal, 11, 130), fine),
    ...Array.from({ length: 6 }, (_, i) => bar("gold", 1.3, 7, 1, 0, place(terminal - 7.5 + i * 3, 11, 127.4), detail)),
    ...[-130, 130].map(x => bar("plastic-white", 3, 7, 36, 0, place(x, 15, 98), detail, 1)),
  ];
}

export function ibookShield(): Gadget {
  const plateAt = facing.top(0, 0, 0);
  const outline = roundRect(78, 70, 2.4, 3);
  return { pieces: [
    solid("brushed-silver", layer(outline, 0, 1.2), plateAt, fine),
    ...[-1, 1].flatMap(s => [
      ...crossScrew(facing.top(35, 1.2, s * 24), 2.3),
      bar("steel", 3, 0.7, 22, 0, place(s * 24, 1.5, -5), detail, 1),
      bar("alu-dark", 2, 2, 58, 0, place(s * 38, 1.8, -2), fine, 1),
    ]),
  ] };
}

export function ibookAirport(): Gadget {
  const edge = roundRect(54, 82, 2, 3);
  return { pieces: [
    solid("brushed-silver", layer(edge, 0, 4.4), facing.top(0, 0, 0), { plain: true, weight: 1 }),
    ...[-1, 1].map(s => bar("steel", 3, 4.4, 65, 0, place(s * 26, 2.2, 6), fine, 1)),
    bar("plastic-char", 49, 3, 5, 0, place(0, 2.2, 42.5), fine, 1),
    ...Array.from({ length: 16 }, (_, i) => sheet("gold", roundRect(1.2, 1.4, 0, 1), facing.front(-21 + i * 2.8, 2.2, 45), detail)),
    bar("frosted", 25, 0.65, 15, 0, place(0, 3, -47), fine, 1),
    stud("plastic-char", 2.8, 2, 0, facing.back(17, 2.2, -41), fine, 12),
    sheet("gold", circle(1.3, 10), facing.back(17, 2.2, -43), detail),
  ] };
}

// The M7332 has a 9.5 mm sleeve around the audio-style plug. The mains
// lead ends in the circular foot that fits the underside of the spool.
export function ibookAdapter(lay?: Lay): Gadget {
  const dc = IBOOK_WIRES["ibook-power-adapter"];
  const plug = lay?.plug ?? place(-94, 10, 0, 0, 90);
  const point = (z: number) => new Vector3(0, 0, z).applyMatrix4(plug).toArray();
  const from = point(-32);
  const tip = point(0);
  const lead = layWire({
    from, out: [from[0] - tip[0], from[2] - tip[2]], to: [-44, 22, 0], into: [1, 0],
    coil: lay?.coil ?? [-100, -104], length: dc.length, thick: dc.thick,
  });
  const mains = layWire({
    from: [26, 6, 0], out: [1, 0], to: [90, 9, 60], into: [0, 1],
    coil: [128, -93], length: 1800, thick: 5.3,
  });
  const pin = (z: number) => plug.clone().multiply(place(0, 0, z));
  const rim: Point[] = [[0, 0], [38, 0], [43, 1], [46, 3], [47, 6], [46, 9], [43, 10], [27, 11], [27, 20], [43, 21], [46, 23], [47, 26], [46, 29], [43, 31], [37, 32], [0, 32]];
  return { pieces: [
    turned("brushed-silver", rim, place(0, 10, 0), { plain: true, weight: 1.2 }, 24, 16),
    ...[12.8, 38.8].map(y => turned("frosted", [[43, y - 1.5], [46.5, y], [47.5, y + 1.3], [46, y + 2.8], [43, y + 2]], place(), fine, 22, 16)),
    stud("plastic-char", 23, 10, 1.5, facing.top(0, 0, 0), fine, 24),
    cable("band-grey", lead, dc.thick), cable("plastic-char", mains, 5.3),
    ...trailing([
      stud("frosted", 8, 24, 0.8, pin(-24), fine, 16),
      stud("band-grey", 4.1, 9, 0, pin(-32), fine, 12),
      solid("steel", tub(circle(4.75, 16), circle(4.15, 16), 9, 8.6), plug, fine),
      stud("steel", 1.72, 13, 0.6, plug, fine, 12),
      ...[7, 10].map(z => stud("plastic-black", 1.8, 0.8, 0, pin(z), detail, 12)),
      ...[-1, 1].map(s => bar("frosted", 2, 5, 12, 0, plug.clone().multiply(place(s * 8, 0, -10)), detail, 1)),
      bar("plastic-char", 24, 16, 24, 1, place(90, 9, 72), fine, 1),
      ...[-6.35, 6.35].map(x => bar("steel", 1.4, 6.3, 16, 0, place(90 + x, 9, 92), fine, 1)),
    ]),
  ] };
}
