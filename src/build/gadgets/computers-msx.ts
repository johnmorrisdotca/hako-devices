// More home computers in their keyboards, drawn from photographs: the Commodore 65, Philips VG-8020, Sinclair QL and Yamaha CX5M.
import { keyboard } from "./apple-keyboards.ts";
import { cap, flat, fleck } from "./computers-keyboards.ts";
import { printed } from "./printed.ts";
import type { Gadget } from "../solid.ts";

const MSX_ROWS = [
  "escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash backspace",
  "tab:1.5 q w e r t y u i o p bracket-left bracket-right return:1.5",
  "control:1.75 a s d f g h j k l semicolon quote backquote return-low:1.25 _0",
  "shift:2.25 z x c v b n m comma period slash shift-right:2.25 _0.5",
  "_1.5 caps-lock:1.5 graph:1.5 space:6 code:1.5 _3",
] as const;

export function commodoreSixtyFive(): Gadget {
  return keyboard({
    size: [462, 208, 30, 58], corner: 6, body: "console-bone", caps: "console-cream", well: "plastic-char", shape: { high: 7.4, side: 2.2, front: 2.8, back: 1.2, dish: 0.6, round: 0.6 }, travel: 3, legends: "commodore", unit: 19,
    blocks: [
      { x: -67, z: -32, across: 16.3, rows: ["_0.3 run-stop _1.1 escape alt caps-lock no-scroll _1 f1 f3 f5 f7 _0.9 f9 f11 f13 help"] },
      { x: -67, z: 33, across: 16.3, rows: [
        "_0.3 arrow-left 1 2 3 4 5 6 7 8 9 0 plus minus pound clear-home insert-delete",
        "_0.3 tab:1.5 q w e r t y u i o p at asterisk arrow-up restore:1.5",
        "control shift-lock a s d f g h j k l colon semicolon equal return:2 _0.3",
        "commodore shift:1.5 z x c v b n m comma period slash shift-right:1.5 cursor-up _1.3",
        "_3.1 space:9 _1.1 cursor-left cursor-down cursor-right _0.1",
      ] },
    ],
    extra: (on) => [
      ...Array.from({ length: 6 }, (_, i) => fleck("console-mist", on(0, -92 + i * 6), 440, 2, 0.4, 0.2)),
      // the three leaves of the cover over the expansion slot
      ...[125, 165, 205].map((x) => flat("console-buff", on(x, 40), 38, 76, 2, 0.2)),
      ...printed("console-night", "commodore 65", 7, on(-150, -52, 0.5)),
    ],
  });
}

export function philipsVg8020(): Gadget {
  return keyboard({
    size: [405, 215, 30, 52], corner: 6, body: "console-ash", caps: "console-grey", well: "console-night", shape: { high: 6.6, side: 2, front: 2.4, back: 1.2, dish: 0.4, round: 0.6 }, travel: 3, legends: "compact", unit: 17.6,
    blocks: [
      { x: -40, z: 36, across: 15.5, rows: MSX_ROWS },
      { x: -40, z: -18, across: 15.5, rows: ["f1:1.5 f2:1.5 f3:1.5 f4:1.5 f5:1.5 stop:1.5 _6.5"] },
    ],
    extra: (on) => [
      // the silver band across the back with its black panel, and the four cursor keys
      flat("console-silver", on(0, -70), 400, 66, 2, 0.2),
      flat("console-night", on(-52, -70), 190, 62, 1, 0.45),
      ...printed("band-red", "VG-8020", 9, on(-12, -66, 0.8)),
      ...printed("console-night", "PHILIPS", 10, on(108, -86, 0.8)),
      ...(["arrow-up", "arrow-down", "arrow-left", "arrow-right"] as const).flatMap((name, i) => cap("console-night", on, 160 + [0, 0, -19, 19][i], 40 + [-19, 19, 0, 0][i], 18, 18, name)),
    ],
  });
}

export function sinclairQl(): Gadget {
  return keyboard({
    size: [472, 138, 26, 46], corner: 4, body: "console-pitch", caps: "console-coal", well: "console-night", shape: { high: 6.4, side: 2, front: 2.4, back: 1.2, dish: 0.4, round: 1.4 }, travel: 3, legends: "compact", unit: 18,
    blocks: [
      { x: -207, z: 6, across: 1, rows: ["f1", "f2", "f3", "f4", "f5"] },
      { x: -56, z: 6, across: 15, rows: [
        "escape 1 2 3 4 5 6 7 8 9 0 minus equal pound backslash",
        "tab:1.5 q w e r t y u i o p bracket-left bracket-right _1.5",
        "caps-lock:1.75 a s d f g h j k l semicolon quote enter:2.25",
        "shift:2.25 z x c v b n m comma period slash shift-right:2.75",
        "control:1.75 arrow-left arrow-right space:7.5 arrow-up arrow-down alt:1.75",
      ] },
    ],
    extra: (on) => [
      // the two microdrives under their ribbed cover on the right
      flat("console-ash", on(156, 4), 144, 100, 3, 0.2),
      ...Array.from({ length: 8 }, (_, i) => fleck("console-night", on(156, -36 + i * 11), 140, 1.6, 0.4, 0.4)),
      ...Array.from({ length: 26 }, (_, i) => fleck("hole", on(64 + i * 6, -58), 2.6, 14, 1, 0.2)),
      ...printed("console-white", "QL", 8, on(204, 42, 0.6)),
      ...printed("band-red", "sinclair", 8, on(-196, -58, 0.5)),
    ],
  });
}

export function yamahaCx5m(): Gadget {
  return keyboard({
    size: [410, 244, 34, 66], corner: 6, body: "console-pitch", caps: "console-coal", well: "console-night", shape: { high: 6.6, side: 2, front: 2.4, back: 1.2, dish: 0.4, round: 0.6 }, travel: 3, legends: "compact", unit: 17.6,
    blocks: [
      { x: -40, z: 56, across: 15.5, rows: MSX_ROWS },
      { x: -40, z: 2, across: 15.5, rows: ["f1:1.5 f2:1.5 f3:1.5 f4:1.5 f5:1.5 stop:1.5 _6.5"] },
    ],
    extra: (on) => [
      // the cartridge slot in the raised back and the cursor keys
      flat("console-ash", on(0, -74), 396, 80, 3, 0.2),
      flat("hole", on(20, -78), 130, 18, 2, 0.45),
      ...printed("console-white", "YAMAHA", 11, on(-142, -84, 0.6)),
      ...printed("console-pale", "CX5M MUSIC COMPUTER", 6, on(-118, -62, 0.6), { only: "mesh" }),
      ...(["arrow-up", "arrow-down", "arrow-left", "arrow-right"] as const).flatMap((name, i) => cap("console-night", on, 160 + [0, 0, -19, 19][i], 52 + [-19, 19, 0, 0][i], 18, 18, name)),
    ],
  });
}

export const MSX_COMPUTERS = {
  "commodore-65-prototype": commodoreSixtyFive,
  "philips-vg-8020": philipsVg8020,
  "sinclair-ql": sinclairQl,
  "yamaha-cx5m": yamahaCx5m,
};
