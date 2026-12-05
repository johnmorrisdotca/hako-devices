// The Google Pixel phones. The outer size is Google's own height × width × depth, from the phone's spec page on store.google.com. Everything else is measured from Google's hardware diagram of that phone
// (support.google.com/pixelphone/answer/7157629), a straight-on front and back, scaled so the outline's height is that published height; the outline's width then matches the published width to within
// 0.5 mm. Google draws each Pro XL with the same picture as its Pro, so an XL's numbers are its Pro's at the XL's size. The diagram has no side view, so how far the camera bar stands from the back is a
// stand-in, 1.5 mm. Openings on the edges sit where the diagram's labels touch the edge, which is within about 1.5 mm of the opening, and their lengths are not given, so they take their kind's own. A 5x
// telephoto window is a rounded square on the phone and a round lens here. Across on the back runs from the left as seen from behind. No marks.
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
      lenses: [
        [13.6, 23.9, 3.5],
        [28, 23.9, 5],
        [39.6, 23.9, 3.6],
      ],
      flash: [[59.4, 19.5, 2.8]],
      lidar: [59.4, 28.2, 2.7],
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
      lenses: [
        [14.5, 25.5, 3.7],
        [29.8, 25.5, 5.3],
        [42.1, 25.5, 3.8],
      ],
      flash: [[63.2, 20.8, 3]],
      lidar: [63.2, 30, 2.9],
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
];
