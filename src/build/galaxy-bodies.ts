// The Galaxy S25, S25+ and S25 Ultra, the S25 Edge and S25 FE, and the S26, S26+ and S26 Ultra. The outer size is Samsung's own height × width × depth. Everything else is measured from
// Samsung's accessory drawing of that phone, scaled so the outline's height is that published height; the outline's width then matches the published width to within 0.2 mm. The S25 sheets are
// developer.samsung.com/Mobile/file/597bb426-0af0-44c5-9608-4a52845135db (the S25 Edge too) and 6664b392-f67f-44df-860c-eacbbb1c0472 (the S25 FE); the S26 sheets are
// a76aa8ae-33bb-43b6-a106-0933c78efc81. Their side views give how far a camera island and its lens rings stand from the back.
// Across on the back runs from the left as seen from behind. No marks.
import type { SlabBody } from "./slab-body.ts";

export const GALAXY_BODIES: readonly SlabBody[] = [
  // S25 ring heights are estimates from the FE and the larger Ultra rings.
  // SM-S931B. 146.9 × 70.5 × 7.2 mm. Three lenses in one column, a flash beside the top one, volume and power on the right.
  {
    key: "samsung-galaxy-s25",
    shell: "shell-silver",
    r: 6.6,
    screen: [65.6, 142.1, 2.4, 6.6],
    front: { camera: [35.2, 5.8, 1.7] },
    back: {
      rise: 2.5,
      lenses: [
        [12.3, 12.3, 6.5],
        [12.3, 28.3, 6.5],
        [12.3, 45.1, 6.5],
      ],
      flash: [[22.7, 9.7, 2.3]],
    },
    right: [
      ["button", 36.7, 19.8],
      ["button", 61.7, 10.9],
    ],
    // The sheet's bottom view: the microphone slot, the USB port, the speaker, and one small hole. The port's middle measures 35.2.
    bottom: [
      ["grille", 18.3, 14.5],
      ["usb-c", 35.2],
      ["grille", 51.9, 10.2],
    ],
    bottomHoles: [[28.1], 0.7],
  },
  // SM-S936B. 158.4 × 75.8 × 7.3 mm. Same arrangement, its own measurements.
  {
    key: "samsung-galaxy-s25-plus",
    shell: "shell-silver",
    r: 7.4,
    screen: [70.9, 153.5, 2.4, 7.4],
    front: { camera: [37.9, 5.8, 1.7] },
    back: {
      rise: 2.5,
      lenses: [
        [13.8, 13.1, 6.5],
        [13.8, 29.8, 6.5],
        [13.8, 47.3, 6.5],
      ],
      flash: [[22.2, 11.4, 1.5]],
    },
    right: [
      ["button", 38.4, 20.2],
      ["button", 63.4, 11.2],
    ],
    bottom: [
      ["grille", 21, 14.6],
      ["usb-c", 37.9],
      ["grille", 54.7, 10.2],
    ],
    bottomHoles: [[30.8], 0.7],
  },
  // SM-S938B. 162.8 × 77.6 × 8.2 mm. Sharper corners, a second column with the autofocus sensor and a lens, the flash between them.
  {
    key: "samsung-galaxy-s25-ultra",
    shell: "shell-titanium",
    r: 3.7,
    screen: [73.1, 158.2, 2.3, 3.7],
    front: { camera: [38.8, 5.7, 1.7] },
    back: {
      rise: 3,
      lenses: [
        [14.6, 14.6, 7],
        [14.6, 32.1, 6.5],
        [14.6, 50.4, 6.5],
        [31, 32.5, 4.8],
      ],
      sensors: [[31, 14.2, 4.8]],
      flash: [[31.4, 22, 2.3]],
    },
    right: [
      ["button", 41.5, 21.1],
      ["button", 67.4, 11.8],
    ],
    // A short opening at the left of the bottom, then a slot, the USB port, one small hole and the speaker.
    bottom: [
      ["tray", 6.3, 7],
      ["grille", 22.3, 10],
      ["usb-c", 38.8],
      ["grille", 56.1, 15.1],
    ],
    bottomHoles: [[46.6], 0.7],
  },
  // 158.2 × 75.6 × 5.8 mm. A tall island holds two lenses and the flash below them; it stands 1.85 mm from the back and the lens rings 3.9 mm. Volume and power on the right.
  {
    key: "samsung-galaxy-s25-edge",
    shell: "shell-titanium",
    r: 8,
    screen: [70.9, 153.4, 2.33, 6.3],
    front: { camera: [37.8, 6.3, 1.9] },
    back: {
      plateau: [4, 3.8, 20.8, 47.9, 10.4, 1.85],
      rise: 3.9,
      lenses: [
        [14.37, 14.08, 8],
        [14.37, 31.73, 8],
      ],
      flash: [[14.37, 44.8, 2.05]],
    },
    right: [
      ["button", 36.3, 20.1],
      ["button", 61.5, 11.2],
    ],
    topHoles: [[48.98, 51.98], 0.4],
    bottom: [
      ["tray", 19.9, 14.8],
      ["usb-c", 37.6],
      ["grille", 54.25, 10.3],
    ],
    bottomHoles: [[30.77], 0.5],
  },
  // 161.3 × 76.6 × 7.4 mm. Three lenses in one column with no island, their rings 2.5 mm from the back, and the flash beside the top two.
  {
    key: "samsung-galaxy-s25-fe",
    shell: "shell-dark-blue",
    r: 9,
    screen: [71.79, 155.39, 2.38, 6.5],
    front: { camera: [38.3, 6.1, 1.9] },
    back: {
      rise: 2.5,
      lenses: [
        [13.36, 13.27, 7.67],
        [13.36, 30.3, 7.67],
        [13.36, 47.2, 7.67],
      ],
      flash: [[28.5, 21.77, 1.96]],
    },
    right: [
      ["button", 38.56, 20.07],
      ["button", 63.5, 11.2],
    ],
    topHoles: [[48.7, 51.7], 0.4],
    bottom: [
      ["tray", 21.37, 14.7],
      ["usb-c", 38.15],
      ["grille", 55.9, 10.2],
    ],
    bottomHoles: [[30.4], 0.5],
  },
  // 149.6 × 71.7 × 7.2 mm. The three lenses on a raised island, 2.2 mm from the back with the lens rings at 3.2 mm; the flash beside the top one.
  {
    key: "samsung-galaxy-s26",
    shell: "shell-violet",
    r: 8,
    screen: [66.8, 144.76, 2.38, 6],
    front: { camera: [35.85, 6.4, 1.9] },
    back: {
      plateau: [3.76, 3.64, 20.36, 52.5, 10.18, 2.2],
      rise: 3.2,
      lenses: [
        [13.93, 13.84, 7.57],
        [13.93, 29.94, 7.57],
        [13.93, 45.96, 7.57],
      ],
      flash: [[29.4, 21.9, 2.15]],
    },
    right: [
      ["button", 35.87, 20.27],
      ["button", 62, 13.6],
    ],
    topHoles: [[46.3, 49.3], 0.4],
    bottom: [
      ["tray", 19, 14.85],
      ["usb-c", 35.88],
      ["grille", 52.8, 10.2],
    ],
    bottomHoles: [[28.86], 0.5],
  },
  // 158.4 × 75.8 × 7.3 mm. The same arrangement, its own measurements.
  {
    key: "samsung-galaxy-s26-plus",
    shell: "shell-blue",
    r: 8,
    screen: [70.9, 153.35, 2.5, 6],
    front: { camera: [37.9, 6.4, 1.9] },
    back: {
      plateau: [3.34, 3.34, 20.3, 52.9, 10.15, 2.2],
      rise: 3.2,
      lenses: [
        [13.44, 13.53, 7.5],
        [13.44, 29.76, 7.5],
        [13.44, 45.96, 7.5],
      ],
      flash: [[28.94, 21.63, 2.17]],
    },
    right: [
      ["button", 36.07, 20.25],
      ["button", 62.2, 13.65],
    ],
    topHoles: [[48.6, 51.6], 0.4],
    bottom: [
      ["tray", 21.1, 14.4],
      ["usb-c", 37.9],
      ["grille", 54.65, 10.1],
    ],
    bottomHoles: [[30.8], 0.5],
  },
  // 163.6 × 78.1 × 7.9 mm. Three large lenses on an island, 2.65 mm from the back with the lens rings at 4.5 mm (side and top views); beside it an autofocus sensor and a lens with the flash between
  // them. Those two rings stand as high above the back as the island's stand above the island, 1.85 mm, where the top view shows about 1.5. The pen's opening at the left of the
  // bottom, the SIM tray at the right.
  {
    key: "samsung-galaxy-s26-ultra",
    shell: "shell-deep-blue",
    r: 7.5,
    screen: [73.43, 158.84, 2.34, 4.5],
    front: { camera: [39.05, 6.4, 2] },
    back: {
      plateau: [4.22, 4.18, 21.3, 57.7, 10.65, 2.65],
      rise: 4.5,
      separateRise: 1.85,
      lenses: [
        [14.87, 14.87, 8.5],
        [14.87, 33.03, 8.5],
        [14.87, 51.19, 8.5],
        [32.85, 33.03, 4.85],
      ],
      sensors: [[32.85, 14.87, 4.85]],
      flash: [[32.85, 23.93, 1.97]],
    },
    right: [
      ["button", 41, 20.2],
      ["button", 67.15, 13.7],
    ],
    topHoles: [[52.5, 55.6], 0.4],
    bottom: [
      ["tray", 5.9, 6.2],
      ["grille", 21.4, 10.2],
      ["usb-c", 38.8],
      ["tray", 56.3, 14.7],
    ],
    bottomHoles: [[46.06], 0.5],
  },
];
