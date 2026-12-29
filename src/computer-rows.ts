// The catalogue's rows for consoles, computers, calculators and boards described as solids (build/gadgets/), written as in gadget-rows.ts.
import type { GADGET_ROWS } from "./gadget-rows.ts";

export const COMPUTER_ROWS: typeof GADGET_ROWS = [
  ["playstation-tv-vita-tv", "PlayStation TV (Vita TV)", "classics", [105, 65, 13.6], {"hdmi": 1, "usb-a": 1, "ethernet": 1, "power": 1}],
  ["playstation-vita-pch-2000", "PlayStation Vita (PCH-2000)", "classics", [183.6, 15, 85.1], {"usb-micro": 1, "audio": 1}],
  ["ps-one-scph-100", "PS one (SCPH-100)", "classics", [193, 144, 38], {}],
  ["playstation-2-slim", "PlayStation 2 Slim", "classics", [230, 152, 28], {"usb-a": 2, "ethernet": 1, "power": 1}],
  ["playstation-3-slim", "PlayStation 3 Slim", "classics", [290, 290, 65], {"usb-a": 2, "hdmi": 1, "ethernet": 1, "power": 1}],
  ["playstation-3-super-slim", "PlayStation 3 Super Slim", "classics", [290, 230, 60], {"usb-a": 2, "hdmi": 1, "ethernet": 1, "power": 1}],
  ["atari-2600-darth-vader", "Atari 2600 (Darth Vader)", "classics", [346, 232, 89], {}],
  ["atari-2600-light-sixer", "Atari 2600 (light sixer)", "classics", [346, 232, 89], {}],
  ["atari-2600-cx2600-heavy-sixer", "Atari 2600 (CX2600 heavy sixer)", "classics", [346, 232, 89], {}],
  ["atari-2600-jr", "Atari 2600 Jr.", "classics", [280, 170, 50], {}],
  ["atari-400", "Atari 400", "classics", [343, 286, 114], {}],
  ["atari-800xl", "Atari 800XL", "classics", [375, 220, 60], {}],
  ["atari-520st", "Atari 520ST", "classics", [470, 240, 60], {}],
  ["atari-lynx-ii", "Atari Lynx II", "classics", [235, 51, 108], {"audio": 1}],
  ["ti-81", "TI-81", "classics", [80, 21, 172], {}],
  ["ti-83-plus", "TI-83 Plus", "classics", [81, 20, 182], {}],
  ["ti-83-plus-silver-edition", "TI-83 Plus Silver Edition", "classics", [81, 20, 182], {}],
  ["ti-89", "TI-89", "classics", [81, 20, 182], {}],
  ["rpi-pico-2", "Raspberry Pi Pico 2", "classics", [51, 21, 3.9], {"usb-micro": 1}],
  ["rpi-cm3", "Compute Module 3", "classics", [67.6, 31, 4], {}],
  ["rpi-cm3-plus", "Compute Module 3+", "classics", [67.6, 31, 4], {}],
  ["rpi-cm4", "Compute Module 4", "classics", [55, 40, 4.7], {}],
];
