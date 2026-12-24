// The catalogue's rows for the machines described as solids (build/gadgets/): key, name, family, size in millimetres (width, depth, height) and sockets. Pure data, and no three.js.
export const GADGET_ROWS: readonly (readonly [string, string, "classics" | "tablets-phones", readonly [number, number, number] | null, Readonly<Record<string, number>>])[] = [
  ["google-chromecast-1st-generation", "Chromecast (1st generation)", "classics", [72, 35, 12], { hdmi: 1, "usb-micro": 1 }],
  ["macintosh-keyboard", "Macintosh Keyboard", "classics", [340, 146, 64], {}],
  ["apple-usb-mouse", "Apple USB Mouse", "classics", [75, 75, 30], { "usb-a": 1 }],
  ["amazon-kindle", "Kindle (1st generation)", "tablets-phones", [135, 191, 18], { audio: 1, power: 1 }],
  ["nes-controller", "NES controller", "classics", [123.4, 53.2, 17.5], {}],
  ["snes-controller", "SNES controller", "classics", [144, 61.4, 15], {}],
  ["super-famicom-controller", "Super Famicom controller", "classics", [144, 61.4, 15], {}],
  ["famicom-controller-1", "Famicom controller I", "classics", [124, 51.4, 13], {}],
  ["famicom-controller-2", "Famicom controller II", "classics", [124, 51.4, 13], {}],
  ["super-famicom-cartridge", "Super Famicom cartridge", "classics", [130, 20, 86], {}],
  ["game-boy-cartridge", "Game Boy cartridge", "classics", [57, 7.5, 65.5], {}],
  ["famicom-cartridge", "Famicom cartridge", "classics", [108, 17, 69], {}],
  ["nes-cartridge", "NES cartridge", "classics", [120, 17, 134], {}],
  ["snes-cartridge", "SNES cartridge", "classics", [136, 20, 88], {}],
  ["nintendo-64-cartridge", "Nintendo 64 cartridge", "classics", [116, 18.5, 76.6], {}],
  ["mega-drive-cartridge", "Mega Drive cartridge", "classics", [118, 15, 68], {}],
  ["master-system-cartridge", "Master System cartridge", "classics", [108, 17, 69], {}],
  ["game-gear-cartridge", "Game Gear cartridge", "classics", [66, 10, 68], {}],
  ["atari-2600-cartridge", "Atari 2600 cartridge", "classics", [82, 20, 98], {}],
  ["game-boy-advance-cartridge", "Game Boy Advance cartridge", "classics", [60, 9, 35], {}],
  ["compact-disc", "Compact disc (CD)", "classics", [120, 1.2, 120], {}],
  ["cd-r", "Recordable CD (CD-R)", "classics", [120, 1.2, 120], {}],
  ["mini-cd", "Mini CD (8 cm)", "classics", [80, 1.2, 80], {}],
  ["video-cd", "Video CD", "classics", [120, 1.2, 120], {}],
  ["dvd", "DVD", "classics", [120, 1.2, 120], {}],
  ["hd-dvd", "HD DVD", "classics", [120, 1.2, 120], {}],
  ["blu-ray-disc", "Blu-ray Disc", "classics", [120, 1.2, 120], {}],
  ["laserdisc", "LaserDisc", "classics", [300, 2.5, 300], {}],
  ["gd-rom", "GD-ROM", "classics", [120, 1.2, 120], {}],
  ["gamecube-game-disc", "GameCube game disc", "classics", [80, 1.2, 80], {}],
  ["wii-u-optical-disc", "Wii U disc", "classics", [120, 1.2, 120], {}],
  ["vinyl-lp", "LP record (12-inch)", "classics", [301.6, 1.9, 301.6], {}],
  ["vinyl-single-7-inch", "Single record (7-inch)", "classics", [174.6, 1.9, 174.6], {}],
  ["shellac-78-rpm", "78 rpm record (10-inch)", "classics", [250.8, 2, 250.8], {}],
  ["record-adapter-45-rpm", "Record adapter (45 rpm)", "classics", [38, 1.9, 38], {}],
  ["floppy-disk-3-5-inch", "3.5-inch floppy disk", "classics", [90, 3.3, 94], {}],
  ["floppy-disk-5-25-inch", "5.25-inch floppy disk", "classics", [133.3, 1.8, 133.3], {}],
  ["floppy-disk-8-inch", "8-inch floppy disk", "classics", [203.2, 1.8, 203.2], {}],
  ["famicom-disk-card", "Famicom Disk Card", "classics", [71, 3, 76], {}],
  ["zip-disk", "Zip disk (100 MB)", "classics", [97, 6, 98], {}],
  ["compact-floppy-3-inch", "3-inch Compact Floppy Disc", "classics", [80, 5, 100], {}],
  ["playstation-memory-card", "PlayStation Memory Card", "classics", [42, 6.4, 55.2], {}],
  ["playstation-2-memory-card", "PlayStation 2 Memory Card", "classics", [42, 6.4, 55.2], {}],
  ["gamecube-memory-card", "GameCube Memory Card", "classics", [36, 6, 40.1], {}],
  ["dreamcast-vmu", "Dreamcast Visual Memory Unit", "classics", [47, 16, 80], {}],
  ["dreamcast-vmu-cap", "Dreamcast Visual Memory Unit cap", "classics", [46.6, 14.4, 11.9], {}],
  ["sd-card", "SD card", "classics", [24, 2.1, 32], {}],
  ["microsd-card", "microSD card", "classics", [11, 1, 15], {}],
  ["compactflash-card", "CompactFlash card", "classics", [42.8, 3.3, 36.4], {}],
  ["smartmedia-card", "SmartMedia card", "classics", [37, 0.76, 45], {}],
  ["memory-stick", "Memory Stick", "classics", [21.5, 2.8, 50], {}],
];

/** Where a part that plugs into another machine meets it, in the part's own millimetres (from the middle of its foot): the place, the way it goes in and which way is up. */
export const GADGET_PLUGS: Readonly<Record<string, { at: readonly [number, number, number]; into: readonly [number, number, number]; up: readonly [number, number, number] }>> = {
  "nes-controller": { at: [-24, 11, -76], into: [0, 0, -1], up: [0, 1, 0] },
  "famicom-controller-1": { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, -1] },
  "famicom-controller-2": { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, -1] },
};

/** The places of a machine that such a part goes into, in the machine's own millimetres, written the same way: the part's place, way in and way up fall on these. */
export const GADGET_PLACES: Readonly<Record<string, Readonly<Record<string, (typeof GADGET_PLUGS)[string]>>>> = {
  "family-computer-famicom": {
    "controller-1": { at: [-62, 34, -19], into: [1, 0, 0], up: [0, 1, 0] },
    "controller-2": { at: [62, 34, -19], into: [-1, 0, 0], up: [0, 1, 0] },
  },
  "atari-5200-four-port": {
    "controller-1": { at: [-78.4, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-2": { at: [-27.1, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-3": { at: [24, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-4": { at: [75.2, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
  },
  "atari-7800": {
    "controller-1": { at: [-45, 20, 93], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-2": { at: [45, 20, 93], into: [0, 0, -1], up: [0, 1, 0] },
  },
  "amiga-cd32": {
    "controller-1": { at: [-147.2, 14.6, -66], into: [1, 0, 0], up: [0, 1, 0] },
    "controller-2": { at: [-147.2, 14.6, -34], into: [1, 0, 0], up: [0, 1, 0] },
  },
};

/** The lids and doors that open: the group of solids that moves (its name), a point on the hinge, the hinge's direction and how far it turns, in degrees. */
export const GADGET_LIDS: Readonly<Record<string, Readonly<Record<string, { at: readonly [number, number, number]; axis: readonly [number, number, number]; turn: number }>>>> = {
  "atari-5200-four-port": { lid: { at: [0, 88, -148], axis: [1, 0, 0], turn: -82 } },
  "amiga-cd32": { lid: { at: [0, 57, -104], axis: [1, 0, 0], turn: -72 } },
};
