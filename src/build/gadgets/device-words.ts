// The words printed on devices, by where each stands: the face seen straight on ("screen" for the face of a handheld that carries it), the middle of the word from its left and top
// (on a top face, from the far edge), its width and capital height, all as fractions of that face, the ink, and a turn in degrees for upright lettering (its width then runs along the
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
};
