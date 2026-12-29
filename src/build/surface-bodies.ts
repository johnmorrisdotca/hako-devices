// The earliest tablets have a deep bevel. The later ones have narrower edges and front-facing speakers.
import type { SlabBody } from "./slab-body.ts";

const early: SlabBody = {
  key: "surface-rt", shell: "shell-graphite", wide: true, r: 5.5,
  kickstand: { taper: 0.33, sensors: [[143, 7.5, 0.55]] },
  screen: [234.66, 132, 19.95, 0.5],
  front: { camera: [137.25, 7.5, 1.65] },
  back: { rise: 0.3, lenses: [[137.25, 16, 3]], mics: [[148, 16, 0.45]] },
  left: [["grille", 24, 21], ["jack", 43], ["button", 66, 22, "volume"]],
  right: [["grille", 24, 21], ["micro-hdmi", 62], ["usb-a", 82], ["surface-connect", 128]],
  top: [["button", 244, 12, "power"]],
};

const pro: SlabBody = {
  ...early,
  key: "surface-pro",
  kickstand: { ...early.kickstand, taper: 0.29, vents: "channel" },
  screen: [234.66, 132, 20.45, 0.5],
  back: { rise: 0.3, lenses: [[149.5, 7.5, 3.5]], mics: [[138, 7.5, 0.45]] },
  right: [["grille", 24, 21], ["mini-dp", 62], ["usb-a", 82], ["surface-connect", 128]],
};

const go: SlabBody = {
  key: "surface-go", shell: "shell-silver", wide: true, r: 10,
  kickstand: { taper: 0.12, sensors: [[130, 8.5, 0.65], [115, 8.5, 0.45]] },
  screen: [211.35, 140.9, 17.05, 1.2],
  front: { camera: [122.5, 8.5, 1.65], speakers: [[1.1, 25, 35, 2.1], [1.1, 25, 35, 242.9]] },
  back: { rise: 0.3, lenses: [[122.5, 10, 3.2]], mics: [[132, 10, 0.45]] },
  top: [["button", 26, 11, "power"], ["button", 49, 22, "volume"]],
  right: [["jack", 39], ["usb-c", 64], ["surface-connect", 118]],
};

const go2: SlabBody = {
  ...go,
  key: "surface-go-2",
  kickstand: { taper: 0.12, sensors: [[130, 6.8, 0.65], [115, 6.8, 0.45]] },
  screen: [221.9, 147.93, 13.535, 1.2],
  front: { ...go.front, camera: [122.5, 6.8, 1.65] },
};

export const SURFACE_BODIES: readonly SlabBody[] = [
  early,
  pro,
  { ...pro, key: "surface-pro-2" },
  {
    key: "surface-pro-3", shell: "shell-silver", wide: true, r: 5.4,
    kickstand: { taper: 0.16, vents: "slots", sensors: [[155, 8.5, 0.7], [163, 8.5, 0.45]] },
    screen: [253.61, 169.07, 16.115, 0.5],
    front: { camera: [146, 8.5, 1.6], speakers: [[1.1, 24, 33, 1.9], [1.1, 24, 33, 290.1]] },
    back: { rise: 0.3, lenses: [[146, 9, 3.3]], mics: [[156, 9, 0.45], [167, 9, 0.45]] },
    left: [["jack", 14], ["button", 45, 22, "volume"]],
    right: [["mini-dp", 49], ["usb-a", 75], ["surface-connect", 151]],
    top: [["button", 26, 12, "power"]],
  },
  {
    key: "surface-3", shell: "shell-silver", wide: true, r: 5.2,
    kickstand: { taper: 0.16, cameraBar: true, sensors: [[142, 9, 0.65], [152, 9, 0.45]] },
    screen: [226.1, 150.73, 18.085, 0.5],
    front: { camera: [133.45, 9, 1.5], speakers: [[1.1, 24, 33, 1.9], [1.1, 24, 33, 265]] },
    back: { rise: 0.3, lenses: [[133.45, 9, 3.2]], mics: [[143, 9, 0.45]] },
    right: [["mini-dp", 50], ["usb-a", 73], ["micro-usb", 104], ["jack", 130]],
    top: [["button", 50, 12, "power"], ["button", 77, 22, "volume"]],
  },
  go,
  go2,
  { ...go2, key: "surface-go-3" },
  { ...go2, key: "surface-go-4" },
  // 2015: the first 12.3 inch Surface Pro.
  { key: "surface-pro-4", shell: "shell-silver", r: 8, edge: 1.2, wide: true, screen: [259.95, 173.3, 14.05, 0.8], front: { camera: [146, 5.8, 1.4] }, back: { rise: 0.3, lenses: [[146, 9, 2.6]], patches: [[0.8, 101, 290.5, 0.6, 0.2, "alu-dark"]] }, left: [["jack", 12, 3.5]], right: [["mini-dp", 46], ["usb-a", 68], ["surface-connect", 130]], top: [["button", 20, 11, "power"], ["button", 45, 22, "volume"]] },
  // 2017: the fifth Surface Pro, the Pro 4's body.
  { key: "surface-pro-2017", shell: "shell-silver", r: 8, edge: 1.2, wide: true, screen: [259.95, 173.3, 14.05, 0.8], front: { camera: [146, 5.8, 1.4] }, back: { rise: 0.3, lenses: [[146, 9, 2.6]], patches: [[0.8, 101, 290.5, 0.6, 0.2, "alu-dark"]] }, left: [["jack", 12, 3.5]], right: [["mini-dp", 46], ["usb-a", 68], ["surface-connect", 130]], top: [["button", 20, 11, "power"], ["button", 45, 22, "volume"]] },
  // 2018: the Pro 6, here in its black.
  { key: "surface-pro-6", shell: "shell-graphite", r: 8, edge: 1.2, wide: true, screen: [259.95, 173.3, 14.05, 0.8], front: { camera: [146, 5.8, 1.4] }, back: { rise: 0.3, lenses: [[146, 9, 2.6]], patches: [[0.8, 101, 290.5, 0.6, 0.2, "alu-dark"]] }, left: [["jack", 12, 3.5]], right: [["mini-dp", 46], ["usb-a", 68], ["surface-connect", 130]], top: [["button", 20, 11, "power"], ["button", 45, 22, "volume"]] },
  // 2019: USB-C in place of Mini DisplayPort.
  { key: "surface-pro-7", shell: "shell-silver", r: 8, edge: 1.2, wide: true, screen: [259.95, 173.3, 14.05, 0.8], front: { camera: [146, 5.8, 1.4] }, back: { rise: 0.3, lenses: [[146, 9, 2.6]], patches: [[0.8, 101, 290.5, 0.6, 0.2, "alu-dark"]] }, left: [["jack", 12, 3.5]], right: [["usb-c", 46], ["usb-a", 68], ["surface-connect", 130]], top: [["button", 20, 11, "power"], ["button", 45, 22, "volume"]] },
  // 2021: the Pro 7+, here in black.
  { key: "surface-pro-7-plus", shell: "shell-graphite", r: 8, edge: 1.2, wide: true, screen: [259.95, 173.3, 14.05, 0.8], front: { camera: [146, 5.8, 1.4] }, back: { rise: 0.3, lenses: [[146, 9, 2.6]], patches: [[0.8, 101, 290.5, 0.6, 0.2, "alu-dark"]] }, left: [["jack", 12, 3.5]], right: [["usb-c", 46], ["usb-a", 68], ["surface-connect", 130]], top: [["button", 20, 11, "power"], ["button", 45, 22, "volume"]] },
  // 2021: the first 13 inch body, with the headphone socket.
  { key: "surface-pro-8", shell: "shell-silver", r: 8, edge: 1.4, wide: true, screen: [274.74, 183.16, 12.42, 3], front: { camera: [143.5, 5, 1.4] }, back: { rise: 0.3, lenses: [[130, 8.5, 3.2]], mics: [[139, 8.5, 0.6]], patches: [[0.8, 104, 285.4, 0.6, 0.2, "alu-dark"]] }, left: [["button", 32, 22, "volume"], ["jack", 60, 3.5]], right: [["button", 34, 11, "power"], ["usb-c", 70], ["usb-c", 88], ["surface-connect", 130]] },
  // 2022: no headphone socket, the keys moved to the top; here in sapphire.
  { key: "surface-pro-9", shell: "shell-deep-blue", r: 8, edge: 1.4, wide: true, screen: [274.74, 183.16, 12.42, 3], front: { camera: [143.5, 5, 1.4] }, back: { rise: 0.3, lenses: [[130, 8.5, 3.2]], mics: [[139, 8.5, 0.6]], patches: [[0.8, 104, 285.4, 0.6, 0.2, "alu-dark"]] }, left: [["usb-c", 70], ["usb-c", 94]], right: [["surface-connect", 84]], top: [["button", 22, 11, "power"], ["button", 48, 22, "volume"]] },
  // 2024: the Pro 9's body, here in black.
  { key: "surface-pro-10", shell: "shell-graphite", r: 8, edge: 1.4, wide: true, screen: [274.74, 183.16, 12.42, 3], front: { camera: [143.5, 5, 1.4] }, back: { rise: 0.3, lenses: [[130, 8.5, 3.2]], mics: [[139, 8.5, 0.6]], patches: [[0.8, 104, 285.4, 0.6, 0.2, "alu-dark"]] }, left: [["usb-c", 70], ["usb-c", 94]], right: [["surface-connect", 84]], top: [["button", 22, 11, "power"], ["button", 48, 22, "volume"]] },
  // 2024: the same body again, here in dune.
  { key: "surface-pro-11th-edition", shell: "shell-sand", r: 8, edge: 1.4, wide: true, screen: [274.74, 183.16, 12.42, 3], front: { camera: [143.5, 5, 1.4] }, back: { rise: 0.3, lenses: [[130, 8.5, 3.2]], mics: [[139, 8.5, 0.6]], patches: [[0.8, 104, 285.4, 0.6, 0.2, "alu-dark"]] }, left: [["usb-c", 70], ["usb-c", 94]], right: [["surface-connect", 84]], top: [["button", 22, 11, "power"], ["button", 48, 22, "volume"]] },
  // 2019: the thin Pro X, black.
  { key: "surface-pro-x-1st-generation", shell: "shell-graphite", r: 9, edge: 1, wide: true, screen: [274.74, 183.16, 12.42, 3], front: { camera: [143.5, 5, 1.4] }, back: { rise: 0.3, lenses: [[135, 9, 3]], patches: [[0.8, 104, 285.4, 0.6, 0.2, "alu-dark"]] }, left: [["button", 36, 22, "volume"], ["usb-c", 72], ["usb-c", 94]], right: [["button", 36, 11, "power"], ["surface-connect", 100]] },
  // 2020: the same body in platinum.
  { key: "surface-pro-x-2nd-generation", shell: "shell-silver", r: 9, edge: 1, wide: true, screen: [274.74, 183.16, 12.42, 3], front: { camera: [143.5, 5, 1.4] }, back: { rise: 0.3, lenses: [[135, 9, 3]], patches: [[0.8, 104, 285.4, 0.6, 0.2, "alu-dark"]] }, left: [["button", 36, 22, "volume"], ["usb-c", 72], ["usb-c", 94]], right: [["button", 36, 11, "power"], ["surface-connect", 100]] },
  // 2013: the second Surface with Windows RT, silver.
  { key: "surface-2", shell: "shell-silver", r: 7, edge: 1, wide: true, screen: [234.66, 132, 20.2, 0.6], front: { camera: [137, 6.5, 1.4] }, back: { rise: 0.3, lenses: [[137, 16, 3]], patches: [[0.8, 86, 272.9, 0.6, 0.2, "alu-dark"], [14, 2, 246, 7, 1, "shell-cool-grey"]] }, left: [["jack", 24, 3.5], ["button", 48, 20, "volume"]], right: [["micro-hdmi", 62], ["usb-a", 82], ["surface-connect", 128]], top: [["button", 244, 16, "power"]] },
];
