// The moving parts of consoles, computers and boards listed in computer-rows.ts that belong to no family's own file.
import { typedKeys } from "./atari-keys.ts";
import type { Opening, Place, Plug } from "./moving.ts";
import type { Pressing } from "./pressings.ts";

const WOODGRAIN: Record<string, Place> = {
  cartridge: { at: [0, 85.0526, -32], into: [0, -0.8660254, -0.5], up: [0, -0.5, 0.8660254], takes: ["atari-2600-cartridge"], depth: 21, sound: "cartridge" },
};

function boardCard(at: Place["at"], into: Place["into"], up: Place["up"], full = false): Record<string, Place> {
  const name = full ? "sd-card" : "microsd-card";
  return { [name]: { at, into, up, takes: [name], depth: full ? 19.5 : 13, bare: true, behind: up[1] < 0, sound: "card-click" } };
}

function discDrive(at: Place["at"], dvd = false): Record<string, Place> {
  return {
    disc: {
      at, into: [0, -1, 0], up: [0, 0, 1], takes: dvd ? ["compact-disc", "cd-r", "dvd"] : ["compact-disc", "cd-r"],
      under: "tray", carried: true, sound: "disc",
    },
  };
}

function pocketSlot(height: number, z: number): Record<string, Place> {
  return {
    cartridge: {
      at: [0, height, z], into: [0, -1, 0], up: [0, 0, -1], takes: ["neo-geo-pocket-cartridge"],
      depth: 33.4, behind: true, sound: "cartridge",
    },
  };
}

export const COMPUTER_PLACES: Record<string, Record<string, Place>> = {
  "xbox-360-s": discDrive([-54, 41, 54], true),
  "xbox-360-e": discDrive([-55, 41, 51.5], true),
  "3do-panasonic-fz-1": discDrive([0, 54, 43]),
  "3do-panasonic-fz-10": {
    disc: { at: [-40, 32, -10], into: [0, -1, 0], up: [0, 0, 1], takes: ["compact-disc", "cd-r"], under: "lid", sound: "disc" },
  },
  "neo-geo-pocket": {
    ...pocketSlot(74, -8.4),
    "cell-1": {
      at: [38.5, 39, -5], into: [0, 0, 1], up: [0, 1, 0], takes: ["aaa-battery"],
      own: true, refit: true, under: "battery", behind: true, sound: "plug",
    },
    "cell-2": {
      at: [49.5, 39, -5], into: [0, 0, 1], up: [0, -1, 0], takes: ["aaa-battery"],
      own: true, refit: true, under: "battery", behind: true, sound: "plug",
    },
    backup: {
      at: [-43, 22, -6], into: [0, 0, 1], up: [0, 1, 0], takes: ["cr2032-battery"],
      own: true, refit: true, under: "coin", behind: true, sound: "plug",
    },
  },
  "neo-geo-pocket-color": {
    ...pocketSlot(80, -11.4),
    backup: {
      at: [-45, 24, -9.7], into: [0, 0, 1], up: [0, 1, 0], takes: ["cr2032-battery"],
      own: true, refit: true, under: "coin", behind: true, sound: "plug",
    },
  },
  "beagleboard-org-beagleboard": boardCard([-39.87, 2.4, 15.9], [1, 0, 0], [0, 1, 0], true),
  "beagleboard-org-beaglebone-ai-64": boardCard([50.8, -1.725, -20.65], [-1, 0, 0], [0, -1, 0]),
  "nvidia-jetson-tk1": boardCard([-64.5, 2.45, 35.5], [1, 0, 0], [0, 1, 0], true),
  "nvidia-jetson-agx-orin": boardCard([-55, -14.7, 31], [1, 0, 0], [0, 1, 0]),
  "nvidia-shield-tv-2019": boardCard([79.1, -11.4, 0], [-1, 0, 0], [0, 1, 0]),
  "teensy-4-1": boardCard([-30.5, 1.7, 0], [1, 0, 0], [0, 1, 0]),
  "libre-le-potato": boardCard([-42.5, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "rpi-1-model-b": boardCard([-42.8, -2.4, 0], [1, 0, 0], [0, -1, 0], true),
  "rpi-1-model-a": boardCard([-42.8, -2.4, 0], [1, 0, 0], [0, -1, 0], true),
  "rpi-1-model-a-plus": boardCard([-32.5, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "playstation-4-slim": {
    disc: { at: [-63, 23.5, 0], into: [0, -1, 0], up: [0, 0, -1], takes: ["blu-ray-disc"], enclosed: true, sound: "disc" },
  },
  "playstation-4-pro": {
    disc: { at: [-76, 37.5, 0], into: [0, -1, 0], up: [0, 0, -1], takes: ["blu-ray-disc"], enclosed: true, sound: "disc" },
  },
  "playstation-5-digital-edition": {
    stand: { at: [0, 0, -39], into: [0, 1, 0], up: [0, 0, -1], takes: ["playstation-5-stand"], sound: "plug" },
  },
  "atari-5200-two-port": {
    cartridge: { at: [0, 83, -33], into: [0, -1, 0], up: [0, 0, 1], takes: ["atari-5200-cartridge"], depth: 44, sound: "cartridge" },
  },
  "sony-d-50": {
    disc: { at: [0, 26.8, 0], into: [0, -1, 0], up: [0, 0, 1], takes: ["compact-disc", "cd-r", "mini-cd"], under: "lid", window: true, sound: "disc" },
  },
  "sony-mz-rh1": {
    disc: { at: [1.9, 7.3, -5.1], into: [0, -1, 0], up: [0, 0, 1], takes: ["minidisc"], under: "lid", sound: "disc" },
  },
  "banana-pi-bpi-m1": boardCard([-35, -2.4, -2], [1, 0, 0], [0, -1, 0], true),
  "banana-pi-bpi-m2-zero": boardCard([-28, 1.7, -2], [1, 0, 0], [0, 1, 0]),
  "banana-pi-bpi-m2-ultra": boardCard([-42.5, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m2-berry": boardCard([-39, -1.7, -1], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m2-magic": boardCard([13, -1.7, 22.2], [0, 0, -1], [0, -1, 0]),
  "banana-pi-bpi-m3": boardCard([-42.5, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m4": boardCard([-41.5, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m5": boardCard([-38, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m6": boardCard([42, -1.7, 0], [-1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-p2-zero": boardCard([15, -1.7, 21.75], [0, 0, -1], [0, -1, 0]),
  "banana-pi-bpi-r1": boardCard([-76.5, -1.725, -36.5], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-r2": boardCard([75, -1.725, 4.25], [-1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-r64": boardCard([40, 1.725, 51.25], [0, 0, -1], [0, 1, 0]),
  "banana-pi-bpi-w2": boardCard([75, 1.725, -28.75], [-1, 0, 0], [0, 1, 0]),
  "orange-pi-r1": {
    "microsd-card": { at: [27.4, -1.7, -4.1], into: [-1, 0, 0], up: [0, -1, 0], takes: ["microsd-card"], depth: 11, bare: true, sound: "card-click" },
  },
  "orange-pi-prime": {
    "microsd-card": { at: [16, 1.7, -30.3], into: [0, 0, 1], up: [0, 1, 0], takes: ["microsd-card"], depth: 11, bare: true, behind: true, sound: "card-click" },
  },
  "beagleboard-org-beagleplay": {
    "microsd-card": { at: [38, 1.7, -3.2], into: [-1, 0, 0], up: [0, 1, 0], takes: ["microsd-card"], depth: 11, bare: true, sound: "card-click" },
  },
  "beagleboard-org-beaglebone": {
    "microsd-card": { at: [-44.7, -1.7, 6.05], into: [1, 0, 0], up: [0, -1, 0], takes: ["microsd-card"], depth: 11, bare: true, sound: "card-click" },
  },
  "beagleboard-org-beaglebone-black": {
    "microsd-card": { at: [-44.7, -1.7, 6.05], into: [1, 0, 0], up: [0, -1, 0], takes: ["microsd-card"], depth: 11, bare: true, sound: "card-click" },
  },
  "atari-400": {
    cartridge: { at: [0, 68, -51], into: [0, -1, 0], up: [0, 0, 1], takes: [], depth: 26, under: "lid", sound: "cartridge" },
  },
  "atari-800xl": {
    cartridge: { at: [0, 51.26, -61.69], into: [0, -1, 0], up: [0, 0, 1], takes: [], depth: 22, under: "front-flap", sound: "cartridge" },
  },
  "atari-520st": {
    cartridge: { at: [-235, 32, -75], into: [1, 0, 0], up: [0, 1, 0], takes: [], depth: 5, behind: true, sound: "cartridge" },
  },
  "atari-2600-darth-vader": WOODGRAIN,
  "atari-2600-light-sixer": WOODGRAIN,
  "atari-2600-cx2600-heavy-sixer": WOODGRAIN,
  "atari-2600-jr": {
    cartridge: { at: [0, 44, -26], into: [0, -1, 0], up: [0, 0, 1], takes: ["atari-2600-cartridge"], depth: 21, sound: "cartridge" },
  },
};

function tray(at: Place["at"]): Opening {
  return { hinge: { at, axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, 0, 145], sound: "tray" };
}

const swan = (y: number): Record<string, Opening> => ({
  battery: { hinge: { at: [0, y, -12.15], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -17], lift: [0, -39, 0], sound: "battery-door" },
});

export const COMPUTER_OPENINGS: Record<string, Record<string, Opening>> = {
  "xbox-360-s": {
    tray: tray([-54, 41, 130]),
    usb: { hinge: { at: [117.5, 17, 130], axis: [0, 1, 0] }, angle: 88, angleFrom: null, sound: "lid" },
  },
  "xbox-360-e": {
    tray: tray([-55, 41, 127.5]),
    usb: { hinge: { at: [116, 16, 127.5], axis: [0, 1, 0] }, angle: 88, angleFrom: null, sound: "lid" },
  },
  "3do-panasonic-fz-1": { tray: tray([0, 54, 119]) },
  "3do-panasonic-fz-10": {
    lid: { hinge: { at: [-40, 37, -87], axis: [-1, 0, 0] }, angle: 75, angleFrom: null, sound: "lid" },
  },
  "neo-geo-pocket": {
    battery: {
      hinge: { at: [44, 39, -12], axis: [1, 0, 0] }, angle: 0, angleFrom: null,
      slide: [0, -4, 0], lift: [0, -8, -22], release: "release", sound: "battery-door",
    },
    coin: { hinge: { at: [-43, 22, -12], axis: [0, 0, 1] }, angle: 0, angleFrom: null, slide: [0, 0, -15], sound: "battery-door" },
    "cell-1": { hinge: { at: [38.5, 39, -5], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -25], after: "battery", sound: "plug" },
    "cell-2": { hinge: { at: [49.5, 39, -5], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -25], after: "battery", sound: "plug" },
    backup: { hinge: { at: [-43, 22, -6], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -25], after: "coin", sound: "plug" },
  },
  "neo-geo-pocket-color": {
    battery: { hinge: { at: [46, 40, -15], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, -0.25, -1.7], lift: [0, -61, -6], sound: "battery-door" },
    coin: { hinge: { at: [-45, 24, -15], axis: [0, 0, 1] }, angle: 45, angleFrom: null, slide: [0, 0, -40], sound: "battery-door" },
    backup: { hinge: { at: [-45, 24, -9.7], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -25], after: "coin", sound: "plug" },
  },
  wonderswan: swan(18),
  "wonderswan-color": swan(17),
  swancrystal: swan(18),
  pocketstation: {
    cover: { hinge: { at: [0, 35, 3.2], axis: [-1, 0, 0] }, angle: 115, angleFrom: null, sound: "flip" },
  },
  "playstation-classic": {
    cover: { hinge: { at: [71, 12, -52], axis: [0, 1, 0] }, angle: -82, angleFrom: null, sound: "lid" },
  },
  "psp-go-psp-n1000": {
    slide: { hinge: { at: [0, 34.5, 3.3], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 33, 0], sound: "slide-switch" },
  },
  "playstation-5-digital-edition": {
    left: { hinge: { at: [-32, 0, 128], axis: [0, 0.8, 0.6] }, angle: 1.8, angleFrom: null, slide: [-46, -38, 0], sound: "slide-switch" },
    right: { hinge: { at: [32, 0, 128], axis: [0, -0.8, -0.6] }, angle: 1.8, angleFrom: null, slide: [46, -38, 0], sound: "slide-switch" },
  },
  "playstation-5-pro": {
    "left-upper": { hinge: { at: [-19, 215, 108], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [-42, 20, 0], sound: "slide-switch" },
    "right-upper": { hinge: { at: [19, 215, 108], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [42, 20, 0], sound: "slide-switch" },
    "left-lower": { hinge: { at: [-19, 180, 108], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [-42, -20, 0], sound: "slide-switch" },
    "right-lower": { hinge: { at: [19, 180, 108], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [42, -20, 0], sound: "slide-switch" },
  },
  "atari-800": {
    lid: { hinge: { at: [0, 99, -67], axis: [1, 0, 0] }, angle: -95, angleFrom: null, sound: "lid" },
  },
  "atari-5200-two-port": {
    lid: { hinge: { at: [0, 88, -148], axis: [1, 0, 0] }, angle: -82, angleFrom: null, sound: "lid" },
  },
  "atari-portfolio": {
    lid: { hinge: { at: [0, 13, -46], axis: [1, 0, 0] }, angle: -108, angleFrom: null, sound: "laptop-lid" },
  },
  "sony-d-50": {
    lid: { hinge: { at: [0, 33.4, -65.5], axis: [1, 0, 0] }, angle: -73, angleFrom: null, sound: "lid" },
  },
  "sony-mz-rh1": {
    lid: { hinge: { at: [0, 10.7, -40], axis: [1, 0, 0] }, angle: -65, angleFrom: null, sound: "lid" },
  },
  "atari-400": {
    lid: { hinge: { at: [0, 111, -107], axis: [1, 0, 0] }, angle: -95, angleFrom: null, sound: "lid" },
  },
  "atari-800xl": {
    "front-flap": { hinge: { at: [0, 47.47, -51.07], axis: [1, 0, 0] }, angle: -90, angleFrom: null, sound: "flip" },
    "rear-flap": { hinge: { at: [0, 52.32, -72.93], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "flip" },
  },
  // the cell cover slides down and off; its travel is an estimate
  "atari-lynx-ii": {
    battery: { hinge: { at: [0, 23.5, -22], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, -44, 0], sound: "battery-door" },
  },
};


for (const key of ["psp-slim-and-lite-psp-2000", "psp-3000", "psp-street-psp-e1000"]) {
  const street = key === "psp-street-psp-e1000";
  const rear = street ? -10.75 : -9.5;
  COMPUTER_PLACES[key] = {
    disc: { at: [0, street ? 36.5 : 35.5, rear + 1.8], into: [0, 0, 1], up: [0, 1, 0], takes: ["umd"], under: "lid", behind: true, sound: "disc" },
  };
  COMPUTER_OPENINGS[key] = {
    lid: { hinge: { at: [0, 1.6, rear + 1.6], axis: [-1, 0, 0] }, angle: 38, angleFrom: null, sound: "lid" },
  };
}
for (const key of ["ti-81", "ti-83-plus", "ti-83-plus-silver-edition", "ti-89"]) {
  const first = key === "ti-81";
  const back = first ? -19.1 : -18.1;
  const places: Record<string, Place> = {};
  const openings: Record<string, Opening> = {
    battery: {
      hinge: { at: [0, first ? 85 : 92, back], axis: [1, 0, 0] },
      angle: 0, angleFrom: null, slide: [0, first ? -5 : 5, 0], lift: [0, first ? -16 : 19, -30], sound: "battery-door",
    },
  };
  const cell = (name: string, takes: string, at: Place["at"], up: Place["up"]) => {
    places[name] = { at, into: [0, 0, 1], up, takes: [takes], own: true, refit: true, under: "battery", behind: true, sound: "plug" };
    openings[name] = { hinge: { at, axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -22], after: "battery", sound: "plug" };
  };
  for (const [i, x] of [17.4, 5.8, -5.8, -17.4].entries()) {
    cell(`cell-${i + 1}`, "aaa-battery", [x, first ? 39.5 : 46, back + 7.3], [0, i % 2 ? 1 : -1, 0]);
  }
  cell("backup", "cr1616-battery", [-6.4, first ? 74.4 : 81.5, back + 4.2], [0, 1, 0]);
  COMPUTER_PLACES[key] = places;
  COMPUTER_OPENINGS[key] = openings;
}

export const COMPUTER_PLUGS: Record<string, Plug> = {
  "neo-geo-pocket-cartridge": { at: [0, 33.4, 0], into: [0, -1, 0], up: [0, 0, 1] },
  minidisc: { at: [0, 34, 0], into: [0, 0, -1], up: [0, -1, 0] },
  "mini-cd": { at: [0, 40, 0], into: [0, 0, -1], up: [0, -1, 0] },
};

export const COMPUTER_PRESSINGS: Record<string, Pressing> = {
  "atari-800": { sound: "desk-key", typed: typedKeys("400") },
  "atari-400": { sound: "flat-key", typed: typedKeys("400") },
  "atari-800xl": { sound: "desk-key", typed: typedKeys("xl") },
  "atari-520st": { sound: "desk-key", typed: typedKeys("st") },
  "atari-2600-darth-vader": { sound: "slide-switch" },
  "atari-2600-light-sixer": { sound: "slide-switch" },
  "atari-2600-cx2600-heavy-sixer": { sound: "slide-switch" },
  "atari-2600-jr": { sound: "slide-switch" },
  "atari-lynx-ii": { sound: "pad-button" },
};
