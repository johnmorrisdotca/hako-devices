// The rows of the PC laptops the laptop builder draws (laptop.ts), one family after another. A ThinkPad's matte case, red pointing stick and two blocks for hinges
// are data here like everything else. What each row was traced from is in data/drawn-from.json.
import { PACKS } from "../laptop-moving.ts";
import type { Port } from "./laptop-features.ts";
import type { LaptopSpec } from "./laptop.ts";

// The small ThinkPad of 2011 and 2012: a thick wedge, silver hinge caps, and all its sockets down the two sides.
const X2_RIGHT: Port[] = [["lock", 25], ["jack", 139], ["ethernet", 157], ["sd", 185, { y: 15 }], ["usba", 178, { y: 8, tongue: "button-yellow" }]];
// The maker's name on the palm rest and on a corner of the lid, both set on a slant. Their places are estimates.
const thinkpad = (w: number, d: number, lid: number): NonNullable<LaptopSpec["words"]> => [
  ["deck", "ThinkPad", w / 2 - 34, d - 16, 5.2, "steel", 30],
  ["lid", "ThinkPad", w / 2 - 42, lid, 7, "steel", 30],
];

const X220: LaptopSpec = {
  size: [305, 206.5, 27], taper: 13, radius: 6, shell: "matt-black", lid: 7, frame: "matt-black",
  keys: { u: 19, gap: 2.2, layout: "thinkpad-classic", top: 16, well: "tray", cap: "plastic-char", rise: 2.6, travel: 2.2, over: { enter: { cap: "key-blue" } } },
  pad: { w: 76, d: 43, gap: 5, x: -15 }, stick: "button-red", hinges: { w: 17, inset: 23, material: "shell-silver" },
  plates: [{ x: 49, z: 168, w: 14, d: 7, h: 1, material: "plastic-gloss" }],
  left: [["vent", 40, { long: 50 }], ["usba", 77], ["vga", 103, { sides: 16 }], ["displayport", 132], ["usba", 152], ["switch", 177, { y: 9 }], ["pccard", 172, { y: 16 }]],
  right: X2_RIGHT, rear: [["dc", 62]], screen: [277, 156], chin: 27, pack: PACKS["lenovo-thinkpad-x220"],
};
const X230: LaptopSpec = {
  ...X220, pack: PACKS["lenovo-thinkpad-x230"], words: thinkpad(305, 206.5, 165).slice(1), keys: { ...X220.keys, layout: "thinkpad-bar", over: {}, rise: 2.2, travel: 1.9 },
  left: [["vent", 40, { long: 50 }], ["usba", 77, { tongue: "usb-blue" }], ["vga", 103], ["minidp", 130], ["usba", 152, { tongue: "usb-blue" }], ["switch", 177, { y: 9 }], ["pccard", 172, { y: 16 }]],
};

// The 14-inch ThinkPad of 2013: a flat slab with a clickpad in place of the buttons, its red lines along the top, and a round power button beside the keys.
const T440P: LaptopSpec = {
  size: [335, 229, 28], radius: 6, shell: "matt-black", lid: 7.5, frame: "matt-black", pack: PACKS["lenovo-thinkpad-t440p"],
  keys: { u: 19, gap: 2.2, layout: "thinkpad-clickpad", top: 16, well: "tray", cap: "plastic-char", rise: 2.2, travel: 1.8 },
  pad: { w: 100, d: 78, gap: 12, x: -11 }, stick: "button-red", hinges: { w: 25, inset: 45, material: "alu-dark" },
  plates: [
    { x: -43, z: 142, w: 28, d: 1.6, h: 0.6, r: 0.5, material: "button-red" }, { x: 21, z: 142, w: 28, d: 1.6, h: 0.6, r: 0.5, material: "button-red" },
    { x: 154, z: 34, w: 11, d: 11, h: 1, r: 5.4, material: "plastic-gloss" }, { x: 155, z: 92, w: 6, d: 15, h: 0.8, material: "plastic-gloss" },
  ],
  left: [["vent", 47, { long: 54 }], ["vga", 109], ["jack", 142], ["minidp", 158], ["usba", 175], ["usba", 199, { y: 8 }], ["sd", 199, { y: 16 }]],
  right: [["lock", 14], ["usba", 36], ["usba", 63], ["optical", 152, { y: 7 }], ["expresscard", 189, { y: 16 }]],
  screen: [310, 174], chin: 26, words: thinkpad(335, 229, 196),
};

// The 14-inch ThinkPad of 2018: thinner, the same red lines and stick. Its sockets are estimates.
const T480: LaptopSpec = {
  ...T440P, size: [336.6, 232.5, 20], lid: 6, pack: undefined, pad: { w: 100, d: 72, gap: 10 }, hinges: { w: 24, inset: 48, material: "alu-dark" },
  plates: [
    { x: -32, z: 146, w: 28, d: 1.6, h: 0.6, r: 0.5, material: "button-red" }, { x: 32, z: 146, w: 28, d: 1.6, h: 0.6, r: 0.5, material: "button-red" },
    { x: 130, z: 165, w: 14, d: 17, h: 0.8, r: 2, material: "plastic-gloss" },
  ],
  left: [["usbc", 30], ["usbc", 46], ["usba", 66], ["vent", 100, { long: 40 }]],
  right: [["jack", 38], ["sd", 60], ["usba", 84], ["usba", 104], ["hdmi", 126], ["ethernet", 148], ["lock", 168]],
  screen: [310, 174], chin: 24, words: thinkpad(336.6, 232.5, 200),
};

// The first 14-inch ThinkPad X1 Carbon of 2012: a thin black wedge with a clickpad, the red point in the keys and its sockets mostly on the right.
const X1_CARBON: LaptopSpec = {
  ...T480, size: [331, 226, 18.8], radius: 5, lid: 5.5, taper: 3.5,
  left: [["power", 22], ["vent", 58, { long: 42 }], ["usba", 98], ["switch", 122]],
  right: [["lock", 10], ["usba", 27, { tongue: "usb-blue" }], ["minidp", 42], ["jack", 56], ["sd", 85]],
  screen: [310, 174], chin: 22, words: [...thinkpad(331, 226, 195), ["lid", "X1 Carbon", -112, 24, 5.4, "steel"]],
};

// Google's two Chromebooks with a 3:2 screen: the square gunmetal one of 2013 on a single long hinge, and the thin silver one of 2017 on two. Sockets are estimates.
const CHROMEBOOK_PIXEL: LaptopSpec = {
  size: [297.7, 224.6, 16.2], radius: 3, shell: "alu-dark", lid: 6.4, frame: "black-glass",
  keys: { u: 18.8, gap: 2.6, layout: "chiclet", top: 14, well: "holes", cap: "plastic-black", rise: 1.4, travel: 1.4 },
  pad: { w: 104, d: 70, gap: 10, mat: "plastic-gloss" }, barrels: { r: 4.4, parts: [[-118, 118]], material: "alu-dark" },
  left: [["minidp", 34], ["usba", 50], ["usba", 68], ["jack", 86]], right: [["sd", 48]], screen: [271.5, 181],
};
const PIXELBOOK: LaptopSpec = {
  size: [290.4, 220.8, 10.3], radius: 6, shell: "alu", lid: 4, frame: "black-glass",
  keys: { u: 18.5, gap: 2.8, layout: "chiclet", top: 14, well: "recess", cap: "plastic-light-grey", rise: 1, travel: 1 },
  pad: { w: 110, d: 68, gap: 8, mat: "plastic-white" }, hinges: { w: 30, inset: 40, material: "alu" },
  left: [["usbc", 34], ["jack", 52]], right: [["usbc", 34]], screen: [260, 173.3],
};

// The first Eee PC, a thick white 7-inch netbook: a small screen between its two speakers, a barrel hinge and white keys. Sockets are estimates.
const EEE_701: LaptopSpec = {
  words: [["lid", "ASUS", 0, 82, 11, "steel"], ["lid", "Eee PC", 66, 28, 7, "steel"]],
  size: [225, 165, 35], radius: 11, shell: "plastic-white", taper: 9, lid: 11, frame: "plastic-white",
  keys: { u: 13.8, gap: 1.4, layout: "pc", top: 16, well: "recess", cap: "plastic-white", shade: "plastic-light-grey", rise: 1.8, travel: 1.6 },
  pad: { w: 46, d: 28, gap: 14, button: true, mat: "shell-silver" },
  barrels: { r: 6.5, parts: [[-100, -74], [-72, 72], [74, 100]], material: "plastic-white" },
  lidHoles: [-90, 90].map((x) => ({ x, cols: 6, rows: 18, z: 62, h: 0.3 })),
  left: [["power", 18], ["ethernet", 38], ["usba", 60], ["jack", 78], ["jack", 90]], right: [["sd", 32], ["usba", 58], ["usba", 76], ["vga", 104]], screen: [152, 91], chin: 22,
};

export const PC_LAPTOPS: Readonly<Record<string, LaptopSpec>> = {
  "lenovo-thinkpad-x220": X220,
  "lenovo-thinkpad-x230": X230,
  "lenovo-thinkpad-t440p": T440P,
  "lenovo-thinkpad-t480": { ...T480, folds: true },
  "lenovo-thinkpad-x1-carbon-1st-gen": X1_CARBON,
  "google-chromebook-pixel": CHROMEBOOK_PIXEL,
  "google-pixelbook": PIXELBOOK,
  "asus-eee-pc-701": EEE_701,
};
