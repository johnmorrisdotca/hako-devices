// One row for every laptop drawing: its published size, the corners, the lid, the keyboard, the trackpad, the sockets down each side and the picture.
// A further model is a further row. What each row was traced from is in data/drawn-from.json.
import type { LaptopSpec, Port } from "./laptop.ts";

/** The keyboards Apple has shipped: one key pitch and the space between two caps. */
const MAGIC = { u: 19, gap: 2.6 } as const;

type Row = Omit<LaptopSpec, "size"> & Pick<LaptopSpec, "size">;

// MacBook Pro 14 and 16 inch, 2021 on: a black tray between two speaker grilles, a full row of function keys.
const PRO_PORTS: { left: Port[]; right: Port[] } = {
  left: [["magsafe", 24], ["usbc", 44], ["usbc", 58], ["jack", 74]],
  right: [["sd", 30], ["usbc", 55], ["hdmi", 73]],
};
const PRO_14: Row = { size: [312.6, 221.2, 15.5], radius: 11, shell: "shell-graphite", lid: 4.8, keys: { ...MAGIC, layout: "notch", top: 12, well: "tray" }, pad: { w: 131, d: 81 }, speakers: true, ...PRO_PORTS, screen: [302, 196], notch: 34 };
const PRO_16: Row = { size: [355.7, 248.1, 16.8], radius: 12, shell: "alu", lid: 5, keys: { ...MAGIC, layout: "notch", top: 14, well: "tray" }, pad: { w: 162, d: 101 }, speakers: true, ...PRO_PORTS, screen: [345, 223], notch: 34 };
// MacBook Air, 2022 on: the keys in a shallow recess the colour of the deck.
const AIR_13_M2: Row = {
  size: [304.1, 215, 11.3], radius: 12, shell: "shell-dark-blue", lid: 3.6,
  keys: { ...MAGIC, layout: "notch", top: 9, well: "recess" }, pad: { w: 129, d: 81, gap: 7 },
  left: [["magsafe", 30], ["usbc", 50], ["usbc", 64]], right: [["jack", 32]], screen: [290, 189], notch: 34,
};

export const LAPTOPS: Readonly<Record<string, LaptopSpec>> = {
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
  "macbook-pro-16-black": { ...PRO_16, shell: "shell-graphite" },
  // the 17-inch of 2006 to 2008: silver keys close together, a trackpad with a button, a silver frame round the picture
  "macbook-pro-17-inch": {
    size: [392, 265, 25.9], radius: 8, shell: "alu", lid: 8, open: 108,
    keys: { u: 19, gap: 2, layout: "chiclet-enter", last: "eject", top: 22, well: "recess", cap: "shell-silver", rise: 2.4, travel: 2.1 },
    pad: { w: 112, d: 70, gap: 16, button: true }, speakers: true, frame: "alu",
    left: [["magsafe", 40], ["usba", 64], ["jack", 84], ["jack", 96], ["card", 134]], right: [["usba", 42], ["firewire", 62], ["firewire", 76], ["ethernet", 96], ["dvi", 130]], screen: [367, 229],
  },
};
