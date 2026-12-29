// The Google Pixel phones. The outer size is Google's own height × width × depth, from the phone's spec page on store.google.com. Everything else is measured from Google's hardware diagram of that phone
// (support.google.com/pixelphone/answer/7157629), a straight-on front and back, scaled so the outline's height is that published height; the outline's width then matches the published width to within
// 0.5 mm. Google draws each Pro XL with the same picture as its Pro, so an XL's numbers are its Pro's at the XL's size. The diagram has no side view, so how far the camera bar stands from the back is a
// stand-in, 1.5 mm. Openings on the edges sit where the diagram's labels touch the edge, which is within about 1.5 mm of the opening, and their lengths are not given, so they take their kind's own. A 5x
// telephoto window is a rounded square. Across on the back runs from the left as seen from behind. No marks.
import type { SlabBody } from "./slab-body.ts";

export const PIXEL_BODIES: readonly SlabBody[] = [
  // 152.8 × 72 × 8.6 mm. A camera bar across the back with black glass from end to end: three lenses and a flash. Power above volume on the right, a SIM tray on the top.
  {
    key: "google-pixel-11",
    shell: "shell-violet",
    r: 10,
    screen: [65.2, 145.8, 3.3, 7.5],
    front: { camera: [36, 8.7, 2.3] },
    back: {
      plateau: [3.5, 13.2, 64.8, 23.9, 11.9, 1.5, undefined, [4.4, 14.1, 63, 22.1]],
      telephoto: 2,
      lenses: [
        [14.9, 25.3, 3.7],
        [30.2, 25.3, 3.9],
        [43.4, 25.3, 3.3],
      ],
      flash: [[57.3, 25.3, 3.1]],
    },
    right: [
      ["button", 48.6, 11.8],
      ["button", 72.1, 20.8],
    ],
    top: [["tray", 17.3]],
    topHoles: [[54], 0.5],
    bottom: [
      ["usb-c", 36],
      ["grille", 55.8],
    ],
    bottomHoles: [[17.1], 0.5],
  },
  // 152.7 × 71.9 × 8.4 mm. The same arrangement with a larger main lens in the middle.
  {
    key: "google-pixel-11-pro",
    shell: "shell-silver",
    r: 10,
    screen: [66.1, 146.6, 2.9, 7],
    front: { camera: [36, 7.9, 2.2] },
    back: {
      plateau: [3.4, 13, 65.1, 23, 11.5, 1.5, undefined, [4.3, 13.85, 63.25, 21.2]],
      telephoto: 2,
      lenses: [
        [14.4, 24.4, 3.3],
        [29, 24.4, 5.6],
        [42.7, 24.4, 4.2],
      ],
      flash: [[57.7, 24.4, 3]],
    },
    right: [
      ["button", 49, 10.9],
      ["button", 71, 19.4],
    ],
    top: [["tray", 15.9]],
    topHoles: [[52.3], 0.5],
    bottom: [
      ["usb-c", 35.95],
      ["grille", 58.3],
    ],
    bottomHoles: [[15.5], 0.5],
  },
  // 162.7 × 76.5 × 8.5 mm. The Pro's picture at this size.
  {
    key: "google-pixel-11-pro-xl",
    shell: "shell-silver",
    r: 10.6,
    screen: [70.3, 156.2, 3.1, 7.4],
    front: { camera: [38.25, 8.4, 2.3] },
    back: {
      plateau: [3.6, 13.85, 69.3, 24.5, 12.25, 1.5, undefined, [4.6, 14.75, 67.3, 22.6]],
      telephoto: 2,
      lenses: [
        [15.3, 26, 3.5],
        [30.9, 26, 6],
        [45.4, 26, 4.5],
      ],
      flash: [[61.4, 26, 3.2]],
    },
    right: [
      ["button", 52.2, 11.6],
      ["button", 75.6, 20.7],
    ],
    top: [["tray", 16.9]],
    topHoles: [[55.7], 0.5],
    bottom: [
      ["usb-c", 38.25],
      ["grille", 62],
    ],
    bottomHoles: [[16.4], 0.5],
  },
  // 152.8 × 72 × 8.6 mm. A camera bar of bare metal, with a black glass pill on its left two thirds: three lenses; the flash on the metal at the right end. Power above volume on the right.
  {
    key: "google-pixel-10",
    shell: "shell-blue",
    r: 9.7,
    screen: [65.6, 145.7, 3.3, 7.8],
    front: { camera: [36, 8.5, 2] },
    back: {
      plateau: [3.6, 13.8, 64, 22.5, 11.25, 1.5, "shell-silver", [4.6, 14.8, 47.3, 20.4]],
      telephoto: 2,
      lenses: [
        [14.7, 25.4, 3.3],
        [32.9, 25.4, 3.55],
        [45.2, 25.4, 3],
      ],
      flash: [[59.7, 25.3, 3.2]],
    },
    right: [
      ["button", 48.4, 11.9],
      ["button", 71.8, 20.9],
    ],
    topHoles: [[54.2], 0.5],
    bottom: [
      ["usb-c", 36],
      ["grille", 54.4],
    ],
    bottomHoles: [[19.2], 0.5],
  },
  // 152.8 × 72 × 8.6 mm. The same frame; a larger main lens, and the flash above a dark temperature sensor on the metal end of the bar (drawn as the dark sensor window).
  {
    key: "google-pixel-10-pro",
    shell: "shell-sand",
    r: 9.7,
    screen: [66, 146.5, 3, 7.9],
    front: { camera: [36, 8.1, 2] },
    back: {
      plateau: [3.6, 13.15, 64.7, 21.3, 10.65, 1.5, "shell-silver", [4.6, 13.8, 48.6, 20.1]],
      telephoto: 2,
      lenses: [
        [13.6, 23.9, 3.5],
        [28, 23.9, 5],
        [39.6, 23.9, 3.6],
      ],
      flash: [[59.4, 19.5, 2.8]],
      sensors: [[59.4, 28.2, 2.7]],
    },
    right: [
      ["button", 48.3, 11.7],
      ["button", 71.8, 20.9],
    ],
    topHoles: [[54.3], 0.5],
    bottom: [
      ["usb-c", 36],
      ["grille", 54.1],
    ],
    bottomHoles: [[18.6], 0.5],
  },
  // 162.8 × 76.6 × 8.5 mm. The Pro's picture at this size.
  {
    key: "google-pixel-10-pro-xl",
    shell: "shell-sand",
    r: 10.3,
    screen: [70.2, 156.1, 3.2, 8.4],
    front: { camera: [38.3, 8.6, 2.1] },
    back: {
      plateau: [3.8, 14, 68.8, 22.7, 11.35, 1.5, "shell-silver", [4.9, 14.7, 51.7, 21.4]],
      telephoto: 2,
      lenses: [
        [14.5, 25.5, 3.7],
        [29.8, 25.5, 5.3],
        [42.1, 25.5, 3.8],
      ],
      flash: [[63.2, 20.8, 3]],
      sensors: [[63.2, 30, 2.9]],
    },
    right: [
      ["button", 50, 11.8],
      ["button", 73.5, 20.8],
    ],
    topHoles: [[58.5], 0.5],
    bottom: [
      ["usb-c", 38.3],
      ["grille", 57.5],
    ],
    bottomHoles: [[19.7], 0.5],
  },
  // 153.9 × 73 × 9 mm. A small island of black glass at the top left, nearly flush (its rise a stand-in, 0.2 mm): two lenses; the flash on the back beside it. Power above volume on the right, a SIM tray
  // on the left.
  {
    key: "google-pixel-10a",
    shell: "shell-violet",
    r: 10.4,
    screen: [65.1, 146.1, 3.94, 7.6],
    front: { camera: [36.5, 9.3, 2.2] },
    back: {
      plateau: [7.35, 12.25, 30.15, 19, 9.3, 0.2, undefined, [7.55, 12.45, 29.75, 18.6]],
      lenses: [
        [15.8, 21.75, 1.3],
        [29.1, 21.75, 2.4],
      ],
      flash: [[46.15, 21.7, 3.1]],
    },
    left: [["tray", 48.7]],
    right: [
      ["button", 49.2, 11.9],
      ["button", 72.65, 20.9],
    ],
    topHoles: [[55.3], 0.5],
    bottom: [
      ["usb-c", 36.5],
      ["grille", 53],
    ],
    bottomHoles: [[20.1], 0.5],
  },
  // 154.7 × 73.3 × 8.9 mm. The same island in a metal ring, lower down, nearly flush (rise a stand-in, 0.2 mm). A SIM tray on the bottom. The diagram's USB-C label lands 2.3 mm from the middle; the
  // socket is drawn in the middle.
  {
    key: "google-pixel-9a",
    shell: "shell-sand",
    r: 8.5,
    screen: [65.3, 145.2, 4.8, 7],
    front: { camera: [36.65, 9.2, 2.2] },
    back: {
      plateau: [7.2, 14.9, 31.3, 16.7, 8.35, 0.2, undefined, [7.9, 15.6, 29.9, 15.3]],
      lenses: [
        [16.3, 23.85, 1.4],
        [29.7, 23.85, 2.3],
      ],
      flash: [[47.6, 23.5, 2.8]],
    },
    right: [
      ["button", 47.8, 10.6],
      ["button", 70.1, 19.9],
    ],
    topHoles: [[52.9], 0.5],
    bottom: [
      ["tray", 22.2],
      ["usb-c", 36.65],
      ["grille", 57.6],
    ],
    bottomHoles: [[29], 0.5],
  },
  // 155.6 × 73.2 × 8.7 mm. A metal band across the whole back with a black glass pill: two lenses and a small dark sensor between them; the flash and a microphone on the band. Power above volume on the
  // right, a SIM tray on the left.
  {
    key: "google-pixel-7",
    shell: "shell-graphite",
    r: 6,
    screen: [65.75, 146.2, 3.84, 2.7],
    front: { camera: [36.6, 7.95, 2.1] },
    back: {
      plateau: [0, 14.7, 73.2, 20.7, 0.5, 1.5, "shell-silver", [10.75, 18.45, 29.15, 13.5]],
      lenses: [
        [17.3, 25.2, 4],
        [33.2, 25.2, 3.2],
      ],
      flash: [[61.24, 25.2, 2.65]],
      sensors: [[25.58, 25.2, 1.1]],
      mics: [[54.88, 25.2, 0.5]],
    },
    left: [["tray", 101, 15.9]],
    right: [
      ["button", 50.89, 10.07],
      ["button", 75.94, 19.88],
    ],
    topHoles: [[14.31], 0.5],
    bottom: [
      ["usb-c", 36.6],
      ["grille", 50.67],
    ],
    bottomHoles: [[23.89], 0.5],
  },
  // 162.9 × 76.6 × 8.9 mm. The same band, wider: the pill with two lenses and the sensor, then the round 5x telephoto window on its own, a microphone and the flash.
  {
    key: "google-pixel-7-pro",
    shell: "shell-graphite",
    r: 6,
    screen: [71.26, 154.57, 3.71, 3],
    front: { camera: [38.4, 7.42, 2.1] },
    back: {
      plateau: [0, 16.3, 76.6, 20.9, 0.5, 1.5, "shell-sand", [9.5, 20.4, 29.2, 13.2]],
      telephoto: 2,
      lenses: [
        [16.2, 27, 4.4],
        [32, 27, 5.2],
        [46.9, 27, 6.7],
      ],
      flash: [[64.24, 27, 2.6]],
      sensors: [[23.7, 27, 1]],
      mics: [[57.62, 27, 0.5]],
    },
    left: [["tray", 111.13, 15.6]],
    right: [
      ["button", 58.14, 9.8],
      ["button", 83.04, 19.86],
    ],
    topHoles: [[15.89], 0.5],
    bottom: [
      ["usb-c", 38.3],
      ["grille", 52.23],
    ],
    bottomHoles: [[25.21], 0.5],
  },
  // 152 × 72.9 × 9 mm. A narrower band with a black glass pill: two lenses; the flash on the band. The diagram's outline is 0.6 mm narrower than the published width, so across is scaled to that width.
  {
    key: "google-pixel-7a",
    shell: "shell-dark-blue",
    r: 4,
    screen: [64.75, 142.75, 4.1, 2.6],
    front: { camera: [36.45, 8.08, 2.2] },
    back: {
      plateau: [0, 13.7, 72.9, 16.1, 0.5, 1.5, "shell-silver", [11.1, 16.1, 25.4, 11.7]],
      lenses: [
        [17.2, 21.8, 3.4],
        [30.7, 21.8, 3.45],
      ],
      flash: [[57, 21.8, 2.8]],
    },
    left: [["tray", 100.77, 15.6]],
    right: [
      ["button", 47.27, 9.27],
      ["button", 72.29, 19.6],
    ],
    topHoles: [[16.56], 0.5],
    bottom: [
      ["usb-c", 36.45],
      ["grille", 56.1],
    ],
    bottomHoles: [[17.4], 0.5],
  },
  // 158.6 × 74.8 × 8.9 mm. A camera bar of black glass across the whole back: two lenses, a small dark sensor, a microphone and the flash. Power above volume on the right, a SIM tray on the left.
  {
    key: "google-pixel-6",
    shell: "shell-orange",
    r: 4.5,
    screen: [66.6, 149.5, 3.95, 3],
    front: { camera: [37.3, 8.1, 2] },
    back: {
      plateau: [0, 10.1, 74.8, 21, 0.5, 1.5, "black-glass"],
      lenses: [
        [17.58, 20.8, 3.8],
        [32.29, 20.8, 3.25],
      ],
      flash: [[59.8, 20.44, 2.85]],
      sensors: [[51.39, 20.63, 0.4]],
      mics: [[59.99, 14.52, 0.4]],
    },
    left: [["tray", 117.9, 15.2]],
    right: [
      ["button", 44.4, 8.2],
      ["button", 67.7, 18.6],
    ],
    topHoles: [[16.69], 0.5],
    bottom: [
      ["usb-c", 37.35],
      ["grille", 50.9],
    ],
    bottomHoles: [[24], 0.5],
  },
  // 163.9 × 75.9 × 8.9 mm. The same bar, a little lower: two lenses, the telephoto's tall window (a round lens of its width here), a small dark sensor, two microphones and the flash. The front
  // view's outline is 0.6 mm narrower than the published width, so its positions across are scaled to that width.
  {
    key: "google-pixel-6-pro",
    shell: "shell-sand",
    r: 4.5,
    screen: [71.8, 155.5, 4, 3],
    front: { camera: [37.84, 7.24, 2] },
    back: {
      plateau: [0, 17.4, 75.9, 20.4, 0.5, 1.5, "black-glass"],
      telephoto: 2,
      lenses: [
        [17.38, 27.7, 3.6],
        [32.09, 27.7, 3.15],
        [42.6, 27.5, 2.1],
      ],
      flash: [[59.41, 27.51, 2.8]],
      sensors: [[51.19, 27.89, 0.75]],
      mics: [
        [23.3, 20.82, 0.4],
        [26.36, 20.82, 0.4],
      ],
    },
    left: [["tray", 111.3, 15.25]],
    right: [
      ["button", 51.4, 9.1],
      ["button", 74.4, 18.65],
    ],
    topHoles: [[13.4], 0.5],
    bottom: [
      ["usb-c", 38.08],
      ["grille", 51.83],
    ],
    bottomHoles: [[24.32], 0.5],
  },
  // 152.2 × 71.8 × 8.9 mm. A black bar across the back, nearly flush (rise a stand-in, 0.5 mm), with a pill around the two lenses and the flash on its own.
  {
    key: "google-pixel-6a",
    shell: "shell-graphite",
    r: 4,
    screen: [65, 144, 3.83, 3],
    front: { camera: [35.95, 7.85, 2] },
    back: {
      plateau: [0, 10.4, 71.8, 16.8, 0.5, 0.5, "black-glass"],
      lenses: [
        [12.41, 18.61, 3.6],
        [25, 18.61, 3.6],
      ],
      flash: [[57.12, 18.43, 3.1]],
    },
    left: [["tray", 100.73, 14.6]],
    right: [
      ["button", 42.1, 8.6],
      ["button", 64.7, 17.7],
    ],
    topHoles: [[15.29], 0.5],
    bottom: [
      ["usb-c", 35.85],
      ["grille", 48.8],
    ],
    bottomHoles: [[23.1], 0.5],
  },
];
