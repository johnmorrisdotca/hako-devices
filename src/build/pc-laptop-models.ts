// The rows of the PC laptops the laptop builder draws (laptop.ts), one family after another. A ThinkPad's matte case, red pointing stick and two blocks for hinges
// are data here like everything else. What each row was traced from is in data/drawn-from.json.
import { PACKS } from "../laptop-moving.ts";
import type { Port } from "./laptop-features.ts";
import type { LaptopSpec } from "./laptop.ts";

// The small ThinkPad of 2011 and 2012: a thick wedge, silver hinge caps, and all its sockets down the two sides.
const X2_RIGHT: Port[] = [["lock", 25], ["jack", 139], ["ethernet", 157], ["sd", 185, { y: 15 }], ["usba", 178, { y: 8, tongue: "button-yellow" }]];
const X220: LaptopSpec = {
  size: [305, 206.5, 27], taper: 13, radius: 6, shell: "matt-black", lid: 7, frame: "matt-black",
  keys: { u: 19, gap: 2.2, layout: "thinkpad-classic", top: 16, well: "tray", cap: "plastic-char", rise: 2.6, travel: 2.2, over: { enter: { cap: "key-blue" } } },
  pad: { w: 76, d: 43, gap: 5, x: -15 }, stick: "button-red", hinges: { w: 17, inset: 23, material: "shell-silver" },
  plates: [{ x: 49, z: 168, w: 14, d: 7, h: 1, material: "plastic-gloss" }],
  left: [["vent", 40, { long: 50 }], ["usba", 77], ["vga", 103, { sides: 16 }], ["displayport", 132], ["usba", 152], ["switch", 177, { y: 9 }], ["pccard", 172, { y: 16 }]],
  right: X2_RIGHT, rear: [["dc", 62]], screen: [277, 156], chin: 27, pack: PACKS["lenovo-thinkpad-x220"],
};
const X230: LaptopSpec = {
  ...X220, pack: PACKS["lenovo-thinkpad-x230"], keys: { ...X220.keys, layout: "thinkpad-bar", over: {}, rise: 2.2, travel: 1.9 },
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
  screen: [310, 174], chin: 26,
};

export const PC_LAPTOPS: Readonly<Record<string, LaptopSpec>> = {
  "lenovo-thinkpad-x220": X220,
  "lenovo-thinkpad-x230": X230,
  "lenovo-thinkpad-t440p": T440P,
};
