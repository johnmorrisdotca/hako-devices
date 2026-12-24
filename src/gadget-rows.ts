// The catalogue's rows for the machines described as solids (build/gadgets/): key, name, family, size in millimetres (width, depth, height) and sockets. Pure data, and no three.js.
export const GADGET_ROWS: readonly (readonly [string, string, "classics" | "tablets-phones", readonly [number, number, number] | null, Readonly<Record<string, number>>])[] = [
  ["google-chromecast-1st-generation", "Chromecast (1st generation)", "classics", [72, 35, 12], { hdmi: 1, "usb-micro": 1 }],
  ["macintosh-keyboard", "Macintosh Keyboard", "classics", [340, 146, 64], {}],
  ["apple-usb-mouse", "Apple USB Mouse", "classics", [75, 75, 30], { "usb-a": 1 }],
  ["amazon-kindle", "Kindle (1st generation)", "tablets-phones", [135, 191, 18], { audio: 1, power: 1 }],
  ["nes-controller", "NES controller", "classics", [123.4, 53.2, 17.5], {}],
  ["snes-controller", "SNES controller", "classics", [144, 61.4, 15], {}],
];

/** Where a part that plugs into another machine meets it, in the part's own millimetres (from the middle of its foot): the place, the way it goes in and which way is up. */
export const GADGET_PLUGS: Readonly<Record<string, { at: readonly [number, number, number]; into: readonly [number, number, number]; up: readonly [number, number, number] }>> = {
  "nes-controller": { at: [-24, 11, -76], into: [0, 0, -1], up: [0, 1, 0] },
  "snes-controller": { at: [0, 8, -76], into: [0, 0, -1], up: [0, 1, 0] },
};
