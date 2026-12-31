// One row for every laptop drawing: its published size, the corners, the lid, the keyboard, the trackpad, the sockets down each side and the picture.
// A further model is a further row. What each row was traced from is in data/drawn-from.json.
import { LAPTOP_WORDS, POWERPC_LIDS } from "./laptop-words.ts";
import type { LaptopSpec, Port } from "./laptop.ts";
import { PC_LAPTOPS } from "./pc-laptop-models.ts";
import { POWERBOOKS } from "./powerbook-models.ts";

/** The keyboards Apple has shipped: one key pitch and the space between two caps. */
const MAGIC = { u: 19, gap: 2.6 } as const;

type Row = Omit<LaptopSpec, "size"> & Pick<LaptopSpec, "size">;

// MacBook Pro 14 and 16 inch, 2021 on: a black tray between two speaker grilles, a full row of function keys.
const PRO_PORTS: { left: Port[]; right: Port[] } = {
  left: [["magsafe", 24, { slim: true }], ["usbc", 44], ["usbc", 58], ["jack", 74]],
  right: [["sd", 30], ["usbc", 55], ["hdmi", 73]],
};
const PRO_14: Row = { size: [312.6, 221.2, 15.5], radius: 11, shell: "shell-graphite", lid: 4.8, keys: { ...MAGIC, layout: "notch", top: 12, well: "tray" }, pad: { w: 131, d: 81 }, speakers: true, ...PRO_PORTS, screen: [302, 196], notch: 34 };
const PRO_16: Row = { size: [355.7, 248.1, 16.8], radius: 12, shell: "alu", lid: 5, keys: { ...MAGIC, layout: "notch", top: 14, well: "tray" }, pad: { w: 162, d: 101 }, speakers: true, ...PRO_PORTS, screen: [345, 223], notch: 34 };
// The MacBook Pro of 2016 to 2022: low flat keys in a shallow recess, a wide trackpad, two or one USB-C socket a side.
const FOUR: { left: Port[]; right: Port[] } = { left: [["usbc", 30], ["usbc", 44]], right: [["usbc", 30], ["usbc", 44], ["jack", 62]] };
const TWO: { left: Port[]; right: Port[] } = { left: [["usbc", 30], ["usbc", 44]], right: [["jack", 30]] };
const BUTTERFLY = { u: 18.7, gap: 1.6, top: 14, well: "recess", rise: 1, travel: 0.8 } as const;
const SCISSOR = { u: 18.7, gap: 2.6, top: 14, well: "recess" } as const;
const PRO_13_2016: Row = { size: [304, 212.3, 15], radius: 10, shell: "alu", lid: 4.5, keys: { ...BUTTERFLY, layout: "touchbar" }, pad: { w: 134, d: 83 }, speakers: true, ...FOUR, screen: [286, 179] };
const PRO_13_2020: Row = { ...PRO_13_2016, size: [304, 212.3, 15.5], keys: { ...SCISSOR, layout: "touchbar-escape" } };
const PRO_15_2016: Row = { size: [349.2, 240.8, 15.5], radius: 11, shell: "alu", lid: 4.6, keys: { ...BUTTERFLY, u: 19, top: 18, layout: "touchbar" }, pad: { w: 160, d: 100 }, speakers: true, ...FOUR, screen: [332, 208] };
// The Retina MacBook Pro of 2012 to 2015: black keys over a black tray, MagSafe and HDMI.
const RETINA_PORTS: { left: Port[]; right: Port[] } = { left: [["magsafe", 30, { slim: true }], ["minidp", 52], ["minidp", 66], ["usba", 83], ["jack", 100]], right: [["sd", 40], ["hdmi", 70], ["usba", 92]] };
const RETINA_KEYS = { u: 19, gap: 2.8, layout: "chiclet", last: "power", top: 18, well: "tray" } as const;
const RETINA_13: Row = { size: [314, 219, 18], radius: 12, shell: "alu", lid: 5, keys: RETINA_KEYS, pad: { w: 105, d: 77 }, speakers: true, ...RETINA_PORTS, screen: [286, 179] };
// The unibody MacBook Pro of 2008 to 2012: each key in a hole of its own, the sockets all on the left and the disc slot on the right.
const UNIBODY_KEYS = { u: 19, gap: 3, layout: "chiclet", last: "eject", top: 20, well: "holes" } as const;
const UNIBODY_LEFT: Port[] = [["magsafe", 36], ["ethernet", 56], ["firewire", 73], ["minidp", 87], ["usba", 102], ["usba", 119], ["sd", 141], ["jack", 162]];
const UNIBODY_13: Row = { size: [325, 227, 24.1], radius: 14, shell: "alu", lid: 6, open: 108, keys: UNIBODY_KEYS, pad: { w: 105, d: 76 }, left: UNIBODY_LEFT, right: [["optical", 110], ["lock", 190]], screen: [286, 179] };
const UNIBODY_15: Row = { ...UNIBODY_13, size: [364, 249, 24.1], keys: { ...UNIBODY_KEYS, top: 24 }, speakers: true, screen: [332, 208] };
// The first aluminium MacBook Pros, 2006 to 2008: silver keys close together, a trackpad with a button, a silver frame round the picture.
const SILVER_KEYS = { u: 19, gap: 2, layout: "chiclet-enter", last: "eject", top: 22, well: "recess", cap: "shell-silver", rise: 2.4, travel: 2.1 } as const;
// The MacBook Air of 2010 to 2017: a wedge, black keys each in its own hole.
const AIR_KEYS = { u: 19, gap: 2.8, layout: "chiclet", last: "power", top: 16, well: "holes", rise: 1.4, travel: 1.2 } as const;
const AIR_13_2010: Row = { size: [325, 227, 17], taper: 2.2, radius: 12, shell: "alu", lid: 4.2, keys: AIR_KEYS, pad: { w: 105, d: 76 }, left: [["magsafe", 26], ["usba", 48], ["jack", 68]], right: [["sd", 40], ["usba", 68], ["minidp", 86]], screen: [286, 179], frame: "alu" };
const AIR_13_2018: Row = { size: [304, 212.3, 15.5], taper: 2, radius: 11, shell: "alu", lid: 3.8, keys: { ...BUTTERFLY, layout: "butterfly", top: 12 }, pad: { w: 125, d: 82 }, speakers: true, left: [["usbc", 28], ["usbc", 42]], right: [["jack", 30]], screen: [286, 179] };
// The white and black polycarbonate MacBook of 2006 to 2009.
const WHITE: Row = { size: [325, 227, 27.5], radius: 14, shell: "plastic-white", lid: 7, open: 108, keys: { u: 19, gap: 3, layout: "chiclet-enter", last: "eject", top: 24, well: "holes", cap: "plastic-white", rise: 2.2, travel: 1.9 }, pad: { w: 105, d: 66, gap: 18, button: true }, left: [["magsafe", 34], ["ethernet", 54], ["minidp", 72], ["firewire", 86, { firewire400: true }], ["usba", 102], ["usba", 119], ["jack", 140], ["jack", 154]], right: [["optical", 120]], screen: [286, 179], frame: "plastic-white" };
// MacBook Air, 2022 on: the keys in a shallow recess the colour of the deck.
const AIR_13_M2: Row = {
  size: [304.1, 215, 11.3], radius: 12, shell: "shell-dark-blue", lid: 3.6,
  keys: { ...MAGIC, layout: "notch", top: 9, well: "recess" }, pad: { w: 129, d: 81, gap: 7 },
  left: [["magsafe", 30, { slim: true }], ["usbc", 50], ["usbc", 64]], right: [["jack", 32]], screen: [290, 189], notch: 34,
};

// The Surface Laptop: a thin wedge in a 3:2 shape, keys in a shallow recess, two sockets and a jack on the left and the flat magnetic connector on the right.
const SURFACE_KEYS = { u: 18.9, gap: 3, layout: "surface", last: "power", top: 16, well: "recess", cap: "plastic-dove-grey", rise: 1.4, travel: 1.4 } as const;
const SURFACE_13: Row = { size: [308, 223, 14.5], taper: 3, radius: 10, shell: "alu", lid: 4.4, keys: SURFACE_KEYS, pad: { w: 112, d: 76 }, left: [["usba", 34], ["usbc", 52], ["jack", 68]], right: [["connect", 42]], screen: [285.6, 190.4] };
const SURFACE_15: Row = { ...SURFACE_13, size: [339.5, 244, 14.7], radius: 11, keys: { ...SURFACE_KEYS, top: 22 }, pad: { w: 115, d: 80 }, screen: [317, 211] };
const SURFACE_138: Row = { ...SURFACE_13, size: [301, 220, 17.5], radius: 12, keys: { ...SURFACE_KEYS, layout: "surface-copilot", cap: "plastic-light-grey" }, left: [["usba", 34], ["usbc", 52], ["usbc", 66]], right: [["jack", 30], ["connect", 52]], screen: [292, 195] };
const SURFACE_715: Row = { ...SURFACE_138, size: [329, 239, 18.3], keys: { ...SURFACE_138.keys, top: 22 }, pad: { w: 115, d: 80 }, right: [["jack", 30], ["connect", 52], ["sd", 86]], screen: [317, 211] };
// The Laptop 6 has the Copilot key, is a little thicker, and the 15-inch one has its jack on the right with the magnetic connector behind it.
const SURFACE_6_13: Row = { ...SURFACE_13, size: [308, 223, 16.7], keys: { ...SURFACE_KEYS, layout: "surface-copilot" } };
const SURFACE_6_15: Row = { ...SURFACE_15, size: [340, 244, 16.9], keys: { ...SURFACE_15.keys, layout: "surface-copilot" }, left: [["usba", 34], ["usbc", 52], ["usbc", 66]], right: [["connect", 42], ["jack", 70]] };
const SURFACE_GO: Row = { size: [278.2, 205.7, 15.7], taper: 2.5, radius: 9, shell: "alu", lid: 4.6, keys: { ...SURFACE_KEYS, u: 17.3, top: 16, cap: "plastic-mid-grey" }, pad: { w: 105, d: 70 }, left: [["usba", 32], ["usbc", 50], ["jack", 64]], right: [["connect", 40]], screen: [262, 175] };

// The Surface Laptop Studio: black keys on a silver deck, a wide trackpad and a long run of vents down each side. The screen's back folds at a hinge across its middle.
const SURFACE_STUDIO_LAPTOP: Row = {
  size: [323.3, 228.3, 18.9], radius: 9, shell: "alu", lid: 6.4, keys: { ...SURFACE_KEYS, top: 24, cap: "plastic-char" }, pad: { w: 128, d: 84 }, frame: "black-glass",
  left: [["usbc", 42], ["usbc", 58], ["vent", 140, { long: 120 }]], right: [["connect", 52], ["jack", 74], ["vent", 150, { long: 100 }]], screen: [304.4, 203], lidSeam: 0.46,
};
// The second one is thicker, and has a USB-A socket ahead of its two USB-C ones and a microSD slot on the right.
const SURFACE_STUDIO_LAPTOP_2: Row = {
  ...SURFACE_STUDIO_LAPTOP, size: [323, 230, 22],
  left: [["usba", 40], ["usbc", 58], ["usbc", 72], ["vent", 145, { long: 120 }]], right: [["connect", 46], ["jack", 70], ["microsd", 88], ["vent", 155, { long: 100 }]],
};

// The Surface Book: a thin magnesium base on a fulcrum hinge of ridged links that curls like a watch strap, and a screen that lifts away. The places of the sockets are estimates.
const SURFACE_BOOK: Row = {
  size: [312, 232, 23], taper: 7, radius: 6, shell: "alu", lid: 7.7, keys: { ...SURFACE_KEYS, top: 24, cap: "plastic-light-grey" }, pad: { w: 107, d: 72 }, frame: "black-glass",
  fulcrum: { n: 5, pitch: 4.6, lift: 5.5 },
  left: [["usba", 40], ["usba", 60], ["sd", 84]], right: [["minidp", 40], ["connect", 62]], screen: [285.6, 190.4],
};
const SURFACE_BOOK_2: Row = { ...SURFACE_BOOK, right: [["usbc", 40], ["connect", 62]] };
const SURFACE_BOOK_15: Row = { ...SURFACE_BOOK_2, size: [343, 251, 23], keys: { ...SURFACE_BOOK.keys, top: 30 }, pad: { w: 115, d: 80 }, screen: [317, 211] };

// The white iBooks of 2001 to 2006, 12 and 14 inch: white keys in a white case, the sockets down the left and the disc on the right. The lid shuts with a hook.
const IBOOK_LEFT: Port[] = [["lock", 12], ["modem", 28], ["ethernet", 46], ["firewire", 62, { firewire400: true }], ["usba", 79], ["usba", 97], ["minivga", 116], ["jack", 133], ["vent", 172, { long: 50 }]];
const IBOOK_KEYS = { u: 18.6, gap: 1.8, layout: "g4", top: 16, well: "recess", cap: "plastic-white", shade: "plastic-light-grey", rise: 2.2, travel: 2 } as const;
const IBOOK_12: Row = {
  frame: "plastic-white", size: [285, 230, 34], radius: 18, shell: "plastic-white", lid: 8, open: 108, keys: IBOOK_KEYS, pad: { w: 90, d: 60, gap: 16, button: true },
  latch: true, bar: "plastic-white", catch: [4, 40], button: [89, 9, 6, "plastic-white"], left: IBOOK_LEFT, right: [["optical", 122]], screen: [246, 184],
};
// the 14-inch has a deeper deck behind its keys, with a round patch of speaker holes at each end
const IBOOK_14: Row = {
  ...IBOOK_12, size: [323, 259, 34], keys: { ...IBOOK_KEYS, u: 19, top: 34 }, pad: { w: 100, d: 68, gap: 18, button: true }, screen: [286, 214],
  catch: [8, 42], button: [105, 16, 6, "plastic-white"], grilles: [{ x: -134, z: 18, w: 18, d: 16, oval: true }, { x: 134, z: 18, w: 18, d: 16, oval: true }],
};
// The aluminium PowerBook G4s of 2003 to 2005: silver keys close together and a trackpad with a button, a hook in the lid and a catch at the front.
const POWERBOOK_KEYS = { ...SILVER_KEYS, layout: "g4", cap: "visor-silver" } as const;
const POWERBOOK_12: Row = {
  words: [["chin", "PowerBook G4", 0, 0, 4, "alu-dark"]],
  size: [277, 219, 30], radius: 8, shell: "alu", lid: 7, open: 108, keys: { ...POWERBOOK_KEYS, u: 18.4, top: 18 }, pad: { w: 90, d: 58, gap: 15, button: true }, frame: "alu",
  latch: true, bar: "alu", catch: [6, 40], button: [112, 9, 4.5, "steel"],
  left: [["power", 14], ["modem", 30], ["ethernet", 48], ["firewire", 64, { firewire400: true }], ["usba", 81], ["usba", 98], ["minidvi", 116], ["jack", 134]], right: [["optical", 112]], screen: [246, 184],
};
// the first 12-inch gave its picture through mini-VGA
const POWERBOOK_12_FIRST: Row = { ...POWERBOOK_12, left: POWERBOOK_12.left?.map(([kind, ...rest]) => [kind === "minidvi" ? "minivga" : kind, ...rest]) };
const POWERBOOK_15: Row = {
  words: [["chin", "PowerBook G4", 0, 0, 4.6, "alu-dark"]],
  size: [348, 241, 28], radius: 8, shell: "alu", lid: 7.5, open: 108, keys: POWERBOOK_KEYS, pad: { w: 112, d: 68, gap: 16, button: true }, speakers: true, frame: "alu",
  latch: true, bar: "alu", catch: [-9, 40], slot: [97, 128], button: [150, 33, 6, "steel"],
  left: [["power", 16], ["modem", 34], ["ethernet", 54], ["firewire", 72], ["usba", 90], ["pccard", 134]], right: [["jack", 26], ["usba", 44], ["firewire", 62, { firewire400: true }], ["dvi", 96]], screen: [322, 214],
};
// The 17-inch one is the 15-inch case drawn out, its sockets in the same order.
const POWERBOOK_17: Row = { ...POWERBOOK_15, size: [392, 259, 26], keys: { ...POWERBOOK_KEYS, top: 26 }, pad: { w: 125, d: 76, gap: 18, button: true }, catch: [-9, 40], slot: [112, 128], button: [170, 36, 6, "steel"], screen: [366, 229] };
// The titanium PowerBook G4 of 2001 and 2002: black keys, a satin titanium deck and lid inside a paler frame, a patch of speaker holes each side of the keys,
// and a slot for discs in the front.
const TITANIUM: Row = {
  words: [["chin", "PowerBook G4", 0, 0, 4.6, "alu-dark"]],
  size: [341, 241, 26], radius: 7, shell: "console-silver", deck: "shell-titanium", rim: 9, lidTop: "shell-titanium", lid: 6, open: 108,
  keys: { u: 18.8, gap: 1.8, layout: "g4", top: 22, well: "recess", cap: "plastic-charcoal", rise: 2, travel: 2 },
  pad: { w: 96, d: 62, gap: 18, button: true, mat: "shell-titanium" }, frame: "shell-titanium",
  latch: true, bar: "console-white", catch: [11, 40], slot: [106, 118], button: [153, 37, 6, "steel"],
  grilles: [{ x: -149, z: 66, w: 18, d: 34 }, { x: 149, z: 72, w: 18, d: 34 }],
  left: [["vent", 34, { long: 30 }], ["pccard", 84]], right: [["lock", 20], ["vent", 58, { long: 40 }]], rear: [["slots", 200]], screen: [322, 214],
};
/** One row for each of the models that share a body. */
const each = (body: Row, keys: string): Record<string, Row> => Object.fromEntries(keys.split(" ").map((key) => [key, body]));

const BODIES: Readonly<Record<string, LaptopSpec>> = {
  // the first Surface Laptop has its palm rest in fabric
  "surface-laptop": { ...SURFACE_13, deck: "plastic-mid-grey", left: [["usba", 34], ["minidp", 52], ["jack", 68]] },
  "surface-laptop-3-13-5-inch": SURFACE_13,
  "surface-laptop-6-13-5-inch": SURFACE_6_13,
  "surface-laptop-3-15-inch": SURFACE_15,
  "surface-laptop-6-15-inch": SURFACE_6_15,
  "surface-laptop-7th-edition-13-8-inch": SURFACE_138,
  "surface-laptop-7th-edition-15-inch": SURFACE_715,
  "surface-laptop-go": SURFACE_GO,
  "surface-book": SURFACE_BOOK,
  "surface-laptop-studio": SURFACE_STUDIO_LAPTOP,
  "surface-laptop-studio-2": SURFACE_STUDIO_LAPTOP_2,
  "surface-book-2-13-5-inch": SURFACE_BOOK_2,
  "surface-book-2-15-inch": SURFACE_BOOK_15,
  // the 13-inch Air of 2020: half-height function keys, a speaker grille each side
  macbook: {
    size: [304, 215, 11.3], radius: 12, shell: "alu", lid: 3.8,
    keys: { ...MAGIC, layout: "magic", top: 12, well: "recess" }, pad: { w: 135, d: 84 }, speakers: true,
    left: [["usbc", 40], ["usbc", 55]], right: [["jack", 38]], screen: [286, 179],
  },
  "macbook-air-13": AIR_13_M2,
  "macbook-air-13-silver": { ...AIR_13_M2, shell: "alu" },
  "macbook-pro-14": PRO_14,
  "macbook-pro-14-silver": { ...PRO_14, shell: "alu" },
  "macbook-pro-16": PRO_16,
  "macbook-pro-16-black": { ...PRO_16, shell: "shell-graphite", folds: true },
  // the 17-inch of 2006 to 2008: silver keys close together, a trackpad with a button, a silver frame round the picture
  "macbook-pro-17-inch": {
    size: [392, 265, 25.9], radius: 8, shell: "alu", lid: 8, open: 108,
    keys: { u: 19, gap: 2, layout: "chiclet-enter", last: "eject", top: 22, well: "recess", cap: "shell-silver", rise: 2.4, travel: 2.1 },
    pad: { w: 112, d: 70, gap: 16, button: true }, speakers: true, frame: "alu",
    left: [["magsafe", 40], ["usba", 64], ["jack", 84], ["jack", 96], ["expresscard", 134]], right: [["usba", 42], ["firewire", 62, { firewire400: true }], ["firewire", 76], ["ethernet", 96], ["dvi", 130]], screen: [367, 229],
  },
  "macbook-pro-13-inch-2016-four-thunderbolt-3-ports": PRO_13_2016,
  "macbook-pro-13-inch-2016-two-thunderbolt-3-ports": { ...PRO_13_2016, ...TWO, keys: { ...BUTTERFLY, layout: "butterfly" } },
  "macbook-pro-13-inch-2019-two-thunderbolt-3-ports": { ...PRO_13_2016, ...TWO },
  "macbook-pro-13-inch-2020-four-thunderbolt-3-ports": PRO_13_2020,
  "macbook-pro-13-inch-2020-two-thunderbolt-3-ports": { ...PRO_13_2020, ...TWO },
  "macbook-pro-15-inch-2016": PRO_15_2016,
  "macbook-pro-16-inch-2019": { ...PRO_15_2016, size: [357.9, 245.9, 16.3], keys: { ...SCISSOR, u: 19, top: 18, layout: "touchbar-escape" }, pad: { w: 162, d: 101 }, screen: [345, 215] },
  "macbook-pro-retina-13-inch-late-2012": { ...RETINA_13, size: [314, 219, 19] },
  "macbook-pro-retina-13-inch-late-2013": RETINA_13,
  "macbook-pro-retina-15-inch-mid-2012": { ...RETINA_13, size: [358.9, 247.1, 18], keys: { ...RETINA_KEYS, top: 24 }, screen: [332, 208] },
  "macbook-13-inch-aluminum-late-2008": { ...UNIBODY_13, left: [["magsafe", 36], ["ethernet", 56], ["usba", 76], ["usba", 93], ["minidp", 110], ["jack", 128], ["jack", 142]] },
  "macbook-pro-13-inch-mid-2010": UNIBODY_13,
  "macbook-pro-15-inch-late-2008": { ...UNIBODY_15, left: [["magsafe", 36], ["ethernet", 56], ["firewire", 73], ["minidp", 87], ["usba", 102], ["usba", 119], ["jack", 138], ["expresscard", 172]] },
  "macbook-pro-15-inch-mid-2010": UNIBODY_15,
  "macbook-pro-17-inch-mid-2010": { ...UNIBODY_15, size: [393, 267, 25], keys: { ...UNIBODY_KEYS, top: 28 }, pad: { w: 130, d: 80 }, left: [["magsafe", 36], ["ethernet", 56], ["firewire", 73], ["minidp", 87], ["usba", 102], ["usba", 119], ["usba", 136], ["jack", 155], ["jack", 170], ["expresscard", 204]], screen: [367, 229] },
  "macbook-pro-original": {
    size: [357, 243, 25.9], radius: 8, shell: "alu", lid: 8, open: 108, keys: SILVER_KEYS, pad: { w: 112, d: 68, gap: 16, button: true }, speakers: true, frame: "alu",
    left: [["magsafe", 40], ["usba", 62], ["jack", 82], ["jack", 94], ["expresscard", 132]], right: [["usba", 42], ["firewire", 60, { firewire400: true }], ["dvi", 96], ["ethernet", 130]], screen: [332, 208],
  },
  "macbook-13-inch-late-2006": { ...WHITE, left: WHITE.left?.map(([kind, ...rest]) => [kind === "minidp" ? "minidvi" : kind, ...rest]) },
  "macbook-13-inch-late-2009": { ...WHITE, size: [330.3, 231.7, 27.4], radius: 22, pad: { w: 105, d: 76 }, left: [["magsafe", 34], ["ethernet", 54], ["minidp", 72], ["usba", 89], ["usba", 106], ["jack", 126]] },
  "macbook-retina-12-inch-early-2015": { size: [280.5, 196.5, 13.1], taper: 1.6, radius: 10, shell: "alu", lid: 3.4, keys: { ...BUTTERFLY, u: 18.4, top: 9, layout: "butterfly" }, pad: { w: 112, d: 76, gap: 6 }, speakers: false, left: [["usbc", 36]], right: [["jack", 30]], screen: [259, 162] },
  "macbook-air-early-2008": { size: [325, 227, 19.4], taper: 2.5, radius: 24, shell: "alu", lid: 4.6, open: 108, keys: { ...AIR_KEYS, last: "eject" }, pad: { w: 118, d: 74 }, left: [["magsafe", 40]], right: [["usba", 56], ["microdvi", 74], ["jack", 90]], screen: [286, 179], frame: "alu" },
  "macbook-air-11-inch-late-2010": { ...AIR_13_2010, size: [300, 192, 17], keys: { ...AIR_KEYS, top: 12 }, pad: { w: 105, d: 62, gap: 5 }, right: [["usba", 44], ["minidp", 62]], screen: [257, 144] },
  "macbook-air-13-inch-late-2010": AIR_13_2010,
  "macbook-air-retina-13-inch-2018": AIR_13_2018,
  "macbook-air-m1-2020": { ...AIR_13_2018, size: [304.1, 212.4, 16.1], keys: { ...SCISSOR, layout: "magic", top: 12 } },
  "macbook-air-15-inch-m2-2023": { ...AIR_13_M2, size: [340.4, 237.6, 11.5], keys: { ...MAGIC, layout: "notch", top: 16, well: "recess" }, pad: { w: 153, d: 93, gap: 9 }, speakers: true, screen: [330, 214] },
  ...each(IBOOK_12, "ibook-dual-usb ibook-late-2001 ibook-16-vram-ibook-14-1-lcd-16-vram-12-inch ibook-opaque-16-vram-32-vram-14-1-lcd-32-vram-12-inch ibook-800-mhz-32-vram-ibook-900-mhz-32-vram-ibook-14-1-lcd-900-mhz-32-vram-12-inch ibook-g4-2003-12-inch ibook-g4-early-2004-12-inch ibook-g4-late-2004-12-inch ibook-g4-mid-2005-12-inch"),
  ...each(IBOOK_14, "ibook-14-1-lcd ibook-16-vram-ibook-14-1-lcd-16-vram-14-inch ibook-opaque-16-vram-32-vram-14-1-lcd-32-vram-14-inch ibook-800-mhz-32-vram-ibook-900-mhz-32-vram-ibook-14-1-lcd-900-mhz-32-vram-14-inch ibook-g4-2003-14-inch ibook-g4-early-2004-14-inch ibook-g4-late-2004-14-inch ibook-g4-mid-2005-14-inch"),
  ...each(POWERBOOK_12, "powerbook-g4-12-inch-dvi powerbook-g4-12-inch-1-33ghz powerbook-g4-12-inch-1-5-ghz-15-inch-1-67-1-5ghz-17-inch-1-67-ghz-12-inch powerbook-g4-12-inch-15-inch-17-inch-double-layer-sd-12-inch"),
  "powerbook-g4-12-inch": POWERBOOK_12_FIRST,
  ...each(POWERBOOK_15, "powerbook-g4-15-inch-fw800 powerbook-g4-15-inch-1-5-1-33ghz powerbook-g4-12-inch-1-5-ghz-15-inch-1-67-1-5ghz-17-inch-1-67-ghz-15-inch powerbook-g4-12-inch-15-inch-17-inch-double-layer-sd-15-inch"),
  ...each(POWERBOOK_17, "powerbook-g4-17-inch-1-33ghz powerbook-g4-17-inch powerbook-g4-17-inch-1-5ghz powerbook-g4-12-inch-1-5-ghz-15-inch-1-67-1-5ghz-17-inch-1-67-ghz-17-inch powerbook-g4-12-inch-15-inch-17-inch-double-layer-sd-17-inch"),
  ...each(TITANIUM, "powerbook-g4-2001 powerbook-g4-gigabit-ethernet powerbook-g4-1ghz-867mhz powerbook-g4-dvi"),
  ...PC_LAPTOPS,
  ...POWERBOOKS,
};

/** The bodies with each model's printed name. */
export const LAPTOPS: Readonly<Record<string, LaptopSpec>> = Object.fromEntries(
  Object.entries(BODIES).map(([key, body]) => [key, LAPTOP_WORDS[key] ? { ...body, words: LAPTOP_WORDS[key], top: POWERPC_LIDS.includes(key) ? "PowerPC" : undefined } : body]),
);
