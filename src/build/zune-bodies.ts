// The Zunes, one row per body, held upright. Sizes are the listed ones; everything else is read from photographs of each body, so places are estimates to about a millimetre. Across and down are as it is held
// upright; across on the back runs from the left as seen from behind. No marks and no writing on the shells.
import type { SlabBody } from "./slab-body.ts";

export const ZUNE_BODIES: readonly SlabBody[] = [
  // 2006: a raised metal frame round the picture that runs on round the pad, a key at each side of it. The hold switch and the headphone socket on the top end, the connector on the foot
  {
    key: "zune-30",
    shell: "plastic-black",
    face: "plastic-black",
    r: 5,
    edge: 2.5,
    screen: [45.7, 61, 7.9, 0.8],
    front: {
      patches: [[5.8, 5.4, 49.4, 66.5, 2, "alu-dark"], [13.5, 70.6, 34, 34, 17, "alu-dark"]],
      pad: [87.6, 27, 13.5, 6, "plastic-black"],
      keys: [[8.4, 87.6, 4, "back"], [52.6, 87.6, 4, "play"]],
    },
    back: { lenses: [] },
    top: [["switch", 10, 10, "hold"], ["jack", 51.5, 4]],
    bottom: [["dock-30", 30.5]],
  },
  // 2007 and 2008, the 80 and 120 GB: a black face on a silver shell, the pad a rounded square with a metal rim. On the top end the hold switch, the black cap of the aerial, which is also on the back, and the headphone socket
  {
    key: "zune-80",
    shell: "shell-silver",
    face: "plastic-black",
    r: 3.5,
    edge: 1.6,
    screen: [48.8, 65.4, 5.9, 0.6],
    front: { pad: [90.4, 25.6, 9, 6, "plastic-black", "steel"], keys: [[8.9, 87, 4.3, "back"], [51.9, 87, 4.3, "play"]] },
    back: { lenses: [], patches: [[21, 0, 19, 6, 1.5, "plastic-black"]] },
    top: [["switch", 10.3, 10, "hold"], ["cover", 30.5, 20], ["jack", 54, 4]],
    bottom: [["dock-30", 30.5]],
  },
  // 2007 and 2008, the flash players (4, 8 and 16 GB): the same face, narrow. On the top end the hold switch at one corner and a slot for a strap at the other; on the foot the connector and the headphone socket
  {
    key: "zune-4",
    shell: "shell-silver",
    face: "plastic-black",
    r: 3,
    edge: 1.4,
    screen: [31.7, 43.6, 4.5, 0.4],
    front: { pad: [71.8, 25.2, 9, 5.6, "plastic-black", "steel"], keys: [[7.4, 57.9, 3.5, "back"], [34, 57.9, 3.5, "play"]] },
    back: { lenses: [], patches: [[13.7, 0, 14, 4.8, 1.2, "plastic-black"]] },
    top: [["switch", 7.5, 7, "hold"], ["cover", 20.7, 14], ["grille", 34.5, 5.5]],
    bottom: [["dock-30", 16.5], ["jack", 34.5, 3.6]],
  },
  // 2009 and 2010: all glass over a metal foot with a key set in it, power on the top end, the media key on the left side, the headphone socket and the connector on the foot. The back is brushed metal with four screws and a black end
  {
    key: "zune-hd-16",
    shell: "alu",
    r: 3,
    edge: 1.6,
    screen: [41.1, 73, 6.5, 0.4],
    front: { patches: [[1.2, 85.6, 50.3, 15.2, 1.6, "alu"]], footKey: [87.4, 20, 16.5, 3.8, "home"] },
    back: { lenses: [], patches: [[0.6, 87, 51.5, 14.5, 2.4, "plastic-black"]], contacts: [[3.6, 3.6, 1.4], [49.1, 3.6, 1.4], [3.6, 83, 1.4], [49.1, 83, 1.4]] },
    left: [["button", 24, 15, "media"]],
    top: [["button", 26.35, 10, "power"]],
    bottom: [["jack", 8.5, 3.8], ["dock-30", 30]],
  },
];
