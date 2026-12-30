// The words printed on devices, by where each stands: the face seen straight on ("screen" for the face of a handheld that carries it), the middle of the word from its left and top
// (on a top face, from the far edge), its width and capital height (0 where the width alone sets it), all as fractions of that face, the ink, and a turn in degrees for upright lettering (its width then runs along the
// turned word) and whether the word is left out of the line drawing, which has a size limit. Every word was read on a photograph of the device. No mark or logo.
export type Face = "top" | "bottom" | "front" | "back" | "left" | "right";
export type Ink = "white" | "silver" | "lightgrey" | "grey" | "dark" | "red" | "orange" | "yellow" | "green" | "blue" | "gold";
export type Spot = readonly [face: Face | "screen", word: string, u: number, v: number, wide: number, high: number, ink: Ink, turn?: number, fine?: boolean];

const each = (keys: string, spots: readonly Spot[]): Record<string, readonly Spot[]> => Object.fromEntries(keys.split(" ").map((key) => [key, spots]));

export const DEVICE_WORDS: Readonly<Record<string, readonly Spot[]>> = {
  "atari-2600-four-switch": [
    ["front", "ATARI", 0.897, 0.755, 0.057, 0.175, "silver"],
  ],
  ...each("atari-2600-light-sixer atari-2600-cx2600-heavy-sixer", [
    ["front", "ATARI", 0.896, 0.755, 0.057, 0.175, "silver"],
  ]),
  "atari-2600-darth-vader": [
    ["front", "ATARI 2600", 0.204, 0.441, 0.107, 0.17, "silver"],
  ],
  "atari-2600-jr": [
    ["top", "ATARI", 0.507, 0.451, 0.141, 0.066, "grey"],
  ],
  "atari-5200-four-port": [
    ["top", "ATARI 5200", 0.143, 0.602, 0.128, 0.025, "silver"],
    ["top", "POWER ON/OFF", 0.928, 0.715, 0.065, 0.012, "red"],
  ],
  "atari-7800": [
    ["top", "ATARI", 0.19, 0.449, 0.061, 0.025, "white"],
    ["top", "7800 PROSYSTEM", 0.244, 0.49, 0.212, 0.027, "white"],
  ],
  "atari-jaguar": [
    ["top", "ATARI", 0.512, 0.681, 0.068, 0.04, "white"],
  ],
  "master-system-original": [
    ["top", "SEGA", 0.184, 0.242, 0.061, 0.04, "silver"],
    ["top", "MASTER SYSTEM/Power Base", 0.321, 0.242, 0.214, 0.027, "silver"],
    ["top", "CARTRIDGE INPUT", 0.622, 0.158, 0.104, 0.016, "white"],
    ["top", "RESET", 0.567, 0.29, 0.037, 0.018, "white"],
    ["top", "PAUSE", 0.68, 0.29, 0.037, 0.018, "white"],
    ["top", "POWER", 0.109, 0.94, 0.054, 0.02, "white"],
    ["top", "CONTROL 1", 0.451, 0.94, 0.073, 0.019, "white"],
    ["top", "CONTROL 2", 0.536, 0.94, 0.073, 0.019, "white"],
    ["top", "CARD INPUT", 0.86, 0.94, 0.079, 0.019, "white"],
  ],
  "master-system-ii": [
    ["top", "SEGA", 0.485, 0.152, 0.17, 0.064, "white"],
    ["top", "Master System", 0.459, 0.241, 0.376, 0.082, "red"],
    ["top", "II", 0.673, 0.241, 0.043, 0.082, "white"],
    ["top", "CARTRIDGE INPUT", 0.5, 0.431, 0.149, 0.025, "grey"],
    ["top", "PAUSE", 0.159, 0.386, 0.039, 0.014, "red"],
    ["top", "POWER", 0.12, 0.642, 0.049, 0.015, "white"],
    ["top", "ON", 0.135, 0.741, 0.019, 0.014, "white"],
    ["top", "OFF", 0.179, 0.741, 0.025, 0.014, "white"],
    ["top", "SEGA", 0.85, 0.814, 0.103, 0.039, "white"],
    ["top", "MASTER SYSTEM II", 0.85, 0.857, 0.195, 0.026, "white"],
    ["top", "POWER BASE", 0.85, 0.895, 0.123, 0.023, "white"],
  ],
  "sega-mark-iii": [
    ["top", "SEGA MARK III", 0.211, 0.455, 0.278, 0.045, "silver"],
    ["top", "PAUSE", 0.606, 0.358, 0.045, 0.018, "white"],
    ["top", "POWER ON", 0.791, 0.358, 0.068, 0.018, "white"],
    ["top", "SEGA", 0.841, 0.533, 0.067, 0.036, "blue"],
    ["front", "COMPUTER TV GAME", 0.214, 0.184, 0.294, 0.119, "white"],
    ["front", "JOY-2", 0.748, 0.184, 0.04, 0.1, "white"],
    ["front", "JOY-1", 0.878, 0.184, 0.04, 0.1, "white"],
  ],
  "mega-drive-genesis-model-2": [
    ["top", "GENESIS", 0.5, 0.167, 0.319, 0.039, "silver"],
    ["top", "SEGA", 0.5, 0.657, 0.126, 0.043, "silver"],
    ["top", "POWER", 0.303, 0.8, 0.065, 0.016, "grey"],
    ["top", "RESET", 0.697, 0.8, 0.061, 0.016, "grey"],
  ],
  "genesis-3": [
    ["top", "SEGA", 0.5, 0.272, 0.151, 0.042, "silver"],
    ["top", "GENESIS", 0.5, 0.424, 0.411, 0.062, "silver"],
    ["top", "3", 0.5, 0.505, 0.08, 0.085, "silver"],
    ["top", "POWER", 0.158, 0.525, 0.068, 0.021, "grey"],
    ["top", "RESET", 0.842, 0.525, 0.065, 0.021, "grey"],
  ],
  "32x": [
    ["top", "GENESIS", 0.5, 0.559, 0.159, 0.025, "grey"],
    ["top", "32X", 0.5, 0.642, 0.135, 0.082, "white"],
  ],
  "mega-cd-sega-cd-model-2": [
    ["top", "AUDIO", 0.683, 0.88, 0.039, 0.019, "grey"],
    ["top", "OPEN", 0.936, 0.813, 0.035, 0.019, "grey"],
  ],
  "playstation-2-slim": [
    ["top", "SONY", 0.077, 0.053, 0.075, 0.025, "grey"],
  ],
  "playstation-3-original": [
    ["top", "PLAYSTATION 3", 0.5, 0.48, 0.603, 0.024, "silver", -90],
  ],
  "playstation-3-slim": [
    ["top", "PS3", 0.755, 0.387, 0.347, 0.092, "grey"],
    ["front", "SONY", 0.074, 0.322, 0.081, 0.13, "grey"],
  ],
  "playstation-4-original": [
    ["front", "SONY", 0.08, 0.215, 0.079, 0.078, "silver"],
    ["front", "PS4", 0.886, 0.236, 0.115, 0.115, "grey"],
  ],
  "xbox-360-s": [
    ["front", "XBOX 360", 0.553, 0.145, 0.162, 0.107, "silver", -90],
    ["right", "XBOX 360", 0.553, 0.377, 0.198, 0.025, "grey"],
  ],
  "xbox-one": [
    ["top", "XBOX", 0.079, 0.929, 0.059, 0.02, "silver"],
    ["top", "ONE", 0.079, 0.948, 0.039, 0.013, "silver"],
  ],
  "psp-psp-1000": [
    ["screen", "SONY", 0.845, 0.158, 0.088, 0.037, "silver"],
    ["screen", "VOL", 0.323, 0.916, 0.022, 0.016, "white"],
    ["screen", "PSP", 0.5, 0.916, 0.132, 0.045, "silver"],
    ["screen", "POWER", 0.92, 0.735, 0.048, 0.022, "green"],
    ["screen", "HOLD", 0.916, 0.824, 0.039, 0.02, "grey"],
    ["front", "DC IN", 0.841, 0.398, 0.035, 0.115, "grey"],
  ],
  "playstation-vita-pch-1000": [
    ["screen", "SONY", 0.148, 0.127, 0.077, 0.031, "silver"],
    ["screen", "PSVITA", 0.5, 0.886, 0.115, 0.046, "grey"],
  ],
  "wii-u": [
    ["top", "Nintendo", 0.216, 0.04, 0.157, 0.02, "grey"],
    ["front", "Wii U", 0.899, 0.716, 0.116, 0.128, "lightgrey"],
  ],
  "colecovision": [
    ["top", "ON", 0.566, 0.795, 0.021, 0.015, "dark"],
    ["top", "OFF", 0.566, 0.879, 0.026, 0.015, "red"],
    ["top", "INSERT CARTRIDGE HERE", 0.756, 0.796, 0.202, 0.017, "dark", 0, true],
    ["top", "RESET", 0.867, 0.879, 0.038, 0.016, "red"],
    ["front", "EXPANSION MODULE INTERFACE", 0.736, 0.228, 0.184, 0.075, "dark", 0, true],
    ["front", "COLECO", 0.935, 0.536, 0.071, 0.105, "white", 0, true],
  ],
  "intellivision": [
    ["top", "MATTEL ELECTRONICS", 0.131, 0.852, 0.123, 0.018, "dark"],
    ["top", "Intellivision", 0.263, 0.852, 0.143, 0.037, "dark"],
    ["top", "OFF", 0.881, 0.781, 0.023, 0.016, "dark"],
    ["top", "ON", 0.92, 0.781, 0.019, 0.016, "dark"],
  ],
  "virtual-boy": [
    ["front", "VIRTUAL BOY", 0.207, 0.39, 0.251, 0.201, "dark"],
  ],
  "nomad": [
    ["screen", "SEGA", 0.113, 0.082, 0.107, 0.064, "silver"],
    ["screen", "LOW BATT.", 0.767, 0.099, 0.097, 0.021, "white"],
    ["screen", "X", 0.767, 0.221, 0.016, 0.026, "grey"],
    ["screen", "Y", 0.837, 0.162, 0.016, 0.026, "grey"],
    ["screen", "Z", 0.908, 0.121, 0.016, 0.026, "grey"],
    ["screen", "GENESIS", 0.28, 0.902, 0.093, 0.02, "white"],
    ["screen", "NOMAD", 0.418, 0.879, 0.175, 0.059, "silver"],
    ["screen", "MODE", 0.635, 0.807, 0.052, 0.019, "white"],
    ["screen", "START", 0.706, 0.806, 0.054, 0.019, "white"],
  ],
  "xbox-360-original": [
    ["front", "XBOX 360", 0.573, 0.432, 0.125, 0.082, "silver", -90],
    ["right", "XBOX 360", 0.492, 0.441, 0.328, 0.032, "lightgrey"],
  ],
  "atari-5200-two-port": [
    ["top", "ATARI 5200", 0.151, 0.607, 0.133, 0.025, "silver"],
    ["top", "POWER ON/OFF", 0.928, 0.715, 0.065, 0.012, "red"],
  ],
  "psp-go-psp-n1000": [
    ["screen", "SONY", 0.5, 0.054, 0.105, 0.032, "silver"],
    ["screen", "PSP", 0.5, 0.913, 0.155, 0.055, "silver"],
  ],
  "gopro-hero9-black": [
    ["back", "GoPro", 0.11, 0.7, 0.23, 0, "grey", -90],
    ["front", "GoPro", 0.32, 0.58, 0.26, 0, "white"],
    ["right", "9", 0.93, 0.32, 0.08, 0, "grey"],
  ],
  "gopro-hero10-black": [
    ["front", "GoPro", 0.33, 0.59, 0.19, 0, "white"],
  ],
  "gopro-hero11-black": [
    ["front", "GoPro", 0.23, 0.71, 0.22, 0, "grey"],
    ["right", "11", 0.94, 0.27, 0.06, 0, "white"],
  ],
  "gopro-hero13-black": [
    ["front", "GoPro", 0.31, 0.77, 0.26, 0, "grey"],
  ],
  "gopro-hero5-black": [
    ["front", "GoPro", 0.71, 0.79, 0.23, 0, "grey"],
  ],
  "gopro-hero6-black": [
    ["front", "GoPro", 0.5, 0.56, 0.23, 0, "white"],
  ],
  "gopro-hero7-black": [
    ["front", "GoPro", 0.76, 0.68, 0.25, 0, "white"],
  ],
  "gopro-hero-2018": [
    ["front", "GoPro", 0.64, 0.76, 0.21, 0, "grey"],
  ],
  "gopro-hero8-black": [
    ["left", "8", 0.15, 0.62, 0.09, 0, "white"],
  ],
  "gopro-hero4-black": [
    ["front", "HERO4", 0.68, 0.85, 0.36, 0, "dark"],
  ],
  "dji-osmo-action-3": [
    ["front", "dji", 0.14, 0.82, 0.09, 0, "grey"],
    ["front", "ACTION", 0.71, 0.85, 0.24, 0, "grey"],
    ["front", "3", 0.9, 0.85, 0.04, 0, "white"],
  ],
  "dji-osmo-action-4": [
    ["front", "dji", 0.24, 0.76, 0.1, 0, "white"],
    ["front", "ACTION", 0.68, 0.75, 0.22, 0, "grey"],
    ["front", "4", 0.89, 0.75, 0.04, 0, "grey"],
  ],
  "insta360-x3": [
    ["front", "Insta360", 0.56, 0.82, 0.23, 0, "white"],
  ],
  "insta360-x4": [
    ["front", "Insta360", 0.74, 0.7, 0.13, 0, "white"],
  ],
  "gopro-hd-hero2": [
    ["front", "HERO2", 0.77, 0.82, 0.34, 0, "dark"],
  ],
  "gopro-max": [
    ["left", "MAX", 0.15, 0.43, 0.15, 0, "grey"],
    ["front", "GoPro", 0.62, 0.75, 0.2, 0, "white"],
  ],
  "dji-osmo-action": [
    ["front", "dji", 0.09, 0.83, 0.07, 0, "grey"],
    ["front", "OSMO", 0.62, 0.89, 0.12, 0, "white"],
    ["front", "ACTION", 0.78, 0.89, 0.16, 0, "white"],
  ],
  "amazon-echo": [
    ["front", "amazon", 0.62, 0.95, 0.32, 0, "grey"],
  ],
  "quicktake-100-battery-door": [
    ["top", "QuickTake", 0.74, 0.33, 0.09, 0, "white"],
    ["top", "100", 0.69, 0.37, 0.03, 0, "white"],
  ],
  "nokia-3310": [
    ["back", "NOKIA", 0.51, 0.17, 0.35, 0, "white"],
  ],
  "blackberry-storm-9530": [
    ["front", "BlackBerry", 0.27, 0.12, 0.15, 0, "white"],
  ],
  "motorola-razr-2025": [
    ["back", "razr", 0.57, 0.91, 0.22, 0, "grey"],
  ],
  "palm-iii": [
    ["front", "3Com", 0.17, 0.075, 0.11, 0, "white"],
    ["front", "Palm", 0.66, 0.04, 0.075, 0, "white"],
    ["front", "III", 0.71, 0.035, 0.035, 0, "white"],
  ],
  "pilot-1000": [
    ["front", "pilot", 0.2, 0.04, 0.15, 0, "white"],
    ["front", "USRobotics", 0.79, 0.04, 0.2, 0, "white"],
    ["back", "Graffiti", 0.21, 0.047, 0.11, 0, "white"],
    ["back", "Alphabet", 0.34, 0.047, 0.13, 0, "white"],
    ["back", "Heavy", 0.51, 0.047, 0.08, 0, "white"],
    ["back", "dot", 0.58, 0.047, 0.04, 0, "white"],
    ["back", "indicates", 0.65, 0.047, 0.1, 0, "white"],
    ["back", "starting", 0.75, 0.047, 0.09, 0, "white"],
    ["back", "point", 0.84, 0.047, 0.07, 0, "white"],
    ["back", "Punctuation", 0.22, 0.296, 0.14, 0, "white"],
    ["back", "Shift", 0.33, 0.296, 0.06, 0, "white"],
    ["back", "tap", 0.4, 0.296, 0.04, 0, "white"],
    ["back", "once", 0.45, 0.296, 0.05, 0, "white"],
    ["back", "Write", 0.55, 0.296, 0.065, 0, "white"],
    ["back", "to", 0.67, 0.296, 0.025, 0, "white"],
    ["back", "exit", 0.71, 0.296, 0.045, 0, "white"],
    ["back", "shift", 0.76, 0.296, 0.05, 0, "white"],
    ["back", "mode", 0.83, 0.296, 0.07, 0, "white"],
    ["back", "RESET", 0.81, 0.53, 0.085, 0, "white"],
    ["back", "MADE", 0.49, 0.55, 0.08, 0, "white"],
    ["back", "IN", 0.55, 0.55, 0.03, 0, "white"],
    ["back", "SINGAPORE", 0.65, 0.55, 0.16, 0, "white"],
    ["back", "pilot", 0.5, 0.575, 0.095, 0, "white"],
    ["back", "1000", 0.59, 0.575, 0.065, 0, "white"],
    ["back", "USRobotics", 0.73, 0.575, 0.16, 0, "white"],
  ],
  "visor-deluxe": [
    ["front", "visor", 0.8, 0.3, 0.075, 0, "white"],
  ],
  "messagepad-original-model": [
    ["back", "Apple", 0.42, 0.165, 0.075, 0, "white"],
    ["back", "Computer", 0.53, 0.165, 0.13, 0, "white"],
    ["back", "Inc.", 0.63, 0.165, 0.045, 0, "white"],
  ],
  "apple-pencil-1st-generation": [
    ["front", "Pencil", 0.87, 0.36, 0.08, 0, "dark"],
  ],
  "yubikey-5ci": [
    ["front", "yubico", 0.68, 0.53, 0.24, 0, "dark"],
  ],
  "yubikey-nano": [
    ["front", "yubico", 0.5, 0.23, 0.61, 0, "dark"],
  ],
  "imagewriter-ii": [
    ["front", "ImageWriter", 0.244, 0.789, 0.108, 0, "grey"],
    ["front", "II", 0.31, 0.769, 0.014, 0, "grey"],
  ],
  "imagewriter-lq": [
    ["top", "ImageWriter", 0.844, 0.638, 0.066, 0, "grey", 0, true],
    ["top", "LQ", 0.89, 0.638, 0.018, 0, "grey", 0, true],
  ],
  "laserwriter-iint": [
    ["front", "LaserWriter", 0.184, 0.89, 0.063, 0, "grey"],
    ["front", "II", 0.224, 0.89, 0.01, 0, "grey", 0, true],
  ],
  "stylewriter-ii": [
    ["front", "StyleWriter", 0.546, 0.755, 0.075, 0, "grey"],
    ["front", "II", 0.595, 0.747, 0.012, 0, "grey"],
  ],
  "stylewriter-1200": [
    ["front", "StyleWriter", 0.605, 0.534, 0.061, 0, "grey"],
    ["front", "1200", 0.657, 0.541, 0.03, 0, "grey"],
  ],
  "portable-stylewriter": [
    ["top", "Portable", 0.202, 0.681, 0.053, 0, "white"],
    ["top", "StyleWriter", 0.27, 0.656, 0.071, 0, "white"],
  ],
  "messagepad-120": [
    ["front", "Newton", 0.369, 0.068, 0.1, 0, "white"],
    ["front", "MessagePad", 0.58, 0.834, 0.13, 0, "grey"],
    ["front", "120", 0.679, 0.824, 0.045, 0, "grey"],
  ],
  "messagepad-130": [
    ["front", "Newton", 0.523, 0.065, 0.125, 0, "grey"],
    ["front", "MessagePad", 0.462, 0.895, 0.174, 0, "grey"],
    ["front", "130", 0.594, 0.895, 0.06, 0, "grey"],
  ],
  "color-stylewriter-1500": [
    ["front", "Color", 0.451, 0.703, 0.035, 0, "grey"],
    ["front", "StyleWriter", 0.508, 0.703, 0.067, 0, "grey"],
    ["front", "1500", 0.566, 0.703, 0.033, 0, "grey"],
  ],
  "palm-m130": [
    ["front", "palm", 0.29, 0.046, 0.052, 0, "dark"],
    ["front", "m130", 0.801, 0.059, 0.078, 0, "grey"],
  ],
  "palm-m505": [
    ["front", "palm", 0.195, 0.067, 0.085, 0, "white"],
    ["front", "m505", 0.789, 0.072, 0.065, 0, "white"],
  ],
  "zire-m150": [
    ["front", "Zire", 0.216, 0.049, 0.119, 0, "grey"],
    ["front", "palm", 0.499, 0.049, 0.07, 0, "white"],
  ],
  "zire-21": [
    ["front", "Zire", 0.267, 0.039, 0.123, 0, "grey"],
    ["front", "palm", 0.5, 0.04, 0.075, 0, "grey"],
  ],
  "zire-71": [
    ["front", "Zire", 0.186, 0.061, 0.111, 0, "white"],
    ["front", "71", 0.271, 0.061, 0.05, 0, "white"],
    ["front", "palm", 0.496, 0.062, 0.078, 0, "white"],
  ],
  "zire-72": [
    ["front", "palmOne", 0.173, 0.055, 0.157, 0, "dark"],
    ["front", "Zire", 0.726, 0.055, 0.101, 0, "dark"],
    ["front", "72s", 0.825, 0.055, 0.077, 0, "dark"],
  ],
  "tungsten-e": [
    ["front", "TUNGSTEN", 0.237, 0.062, 0.185, 0, "grey"],
    ["front", "E", 0.363, 0.062, 0.021, 0, "grey"],
    ["front", "palm", 0.509, 0.058, 0.078, 0, "grey"],
  ],
  "tungsten-e2": [
    ["front", "palm", 0.258, 0.067, 0.138, 0, "dark"],
    ["front", "TUNGSTEN", 0.71, 0.069, 0.181, 0, "dark"],
    ["front", "E2", 0.834, 0.069, 0.044, 0, "dark"],
  ],
  "tungsten-t3": [
    ["front", "TUNGSTEN", 0.206, 0.043, 0.19, 0, "dark"],
    ["front", "T3", 0.34, 0.043, 0.047, 0, "dark"],
    ["front", "palm", 0.489, 0.04, 0.065, 0, "grey"],
  ],
  "palm-i705": [
    ["front", "palm", 0.158, 0.142, 0.082, 0, "grey"],
  ],
  "visor-prism": [
    ["front", "visor", 0.8, 0.07, 0.11, 0, "white"],
  ],
  "visor-edge": [
    ["front", "visor", 0.75, 0.07, 0.09, 0, "dark"],
  ],
  "palm-tx": [
    ["front", "palm", 0.78, 0.15, 0.07, 0, "white"],
  ],
  "visor-neo": [
    ["front", "visor", 0.81, 0.06, 0.11, 0, "white"],
  ],
  "visor-pro": [
    ["front", "visor", 0.84, 0.06, 0.11, 0, "dark"],
  ],
};
