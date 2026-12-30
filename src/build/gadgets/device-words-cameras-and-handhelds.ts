// The words read on cameras, handhelds, printers and telephones, as device-words.ts sets them out.
import type { Spot } from "./device-words.ts";

export const CAMERA_WORDS: Readonly<Record<string, readonly Spot[]>> = {
  "gopro-hero9-black": [
    ["back", "GoPro", 0.11, 0.7, 0.23, 0, "grey", -90],
    ["right", "9", 0.93, 0.32, 0.08, 0, "grey"],
  ],
  "gopro-hero11-black": [
    ["right", "11", 0.94, 0.27, 0.06, 0, "white"],
  ],
  "gopro-hero8-black": [
    ["left", "8", 0.15, 0.62, 0.09, 0, "white"],
  ],
  "gopro-hero4-black": [
    ["front", "HERO4", 0.68, 0.875, 0.3, 0, "dark"],
  ],
  "dji-osmo-action-3": [
    ["front", "dji", 0.14, 0.82, 0.09, 0, "grey"],
    ["front", "ACTION", 0.71, 0.85, 0.24, 0, "grey"],
    ["front", "3", 0.9, 0.85, 0.04, 0, "white"],
  ],
  "dji-osmo-action-4": [
    ["front", "dji", 0.24, 0.76, 0.1, 0, "white"],
    ["front", "ACTION", 0.68, 0.8, 0.19, 0, "grey"],
    ["front", "4", 0.87, 0.8, 0.04, 0, "grey"],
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
