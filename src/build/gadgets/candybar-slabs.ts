// Sony Ericsson's P900 and Palm's Pixi (candybar.ts says how a row is read), measured in the pixels of the photograph named in data/drawn-from.json.
import type { Candybar } from "./candybar.ts";

export const SLAB_BARS: Readonly<Record<string, Candybar>> = {
  // 2003. 115 x 57 x 24 mm. A deep blue body with silver sides, a tall screen and a silver flip keypad shut over its foot.
  "sony-ericsson-p900": {
    coarse: 2,
    size: [57, 23.9, 115],
    from: [227, 18, 893, 440],
    half: [[227, 18], [360, 23], [430, 42], [447, 95], [446, 700], [440, 858], [418, 886], [300, 893], [227, 893]],
    shell: "satin-navy",
    cap: "case-silver",
    ink: "case-ink",
    plates: [["case-silver", [[396, 45], [430, 60], [444, 100], [443, 700], [436, 850], [396, 870]], 0.2], ["case-silver", [[227, 536], [384, 547], [400, 580], [400, 893], [227, 893]], 0.4]],
    window: ["plastic-gloss", [46, 196, 392, 552, 8]],
    lcd: [57, 204, 383, 532, 3],
    screen: "lit",
    holes: [[143, 88, 283, 108, 10]],
    word: ["Sony Ericsson", 216, 174, "calc-print-white", 176],
    keys: {
      ok: { at: [101, 567, 84, 30], r: 0.45, word: "OK" },
      back: { at: [183, 572, 40, 34], r: 0.3, sign: "back" },
      clear: { at: [241, 572, 40, 34], r: 0.3, sign: "c" },
      menu: { at: [326, 567, 86, 30], r: 0.45, sign: "menu" },
    },
    numbers: { x: [96, 213, 332], y: [616, 667, 716, 765], w: 94, h: 40, r: 0.25, letters: "beside", mat: "case-silver", ink: "case-ink" },
    sides: [["right", "jog", 230, 80]],
  },
  // 2009. 111 x 55 x 11 mm. A black pebble: the screen over a small keyboard of raised keys, one of them orange.
  "palm-pixi": {
    coarse: 2,
    size: [53.6, 10.8, 111],
    from: [275, 0, 1110, 550],
    half: [[275, 0], [430, 10], [515, 55], [548, 160], [550, 950], [515, 1052], [420, 1108], [275, 1110]],
    shell: "matte-black",
    cap: "plastic-gloss",
    ink: "calc-print-white",
    window: ["plastic-gloss", [28, 90, 522, 790, 30]],
    lcd: [56, 140, 494, 740, 8],
    screen: "lit",
    holes: [[232, 45, 318, 62, 8]],
    board: {
      w: 42, h: 42, r: 0.5, bow: 14, mat: "plastic-gloss", ink: "calc-print-white", print: 1.8,
      other: ["button-yellow", "case-ink", "sym"],
      rows: [
        [850, 68, 482, "q w e r t y u i o p"],
        [908, 68, 482, "a s d f g h j k l delete"],
        [966, 68, 482, "sym z x c v b n m comma enter"],
        [1024, 130, 130, "shift"],
        [1028, 182, 182, "0"],
        [1030, 280, 280, "space*3"],
        [1028, 378, 378, "period"],
        [1022, 432, 432, "alt*1.2"],
      ],
      signs: { sym: "dot" },
    },
    keys: {},
    sides: [["left", "volume-up", 300, 90], ["left", "volume-down", 400, 90]],
  },
};
