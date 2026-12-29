// Samsung's Galaxy Tab tablets from 2020 on: the S line held wide, and the plain A line. Sizes are from each model's article or Samsung's announcement; the fronts are read
// from photographs of each model or of the model of the same body (data/drawn-from.json). A back or an edge that no photograph shows follows a sister model. No marks.
import type { SlabBody } from "./slab-body.ts";

/** How a Tab S is made: its size held wide, its picture, its colour, and what is on its back beside the camera end. */
interface Wide {
  key: string;
  shell: SlabBody["shell"];
  w: number;
  h: number;
  screen: SlabBody["screen"];
  /** One lens or two. */
  lenses: 1 | 2;
  /** The front camera in a notch cut into the picture, as the Ultras have. */
  notch?: boolean;
  /** The black oval behind that holds the lenses and the strip the pen charges on (2020 and 2022), or lenses standing each in its own ring. */
  strip?: boolean;
}

const wide = ({ key, shell, w, h, screen, lenses, notch, strip }: Wide): SlabBody => {
  const spots: [number, number, number][] = lenses === 2 ? [[w - 27, 14, 4.2], [w - 15, 14, 4.2]] : [[w - 15, 14, 4.8]];
  const back: SlabBody["back"] = strip
    ? { rise: 0.9, lenses: spots, flash: [[w - 36, 14, 1.9]], patches: [[w - 62, 8.5, lenses === 2 ? 55 : 46, 11, 5.4, "plastic-black"], [w - 140, 10.5, 72, 7, 3.4, "plastic-black"]] }
    : { rise: 1.1, lenses: spots, flash: [[spots[0][0] - 10, 14, 2]], patches: [[w - 140, 10, 76, 8, 3.6, "plastic-char"]] };
  return {
    key,
    shell,
    r: 9,
    edge: 1.2,
    wide: true,
    screen,
    front: notch ? { notch: [20, 4.6, 2] } : { camera: [w / 2, screen[2] / 2 + 0.3, 1.3] },
    back,
    top: [["button", 46, 14, "power"], ["button", 75, 22, "volume"]],
    left: [["grille", h * 0.24, 22], ["grille", h * 0.76, 22]],
    right: [["grille", h * 0.24, 22], ["usb-c", h / 2], ["grille", h * 0.76, 22]],
  };
};

const eleven: SlabBody["screen"] = [237, 148.1, 8.7, 3];
const smaller: SlabBody["screen"] = [234.8, 146.7, 9.5, 3];
const plus: SlabBody["screen"] = [266.9, 167, 9.1, 3];
const ultra: SlabBody["screen"] = [314.57, 196.39, 6.1, 3];

export const SAMSUNG_TAB_S_BODIES: readonly SlabBody[] = [
  wide({ key: "samsung-galaxy-tab-s7", shell: "shell-graphite", w: 253.8, h: 165.3, screen: eleven, lenses: 2, strip: true }),
  wide({ key: "samsung-galaxy-tab-s7-plus", shell: "shell-graphite", w: 285, h: 185, screen: plus, lenses: 2, strip: true }),
  wide({ key: "samsung-galaxy-tab-s8", shell: "shell-space-grey", w: 253.8, h: 165.3, screen: eleven, lenses: 2, strip: true }),
  wide({ key: "samsung-galaxy-tab-s8-plus", shell: "shell-space-grey", w: 285, h: 185, screen: plus, lenses: 2, strip: true }),
  wide({ key: "samsung-galaxy-tab-s9", shell: "shell-graphite", w: 254.3, h: 165.8, screen: eleven, lenses: 2 }),
  wide({ key: "samsung-galaxy-tab-s9-plus", shell: "shell-graphite", w: 285.4, h: 185.4, screen: plus, lenses: 2 }),
  wide({ key: "samsung-galaxy-tab-s9-ultra", shell: "shell-graphite", w: 326.4, h: 208.6, screen: ultra, lenses: 2, notch: true }),
  wide({ key: "samsung-galaxy-tab-s9-fe", shell: "glass-mint", w: 254.3, h: 165.8, screen: smaller, lenses: 1 }),
  wide({ key: "samsung-galaxy-tab-s9-fe-plus", shell: "glass-mint", w: 285.4, h: 185.4, screen: plus, lenses: 2 }),
  wide({ key: "samsung-galaxy-tab-s10-plus", shell: "shell-cool-grey", w: 285.4, h: 185.4, screen: plus, lenses: 2 }),
  wide({ key: "samsung-galaxy-tab-s10-ultra", shell: "shell-cool-grey", w: 326.4, h: 208.6, screen: ultra, lenses: 2, notch: true }),
  wide({ key: "samsung-galaxy-tab-s10-lite", shell: "shell-cool-grey", w: 254.3, h: 165.8, screen: smaller, lenses: 1 }),
  wide({ key: "samsung-galaxy-tab-s11", shell: "shell-space-grey", w: 253.8, h: 165.3, screen: eleven, lenses: 1, notch: false }),
  wide({ key: "samsung-galaxy-tab-s11-ultra", shell: "shell-space-grey", w: 326.3, h: 208.5, screen: ultra, lenses: 2, notch: true }),
  wide({ key: "samsung-galaxy-tab-s12-ultra", shell: "shell-space-grey", w: 326.3, h: 208.5, screen: ultra, lenses: 2, notch: true }),
  // 2022: the Tab A8, one lens in a corner.
  { key: "samsung-galaxy-tab-a8-2022", shell: "shell-space-grey", r: 10, edge: 2, wide: true, screen: [226.16, 141.35, 10.3, 3], front: { camera: [123.4, 5.2, 1.3] }, back: { rise: 1, lenses: [[232, 14, 4.8]] }, top: [["button", 52, 10, "power"], ["button", 76, 22, "volume"]], left: [["grille", 39, 24], ["jack", 62, 3.5], ["grille", 122, 24]], right: [["grille", 39, 24], ["usb-c", 80.95], ["grille", 122, 24]] },
  // 2025: the small Tab A11, grey, held upright, one lens in the corner.
  { key: "samsung-galaxy-tab-a11-2025", shell: "shell-cool-grey", r: 9, edge: 2, screen: [113.28, 189.74, 10, 2], front: { camera: [62.35, 5, 1.2] }, back: { rise: 1.2, lenses: [[12.5, 13, 5.2]] }, right: [["button", 34, 22, "volume"], ["button", 60, 11, "power"]], top: [["grille", 62.35, 30]], bottom: [["jack", 30, 3.5], ["usb-c", 62.35], ["grille", 96, 20]] },
  // 2021: the Tab A7 Lite, grey, held upright, one lens in the corner.
  { key: "samsung-galaxy-tab-a7-lite-2021", shell: "shell-cool-grey", r: 10, edge: 2.4, screen: [113.28, 189.74, 11.4, 2], front: { camera: [62.35, 5.6, 1.3] }, back: { rise: 0.9, lenses: [[13, 13, 4.6]] }, right: [["button", 34, 22, "volume"], ["button", 60, 11, "power"]], top: [["grille", 62.35, 30]], bottom: [["jack", 30, 3.5], ["usb-c", 62.35], ["grille", 96, 20]] },
  // 2023 and 2025: the Tab A9+ and A11+, of one size, one lens in a corner and four speakers in the ends.
  ...(["samsung-galaxy-tab-a9-plus-2023", "samsung-galaxy-tab-a11-plus-2025"].map((key): SlabBody => ({ key, shell: "shell-space-grey", r: 10, edge: 2, wide: true, screen: [237, 148.1, 10.3, 3], front: { camera: [128.55, 5.2, 1.3] }, back: { rise: 1, lenses: [[242, 14, 5]] }, top: [["button", 52, 10, "power"], ["button", 76, 22, "volume"]], left: [["grille", 40, 24], ["jack", 64, 3.5], ["grille", 128, 24]], right: [["grille", 40, 24], ["usb-c", 84.35], ["grille", 128, 24]] }))),
];
