// The Sony HiTBiT HB-75 and HB-F1, the Panasonic FS-A1 and FS-A1GT in their keyboards, drawn from photographs. Sizes are in millimetres.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, place, sheet, stud } from "../solid.ts";
import { keyboard } from "./apple-keyboards.ts";
import { cap, flat, fleck, type On } from "./computers-keyboards.ts";
import { at, back, slab, sockets, top, vents } from "./consoles-later.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

/** A block of keys in two colours: a token led by `+` is a key of the second colour, set where the row has it. */
export function twoTone(x: number, z: number, across: number, unit: number, mat: Material, rows: readonly string[]) {
  const painted: [number, number, number, string][] = [];
  const plain = rows.map((row, r) => {
    let from = x - (across * unit) / 2;
    return row.split(" ").map((token) => {
      const [name, wide = "1"] = token.split(":");
      const units = name.startsWith("_") ? Number(name.slice(1)) : Number(wide);
      const middle = from + (units * unit) / 2;
      from += units * unit;
      if (!name.startsWith("+")) return token;
      painted.push([middle, z - (rows.length * unit) / 2 + (r + 0.5) * unit, units * unit - 2.6, name.slice(1)]);
      return `_${units}`;
    }).join(" ");
  });
  return { block: { x, z, across, rows: plain }, keys: (on: On): Piece[] => painted.flatMap(([kx, kz, w, name]) => cap(mat, on, kx, kz, w, unit - 3, name)) };
}
/** The four wedges of a cursor pad about (x, z), each its own key. */
const wedges = (mat: Material, on: On, x: number, z: number, r: number): Piece[] =>
  (["arrow-up", "arrow-right", "arrow-down", "arrow-left"] as const).map((name, i) => {
    const turn = (i * Math.PI) / 2;
    const points = [[-r + 4, r], [r - 4, r], [5, 6.5], [-5, 6.5]].map(([px, py]): [number, number] => [px * Math.cos(turn) + py * Math.sin(turn), py * Math.cos(turn) - px * Math.sin(turn)]);
    return body(mat, points, 0, 3.4, { front: 0.8, back: 0.3 }, on(x, z, 0.3), { press: { names: [name], travel: 1.5 } });
  });
const above = (x: number, y: number, z: number) => top(x, y + 0.15, z);

export function hitBit75(): Gadget {
  const dark = "console-ash";
  const keys = twoTone(-34, 49, 15.25, 19.1, "console-mist", [
    "+escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash +backspace:1.35",
    "+tab:1.5 q w e r t y u i o p bracket-left bracket-right +return:1.25 _0.5",
    "+control:1.75 a s d f g h j k l semicolon quote backquote +return-low:1.3 _0.2",
    "+shift:2.25 z x c v b n m comma period slash +shift-right:1.9 dead _0.1",
    "_1 +caps-lock +graph:0.85 space:8 +code +alt:1.2 +select:1.2 _1",
  ]);
  return keyboard({
    size: [405, 238, 22, 34], corner: 5, body: dark, caps: "console-coal", well: "console-night", shape: { high: 6.6, side: 2, front: 2.6, back: 1.2, dish: 0.5, round: 0.8 }, travel: 3, legends: "compact", unit: 19.1,
    blocks: [keys.block],
    extra: (on) => [
      ...keys.keys(on),
      // the function keys, the four edit keys and the red reset over the block
      ...[-166, -138, -109, -81, -53].flatMap((x, i) => cap("console-mist", on, x, -6, 25, 8, `f${i + 1}`)),
      ...[18, 38, 57, 75].flatMap((x, i) => cap("console-mist", on, x, -6, 16, 8, ["home", "stop", "insert", "delete"][i])),
      ...cap("console-red", on, 103, -6, 15, 8, "reset"),
      flat("console-night", on(156, 50, 0.1), 66, 66, 3, 0.2),
      ...wedges("console-mist", on, 156, 50, 29),
      // the raised back: the lid behind, then the strip with the power button, the names and the cartridge slot
      slab(dark, at(0, -87, 405, 62, 3), 14, 54, 2.5),
      slab("console-night", at(0, -40, 405, 34, 2), 14, 50, 2),
      ...printed("console-silver", "SONY", 8, above(-158, 54, -107)),
      slab("console-pitch", at(-179, -36, 22, 11, 1.5), 49, 54, 1, { press: { names: ["power"], travel: 1.5 } }),
      ...printed("console-mint", "POWER", 3.6, above(-179, 54, -36)),
      ...printed("console-white", "HIT BIT", 11, above(-129, 50, -36)),
      ...printed("console-white", "HOME COMPUTER HB-75", 3.2, above(12, 50, -47), { only: "mesh" }),
      ...[[-62, -39, 14], [-44, -39, 14], [-22, -39, 19], [4, -39, 19], [4, -32, 19], [25, -39, 10], [25, -32, 10], [37, -36, 11], [-32, -32, 54]].map(([x, z, w]) => sheet("console-mist", at(0, 0, w, 5, 0.8), above(x, 50, z), { weight: 0.3, lift: 0.05, only: "mesh" })),
      ...[[-62, -39, 13], [-44, -39, 13], [-22, -39, 18], [4, -39, 18], [4, -32, 18], [25, -39, 9], [25, -32, 9], [37, -36, 10], [-32, -32, 53]].map(([x, z, w]) => fleck("console-night", above(x, 50.1, z), w, 4, 0.5)),
      flat("console-pitch", above(100, 50, -52), 110, 6, 1, 0.2),
      flat("console-pitch", above(100, 50, -38), 108, 18, 2, 0.25),
      flat("console-ash", above(100, 50, -38), 90, 11, 1, 0.45),
      ...printed("console-grey", "CARTRIDGE", 4, above(100, 50.4, -38), { only: "mesh" }),
      ...printed("band-red", "CAUTION", 3.4, above(173, 50, -46), { only: "mesh" }),
      ...[-41, -37].map((z) => fleck("band-red", above(173, 50, z), 32, 1.4, 0.4)),
      flat("console-silver", above(172, 50, -29), 14, 2.6, 0.8, 0.3),
      // behind: the printer, recorder, video and power sockets under the vents, and the second slot
      ...sockets("centronics-36", [back(130, 26, -119.3)]),
      ...sockets("din-8", [back(46, 26, -119.3)]),
      ...sockets("rca", [back(22, 26, -119.3), back(4, 26, -119.3)]),
      sheet("hole", at(0, 0, 104, 11, 2), back(-66, 27, -119.2), { lift: 0.2 }),
      ...sockets("din-5", [back(14, 40, -119.3)]),
      ...sockets("barrel", [back(-156, 26, -119.3)]),
      vents("console-night", 14, 6, 2.6, 8, back(104, 45, -119.2)),
      vents("console-night", 14, 6, 2.6, 8, back(-104, 45, -119.2)),
    ],
  });
}

export function hitBitF1(): Gadget {
  const dark = "console-ash";
  const keys = twoTone(-28, 40, 15.25, 18.4, "console-pitch", [
    "+escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash +backspace:1.35",
    "+tab:1.5 q w e r t y u i o p bracket-left bracket-right +return:1.25 _0.5",
    "+control:1.75 a s d f g h j k l semicolon quote backquote +return-low:1.3 _0.2",
    "+shift:2.25 z x c v b n m comma period slash +shift-right:1.9 dead _0.1",
    "_1 +caps-lock +graph:1.25 space:7.5 +code:1.25 _3.25",
  ]);
  return keyboard({
    size: [376, 231, 20, 34], corner: 7, body: dark, caps: "console-coal", well: "console-night", shape: { high: 6.4, side: 2, front: 2.4, back: 1.2, dish: 0.4, round: 0.8 }, travel: 3, legends: "compact", unit: 18.4,
    blocks: [keys.block],
    extra: (on) => [
      ...keys.keys(on),
      // the cursor pad and the red key under it, at the right of the block
      fleck("console-night", on(152, 22, 0.1), 56, 56, 2, 0.2),
      ...wedges("console-pitch", on, 152, 22, 25),
      ...cap("console-red", on, 132, 62, 13, 13, "stop"),
      ...printed("console-white", "SONY", 8, on(104, 98, 0.4)),
      fleck("console-red", on(-148, 94, 0.1), 12, 11, 2, 0.3), fleck("console-white", on(-148, 92, 0.2), 8, 3, 0.6, 0.45),
      // the raised back, and the red rail lying across it with its pale function keys
      slab(dark, at(0, -79, 376, 74, 4), 12, 52, 2.5),
      slab("console-brick", at(0, -37, 352, 24, 3), 26, 60, 3),
      slab("console-brick", at(-168, -25, 18, 46, 3), 8, 58, 3),
      ...[-132, -108, -84, -60, -36, -8, 16, 40, 64, 88].map((x, i) => slab("console-pale", at(x, -22.5, 19, 9, 1), 30, 37, 1, { press: { names: [`f${i + 1}`], travel: 1.2 } })),
      fleck("console-scarlet", above(-105, 60, -37), 88, 5, 1.5, 0.2),
      fleck("console-white", above(-34, 60, -37), 30, 2.2, 0.5),
      ...printed("console-white", "MSX 2", 7, above(-146, 52, -82)),
      ...printed("console-white", "HIT BIT", 7, above(-86, 52, -82)),
      ...printed("console-mist", "HB-F1", 5, above(-66, 52, -68), { only: "mesh" }),
      flat("console-pitch", above(72, 52, -76), 118, 30, 2, 0.2), flat("hole", above(72, 52, -76), 104, 12, 1.5, 0.4),
      // behind: the big slot, then the sockets and the switch under a band of vents
      sheet("console-pitch", at(0, 0, 112, 24, 2), back(112, 24, -116.2), { weight: 0.5, lift: 0.2 }),
      sheet("hole", at(0, 0, 100, 13, 1.5), back(112, 22, -116.3), { weight: 0.5, lift: 0.4 }),
      ...sockets("din-8", [back(36, 27, -116.3)]),
      ...sockets("centronics-36", [back(-6, 27, -116.3)]),
      ...sockets("rca", [back(-44, 30, -116.3), back(-60, 30, -116.3), back(-60, 18, -116.3)]),
      sheet("hole", at(0, 0, 13, 13, 6.5), back(-86, 27, -116.3), { lift: 0.2 }),
      ...sockets("barrel", [back(-112, 27, -116.3)]),
      sheet("console-night", at(0, 0, 16, 16, 2), back(-148, 30, -116.2), { weight: 0.5, lift: 0.4 }),
      ...Array.from({ length: 17 }, (_, i) => fleck("console-night", back(-100 + i * 10, 44, -116.2), 3, 7, 1.4)),
      ...[-1, 1].map((i) => stud("rubber", 6, 2, 0.5, place(i * 150, 0.5, -80, 90, 0, 0), { only: "mesh", weight: 0 })),
    ],
  });
}

export function fsA1(): Gadget {
  const black = "console-pitch";
  const keys = twoTone(-31, 27, 15.25, 17.6, "console-coal", [
    "+escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash +backspace:1.35",
    "+tab:1.5 q w e r t y u i o p bracket-left bracket-right +return:1.25 _0.5",
    "+control:1.75 a s d f g h j k l semicolon quote backquote +return-low:1.3 _0.2",
    "+shift:2.25 z x c v b n m comma period slash +shift-right:1.9 _1.1",
    "_2.25 +caps-lock +graph space:7.5 +code _3.5",
  ]);
  return keyboard({
    size: [368, 208, 20, 36], corner: 9, body: black, caps: "console-ash", well: "console-night", shape: { high: 6.6, side: 2, front: 2.4, back: 1.2, dish: 0.5, round: 0.8 }, travel: 3, legends: "compact", unit: 17.6,
    blocks: [keys.block],
    extra: (on) => [
      ...keys.keys(on),
      // the orange letters of its keys
      ...["1234567890", "qwertyuiop", "asdfghjkl", "zxcvbnm"].flatMap((row, r) => [...row].flatMap((sign, i) => printed("console-orange", sign.toUpperCase(), 6, on(-31 - 15.25 * 8.8 + ([1.5, 2, 2.25, 2.75][r] + i) * 17.6, 27 + (r - 2) * 17.6, 7.4), { only: "mesh" }))),
      ...Array.from({ length: 10 }, (_, i) => cap("console-coal", on, -149 + i * 25.4, -35, 23, 9, i < 5 ? `f${i + 1}` : ["stop", "home", "select", "insert", "delete"][i - 5])).flat(),
      ...Array.from({ length: 10 }, (_, i) => printed("console-orange", ["F6/F1", "F7/F2", "F8/F3", "F9/F4", "F10/F5", "STOP", "CLS/HOME", "SELECT", "INS", "DEL"][i], 2.8, on(-149 + i * 25.4, -35, 5), { only: "mesh" })).flat(),
      // the cursor pad, its red lamp and the round key under it
      flat("console-night", on(128, -6, 0.1), 58, 58, 3, 0.2),
      ...wedges("console-coal", on, 128, -6, 26),
      ...[[0, -17], [17, 0], [0, 17], [-17, 0]].map(([x, z]) => fleck("console-orange", on(128 + x, -6 + z, 4.2), 6, 6, 3)),
      stud("console-coal", 8, 4, 1.5, on(98, 44), { press: { names: ["pause"], travel: 1 } }),
      stud("console-red", 1.6, 1, 0.5, on(125, -42)),
      // the names along the back with the orange rule, and the cartridge lid at the right
      ...printed("console-orange", "Panasonic", 8, on(-138, -84, 0.4)),
      ...printed("console-orange", "A1", 17, on(-86, -80, 0.4)),
      ...printed("console-mist", "Personal Computer FS-A1", 3.6, on(-38, -75, 0.4)),
      ...printed("console-orange", "MSX 2", 6, on(32, -75, 0.4)),
      flat("console-ash", on(106, -80, 0.1), 112, 40, 2, 0.3), flat("hole", on(106, -64, 0.2), 20, 4, 2, 0.45),
      fleck("console-orange", on(-8, -59, 0.1), 330, 1.6, 0.5, 0.4),
      flat("console-white", on(104, 78, 0.1), 50, 11, 0.8, 0.25), flat("console-night", on(104, 78, 0.2), 47, 9, 0.6, 0.45),
      // the two controller sockets on the right side, and the sockets behind
      ...sockets("de-9", [place(184.2, 18, -18, 0, 90, 0), place(184.2, 18, -48, 0, 90, 0)]),
      ...sockets("centronics-36", [back(80, 20, -104.2)]),
      ...sockets("din-8", [back(20, 20, -104.2)]),
      ...sockets("rca", [back(-10, 20, -104.2), back(-30, 20, -104.2), back(-50, 20, -104.2)]),
      ...sockets("barrel", [back(-120, 20, -104.2)]),
    ],
  });
}

export function fsA1Gt(): Gadget {
  const grey = "console-slate";
  const keys = twoTone(-44, 40, 15.25, 17.4, "key-taupe", [
    "+escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash +backspace:1.35",
    "+tab:1.5 q w e r t y u i o p bracket-left bracket-right +return:1.25 _0.5",
    "+control:1.75 a s d f g h j k l semicolon quote backquote +return-low:1.3 _0.2",
    "+shift:2.25 z x c v b n m comma period slash underscore +shift-right:1.9",
    "_1 +caps-lock +graph +clear space:5.5 +execute:2.2 +code +alt:1.3",
  ]);
  const pad = ["7", "8", "9", "slash", "4", "5", "6", "asterisk", "1", "2", "3", "minus", "0", "period", "comma", "plus"];
  return keyboard({
    size: [415, 262, 22, 40], corner: 10, body: grey, caps: "console-buff", well: "console-grey", shape: { high: 6.8, side: 2, front: 2.6, back: 1.2, dish: 0.5, round: 0.8 }, travel: 3, legends: "compact", unit: 17.4,
    blocks: [keys.block],
    extra: (on) => [
      ...keys.keys(on),
      ...[-162, -139, -116, -93, -70, -40, -17, 11, 34, 57].flatMap((x, i) => cap("key-taupe", on, x, -16, 21, 10, ["f1", "f2", "f3", "f4", "f5", "stop", "home", "select", "insert", "delete"][i])),
      ...pad.flatMap((name, i) => cap("key-taupe", on, 113 + (i % 4) * 17.4, -12 + Math.floor(i / 4) * 17.4, 15, 15, `pad-${name}`)),
      flat("console-grey", on(139, 79, 0.1), 80, 52, 3, 0.2),
      ...cap("key-taupe", on, 139, 62, 24, 17, "arrow-up"), ...cap("key-taupe", on, 139, 96, 24, 17, "arrow-down"),
      ...cap("key-taupe", on, 116, 79, 24, 17, "arrow-left"), ...cap("key-taupe", on, 162, 79, 24, 17, "arrow-right"),
      flat("console-night", on(-162, 76, 0.1), 46, 16, 1.5, 0.25), ...printed("console-white", "MSX VIEW", 6, on(-162, 76, 0.5), { only: "mesh" }),
      ...printed("console-grey", "Panasonic", 9, on(0, 108, 0.4), { only: "mesh" }),
      // the raised back: the glossy black band with its names, sliders and lamps, then the finned deck behind it
      slab(grey, at(0, -66, 388, 50, 6), 12, 58, 4),
      sheet("console-night", at(0, 0, 376, 23, 2), place(0, 46, -40.8), { weight: 0.6, lift: 0.3 }),
      ...printed("console-gold", "A1", 9, place(-168, 42, -40.2), { only: "mesh" }),
      ...printed("console-gold", "GT", 15, place(-139, 46, -40.2)),
      sheet("led-red", at(0, 0, 3, 3, 1.5), place(-108, 50, -40.2), { lift: 0.2 }),
      ...[-70, -16].map((x, i) => sheet("console-ash", at(0, 0, [52, 22][i], 6, 1), place(x, 42, -40.2), { lift: 0.3 })),
      sheet("console-white", at(0, 0, 3.6, 13, 1), place(5, 46, -40.2), { lift: 0.4 }),
      ...printed("console-white", "PCM", 5, place(38, 50, -40.2), { only: "mesh" }),
      ...printed("console-aqua", "MIDI", 8, place(64, 46, -40.2)),
      ...Array.from({ length: 6 }, (_, i) => sheet("console-mist", at(0, 0, 18, 7, 0.6), place(96 + i * 17, 46, -40.2), { weight: 0.3, lift: 0.3, only: "mesh" })),
      slab(grey, at(0, -109, 370, 40, 3), 12, 52, 3),
      ...Array.from({ length: 24 }, (_, i) => body(grey, at(-172 + i * 15, -123, 8, 16, 0), 52, 58, {}, place(0, 0, 0, -90, 0, 0), { only: "mesh" })),
      flat("console-mist", above(-35, 52, -104), 128, 26, 2, 0.2),
      ...printed("console-night", "PERSONAL COMPUTER FS-A1GT", 3.6, above(92, 52, -106), { only: "mesh" }),
      ...printed("console-night", "MSX turbo R", 4.6, above(70, 52, -97), { only: "mesh" }),
      ...printed("console-night", "DOUBLE SLOTS", 3.4, above(-142, 52, -106), { only: "mesh" }),
      ...printed("console-night", "FDD", 8, above(160, 52, -100), { only: "mesh" }),
      // the disk slot on the right side, and the sockets behind
      sheet("hole", at(0, 0, 96, 6, 1), place(194.2, 36, -70, 0, 90, 0), { weight: 0.5, lift: 0.3 }),
      sheet("key-taupe", at(0, 0, 16, 7, 1), place(194.3, 27, -44, 0, 90, 0), { weight: 0.5, lift: 0.4 }),
      ...sockets("centronics-36", [back(90, 30, -129.3)]),
      ...sockets("de-9", [back(16, 30, -129.3)]),
      ...sockets("din-8", [back(-30, 30, -129.3)]),
      ...sockets("rca", [back(-60, 30, -129.3), back(-84, 30, -129.3)]),
      ...sockets("barrel", [back(-140, 30, -129.3)]),
    ],
  });
}

export const MSX_TWO_COMPUTERS = {
  "sony-hitbit-hb-75": hitBit75,
  "sony-hb-f1": hitBitF1,
  "panasonic-fs-a1": fsA1,
  "panasonic-fs-a1gt-turbor": fsA1Gt,
};
