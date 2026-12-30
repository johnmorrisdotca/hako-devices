// The words read on storage, controllers, boards and other accessories, as device-words.ts sets them out.
import type { Spot } from "./device-words.ts";

export const ACCESSORY_WORDS: Readonly<Record<string, readonly Spot[]>> = {
  "google-chromecast-audio": [
    ["back", "Designed", 0.114, 0.678, 0.121, 0, "white", 90],
    ["back", "RUX-J42", 0.094, 0.277, 0.103, 0, "white", -90],
    ["back", "Google", 0.222, 0.805, 0.092, 0, "white"],
    ["back", "Model", 0.064, 0.365, 0.076, 0, "white", -90],
    ["back", "China", 0.961, 0.389, 0.074, 0, "white", 90],
    ["back", "Made", 0.93, 0.283, 0.069, 0, "white", 90],
    ["back", "by", 0.166, 0.751, 0.033, 0, "white"],
    ["back", "in", 0.949, 0.335, 0.023, 0, "white", 90],
  ],
  "nvidia-shield-tv-2017": [
    ["back", "HDMI", 0.616, 0.587, 0.094, 0, "grey"],
  ],
  "synology-ds1019-plus": [
    ["front", "DS1019+", 0.936, 0.949, 0.073, 0, "grey"],
    ["front", "STATUS", 0.965, 0.226, 0.043, 0, "grey"],
    ["front", "LAN", 0.961, 0.282, 0.028, 0, "grey"],
    ["front", "LAN", 0.961, 0.338, 0.028, 0, "grey"],
  ],
  "synology-ds118": [
    ["front", "DS118", 0.235, 0.916, 0.157, 0, "grey"],
    ["front", "STATUS", 0.686, 0.247, 0.119, 0, "grey"],
    ["front", "DISK", 0.703, 0.367, 0.086, 0, "grey"],
    ["front", "LAN", 0.711, 0.307, 0.07, 0, "grey"],
  ],
  "synology-ds119j": [
    ["front", "DS119j", 0.261, 0.916, 0.211, 0, "grey"],
    ["front", "STATUS", 0.686, 0.247, 0.119, 0, "grey"],
    ["back", "RESET", 0.362, 0.759, 0.098, 0, "grey"],
    ["front", "DISK", 0.703, 0.367, 0.086, 0, "grey"],
    ["front", "LAN", 0.711, 0.307, 0.07, 0, "grey"],
    ["back", "DC", 0.291, 0.831, 0.049, 0, "grey"],
    ["back", "IN", 0.343, 0.831, 0.038, 0, "grey"],
  ],
  "synology-ds120j": [
    ["front", "DS120j", 0.261, 0.916, 0.211, 0, "grey"],
    ["front", "STATUS", 0.686, 0.247, 0.119, 0, "grey"],
    ["back", "RESET", 0.362, 0.759, 0.098, 0, "grey"],
    ["front", "DISK", 0.703, 0.367, 0.086, 0, "grey"],
    ["front", "LAN", 0.711, 0.307, 0.07, 0, "grey"],
    ["back", "DC", 0.291, 0.831, 0.049, 0, "grey"],
    ["back", "IN", 0.343, 0.831, 0.038, 0, "grey"],
  ],
  "synology-ds1520-plus": [
    ["front", "DS1520+", 0.928, 0.948, 0.077, 0, "white"],
    ["front", "STATUS", 0.957, 0.223, 0.044, 0, "grey"],
    ["front", "DISK", 0.949, 0.284, 0.03, 0, "grey"],
    ["front", "DISK", 0.949, 0.341, 0.03, 0, "grey"],
    ["front", "DISK", 0.949, 0.398, 0.03, 0, "grey"],
    ["front", "DISK", 0.949, 0.455, 0.03, 0, "grey"],
    ["front", "DISK", 0.949, 0.517, 0.03, 0, "grey"],
  ],
  "synology-ds1618-plus": [
    ["front", "Synology", 0.148, 0.093, 0.091, 0, "grey"],
  ],
  "synology-ds1621-plus": [
    ["front", "Synology", 0.15, 0.093, 0.097, 0, "grey"],
  ],
  "synology-ds1621xs-plus": [
    ["front", "Synology", 0.151, 0.087, 0.096, 0, "grey"],
  ],
  "synology-ds1819-plus": [
    ["front", "Synology", 0.11, 0.085, 0.081, 0, "grey"],
  ],
  "synology-ds218": [
    ["front", "DS218", 0.197, 0.899, 0.119, 0, "grey"],
    ["front", "STATUS", 0.872, 0.174, 0.08, 0, "grey"],
    ["front", "LAN", 0.885, 0.243, 0.054, 0, "grey"],
    ["front", "DISK", 0.868, 0.309, 0.054, 0, "grey"],
    ["front", "DISK", 0.868, 0.377, 0.054, 0, "grey"],
  ],
  "synology-ds218-plus": [
    ["front", "DS218+", 0.219, 0.895, 0.153, 0, "grey"],
    ["front", "STATUS", 0.86, 0.174, 0.082, 0, "grey"],
    ["front", "DISK", 0.855, 0.308, 0.056, 0, "grey"],
    ["front", "DISK", 0.855, 0.377, 0.056, 0, "grey"],
    ["front", "LAN", 0.878, 0.243, 0.051, 0, "grey"],
  ],
  "synology-ds218j": [
    ["front", "DS218j", 0.193, 0.914, 0.153, 0, "grey"],
    ["front", "STATUS", 0.779, 0.247, 0.08, 0, "grey"],
    ["front", "DISK", 0.775, 0.367, 0.052, 0, "grey"],
    ["front", "DISK", 0.775, 0.425, 0.052, 0, "grey"],
    ["front", "LAN", 0.795, 0.307, 0.048, 0, "grey"],
  ],
  "synology-ds218play": [
    ["front", "DS218play", 0.213, 0.909, 0.191, 0, "grey"],
    ["front", "STATUS", 0.776, 0.244, 0.087, 0, "grey"],
    ["front", "LAN", 0.791, 0.305, 0.057, 0, "grey"],
    ["front", "DISK", 0.77, 0.364, 0.057, 0, "grey"],
    ["front", "DISK", 0.77, 0.422, 0.057, 0, "grey"],
  ],
  "synology-ds220-plus": [
    ["front", "DS220+", 0.213, 0.897, 0.15, 0, "grey"],
    ["front", "STATUS", 0.873, 0.172, 0.081, 0, "grey"],
    ["front", "DISK", 0.862, 0.373, 0.054, 0, "grey"],
    ["front", "DISK", 0.862, 0.44, 0.054, 0, "grey"],
    ["front", "LAN", 0.869, 0.241, 0.046, 0, "grey"],
    ["front", "LAN", 0.869, 0.307, 0.046, 0, "grey"],
  ],
  "synology-ds220j": [
    ["front", "DS220j", 0.198, 0.917, 0.151, 0, "grey"],
    ["front", "STATUS", 0.778, 0.246, 0.079, 0, "grey"],
    ["front", "DISK", 0.774, 0.366, 0.052, 0, "grey"],
    ["front", "DISK", 0.774, 0.427, 0.052, 0, "grey"],
    ["front", "LAN", 0.794, 0.307, 0.048, 0, "grey"],
  ],
  "synology-ds2419-plus": [
    ["front", "Synology", 0.129, 0.128, 0.088, 0, "grey"],
  ],
  "synology-ds418": [
    ["front", "DS418", 0.921, 0.94, 0.058, 0, "grey"],
    ["front", "STATUS", 0.955, 0.223, 0.045, 0, "grey"],
    ["front", "DISK", 0.947, 0.283, 0.031, 0, "grey"],
    ["front", "DISK", 0.947, 0.343, 0.031, 0, "grey"],
    ["front", "DISK", 0.947, 0.402, 0.031, 0, "grey"],
    ["front", "DISK", 0.947, 0.462, 0.031, 0, "grey"],
  ],
  "synology-ds418j": [
    ["front", "Synology", 0.879, 0.946, 0.124, 0, "grey"],
    ["front", "DS418j", 0.5, 0.274, 0.079, 0, "grey"],
    ["front", "STATUS", 0.174, 0.397, 0.066, 0, "grey"],
    ["front", "HDD1", 0.7, 0.397, 0.048, 0, "grey"],
    ["front", "HDD2", 0.779, 0.397, 0.048, 0, "grey"],
    ["front", "HDD3", 0.855, 0.397, 0.048, 0, "grey"],
    ["front", "HDD4", 0.934, 0.397, 0.048, 0, "grey"],
    ["front", "LAN", 0.305, 0.397, 0.038, 0, "grey"],
  ],
  "synology-ds420-plus": [
    ["front", "DS420+", 0.921, 0.94, 0.069, 0, "grey"],
    ["front", "STATUS", 0.953, 0.22, 0.045, 0, "grey"],
    ["front", "DISK", 0.945, 0.28, 0.031, 0, "grey"],
    ["front", "DISK", 0.945, 0.34, 0.031, 0, "grey"],
    ["front", "DISK", 0.945, 0.4, 0.031, 0, "grey"],
    ["front", "DISK", 0.945, 0.46, 0.031, 0, "grey"],
  ],
  "synology-ds420j": [
    ["front", "Synology", 0.877, 0.94, 0.123, 0, "grey"],
    ["front", "DS420j", 0.5, 0.277, 0.079, 0, "grey"],
    ["front", "STATUS", 0.171, 0.396, 0.069, 0, "grey"],
    ["front", "HDD1", 0.699, 0.396, 0.047, 0, "grey"],
    ["front", "HDD2", 0.778, 0.396, 0.047, 0, "grey"],
    ["front", "HDD3", 0.856, 0.396, 0.047, 0, "grey"],
    ["front", "HDD4", 0.933, 0.396, 0.047, 0, "grey"],
    ["front", "LAN", 0.302, 0.396, 0.04, 0, "grey"],
  ],
  "synology-ds620slim": [
    ["front", "Synology", 0.186, 0.883, 0.137, 0, "grey"],
  ],
  "synology-ds718-plus": [
    ["front", "DS718+", 0.881, 0.83, 0.141, 0, "grey"],
    ["front", "STATUS", 0.932, 0.23, 0.075, 0, "grey"],
    ["front", "LAN", 0.93, 0.356, 0.044, 0, "grey"],
    ["front", "LAN", 0.93, 0.483, 0.044, 0, "grey"],
  ],
  "synology-ds720-plus": [
    ["front", "DS720+", 0.85, 0.944, 0.137, 0, "grey"],
    ["front", "STATUS", 0.826, 0.225, 0.082, 0, "grey"],
    ["front", "DISK", 0.822, 0.281, 0.055, 0, "grey"],
    ["front", "DISK", 0.822, 0.339, 0.055, 0, "grey"],
  ],
  "synology-ds920-plus": [
    ["front", "DS920+", 0.921, 0.943, 0.073, 0, "grey"],
    ["front", "STATUS", 0.953, 0.223, 0.045, 0, "grey"],
    ["front", "DISK", 0.945, 0.283, 0.031, 0, "grey"],
    ["front", "DISK", 0.945, 0.344, 0.031, 0, "grey"],
    ["front", "DISK", 0.945, 0.405, 0.031, 0, "grey"],
    ["front", "DISK", 0.945, 0.462, 0.031, 0, "grey"],
  ],
  "dreamcast-vmu": [
    ["front", "Dreamcast", 0.58, 0.198, 0.346, 0, "grey"],
    ["front", "MODE", 0.61, 0.663, 0.1, 0, "dark"],
    ["front", "SLEEP", 0.465, 0.651, 0.095, 0, "dark"],
  ],
  "usb-card-reader": [
    ["front", "akasa", 0.93, 0.37, 0.11, 0, "grey"],
  ],
  "xbox-memory-unit": [
    ["back", "Memory", 0.41, 0.63, 0.27, 0, "dark"],
    ["back", "1235748", 0.54, 0.76, 0.21, 0, "dark"],
    ["back", "Malaysia", 0.61, 0.83, 0.2, 0, "dark"],
    ["back", "Xbox", 0.5, 0.58, 0.17, 0, "dark"],
    ["back", "Unit", 0.64, 0.63, 0.16, 0, "dark"],
    ["back", "Made", 0.36, 0.83, 0.12, 0, "dark"],
    ["back", "Part", 0.32, 0.68, 0.1, 0, "dark"],
    ["back", "No.", 0.42, 0.68, 0.07, 0, "dark"],
  ],
  "nvidia-jetson-nano": [
    ["front", "NVIDIA", 0.37, 0.57, 0.09, 0, "grey"],
  ],
  "nvidia-jetson-tx2": [
    ["front", "NVIDIA", 0.44, 0.52, 0.09, 0, "dark"],
  ],
  "rpi-pico": [
    ["front", "BOOTSEL", 0.75, 0.2, 0.11, 0, "white"],
    ["front", "2020", 0.52, 0.2, 0.09, 0, "white"],
    ["front", "Pico", 0.4, 0.2, 0.08, 0, "white"],
    ["back", "SWDIO", 0.09, 0.37, 0.08, 0, "white"],
    ["back", "SWCLK", 0.09, 0.63, 0.08, 0, "white"],
    ["back", "GND", 0.09, 0.5, 0.06, 0, "white"],
    ["front", "Pi", 0.33, 0.2, 0.04, 0, "white"],
  ],
  "family-computer-famicom": [
    ["top", "COMPUTER", 0.45, 0.76, 0.22, 0, "white", 0, true],
    ["top", "FAMILY", 0.27, 0.67, 0.16, 0, "white", 0, true],
  ],
  "amiga-cd32": [
    ["top", "Commodore", 0.82, 0.08, 0.22, 0, "white"],
    ["top", "32bit", 0.26, 0.41, 0.19, 0, "white"],
    ["top", "AMIGA", 0.69, 0.66, 0.19, 0, "grey"],
    ["top", "CD32", 0.85, 0.65, 0.14, 0, "white"],
  ],
  "color-tv-game-15": [
    ["top", "TV-GAME15", 0.54, 0.15, 0.2, 0, "white", 0, true],
  ],
  "color-tv-game-6": [
    ["top", "TV-GAME", 0.51, 0.11, 0.15, 0, "grey"],
  ],
  "dualshock-3": [
    ["front", "SONY", 0.5, 0.2, 0.18, 0, "grey"],
    ["front", "SELECT", 0.4, 0.28, 0.08, 0, "grey"],
    ["back", "SONY", 0.43, 0.31, 0.08, 0, "white"],
    ["front", "START", 0.59, 0.28, 0.07, 0, "grey"],
  ],
  "dualshock-4": [
    ["back", "SONY", 0.52, 0.43, 0.07, 0, "grey"],
  ],
  "gopro-hero13-battery": [
    ["front", "GoPro", 0.47, 0.24, 0.34, 0, "white"],
  ],
  "intv-super-pro-system-intellivision-iii": [
    ["top", "INTV", 0.17, 0.38, 0.09, 0, "dark"],
  ],
  "magnavox-odyssey": [
    ["top", "Magnavox", 0.65, 0.7, 0.06, 0, "dark"],
  ],
  "multi-mega-genesis-cdx": [
    ["top", "SEGA", 0.77, 0.52, 0.1, 0, "white"],
  ],
  "nintendo-ds-ntr-001": [
    ["top", "Nintendo", 0.5, 0.07, 0.12, 0, "white"],
  ],
  "nintendo-switch-joy-con-grip": [
    ["back", "Nintendo", 0.58, 0.3, 0.19, 0, "dark"],
  ],
  "nintendo-switch-oled-model": [
    ["front", "SWITCH", 0.5, 0.57, 0.14, 0, "grey"],
    ["front", "NINTENDO", 0.5, 0.53, 0.12, 0, "grey"],
  ],
  "nokia-3310-back-cover": [
    ["back", "NOKIA", 0.5, 0.17, 0.34, 0, "white"],
  ],
  "nokia-3310-front-cover": [
    ["front", "NOKIA", 0.49, 0.21, 0.29, 0, "white"],
  ],
  "rpi-cm3-plus": [
    ["top", "BROADCOM", 0.56, 0.33, 0.13, 0, "dark"],
    ["top", "Compute", 0.42, 0.08, 0.08, 0, "white"],
    ["top", "Module", 0.51, 0.08, 0.07, 0, "white"],
    ["top", "Pi", 0.36, 0.08, 0.02, 0, "white"],
  ],
  "rpi-cm4": [
    ["top", "Compute", 0.38, 0.85, 0.1, 0, "white"],
    ["top", "Module", 0.49, 0.85, 0.09, 0, "white"],
    ["top", "SEC", 0.52, 0.1, 0.05, 0, "grey"],
    ["top", "Pi", 0.3, 0.85, 0.03, 0, "white"],
  ],
  "rpi-cm5": [
    ["top", "Compute", 0.54, 0.78, 0.19, 0, "white"],
    ["top", "Module", 0.7, 0.69, 0.15, 0, "white"],
    ["top", "Pi", 0.67, 0.64, 0.04, 0, "white"],
  ],
  "sg-1000-ii": [
    ["top", "SEGA", 0.84, 0.24, 0.1, 0, "dark"],
  ],
  "tam-bass-unit": [
    ["front", "BOSE", 0.24, 0.81, 0.15, 0, "grey"],
  ],
  "tamagotchi-lr44": [
    ["top", "A76", 0.39, 0.19, 0.3, 0, "white"],
  ],
  "thea500-mini-gamepad": [
    ["front", "A500", 0.42, 0.62, 0.14, 0, "grey"],
  ],
  "vectrex-controller": [
    ["top", "Vectrex", 0.7, 0.5, 0.15, 0, "grey"],
  ],
  "wii-u-coin-cell": [
    ["top", "BATTERY", 0.7, 0.51, 0.43, 0, "white"],
    ["top", "LITHIUM", 0.27, 0.44, 0.38, 0, "white"],
    ["top", "3V", 0.45, 0.71, 0.13, 0, "white"],
    ["top", "HL", 0.4, 0.8, 0.09, 0, "white"],
  ],
  "wii-u-gamepad": [
    ["back", "Nintendo", 0.66, 0.33, 0.13, 0, "grey"],
    ["front", "Wii", 0.26, 0.91, 0.06, 0, "grey"],
  ],
  "wii-u-gamepad-stand": [
    ["back", "Nintendo", 0.66, 0.58, 0.2, 0, "dark"],
  ],
  "wii-u-pro-battery": [
    ["back", "Nintendo", 0.2, 0.16, 0.27, 0, "dark"],
    ["back", "CTR-003", 0.43, 0.16, 0.17, 0, "white"],
  ],
  "wii-u-pro-controller": [
    ["front", "Wii", 0.48, 0.15, 0.07, 0, "grey"],
  ],
  "xbox-360-e": [
    ["front", "XBOX", 0.06, 0.5, 0.07, 0, "grey"],
    ["front", "360", 0.12, 0.51, 0.04, 0, "grey"],
  ],
  "xbox-series-s": [
    ["back", "HDMI", 0.57, 0.6, 0.04, 0, "dark"],
  ],
};
