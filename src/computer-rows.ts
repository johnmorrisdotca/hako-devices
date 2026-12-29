// The catalogue's rows for consoles, computers, calculators and boards described as solids (build/gadgets/), written as in gadget-rows.ts.
import type { GADGET_ROWS } from "./gadget-rows.ts";

export const COMPUTER_ROWS: typeof GADGET_ROWS = [
  ["playstation-tv-vita-tv", "PlayStation TV (Vita TV)", "classics", [105, 65, 13.6], {"hdmi": 1, "usb-a": 1, "ethernet": 1, "power": 1}],
  ["playstation-vita-pch-2000", "PlayStation Vita (PCH-2000)", "classics", [183.6, 15, 85.1], {"usb-micro": 1, "audio": 1}],
  ["ps-one-scph-100", "PS one (SCPH-100)", "classics", [193, 144, 38], {}],
  ["playstation-2-slim", "PlayStation 2 Slim", "classics", [230, 152, 28], {"usb-a": 2, "ethernet": 1, "power": 1}],
  ["playstation-3-slim", "PlayStation 3 Slim", "classics", [290, 290, 65], {"usb-a": 2, "hdmi": 1, "ethernet": 1, "power": 1}],
  ["playstation-3-super-slim", "PlayStation 3 Super Slim", "classics", [290, 230, 60], {"usb-a": 2, "hdmi": 1, "ethernet": 1, "power": 1}],
];
