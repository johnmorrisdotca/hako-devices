// The bare boards and the laptops of the line.
import { type BoardBody, type Faces, type LaptopBody, type NucBody, type Socket } from "./types.ts";

const LAPTOP_15: Pick<LaptopBody, "form" | "shell" | "screen" | "u"> = { form: "laptop", shell: "shell-graphite", screen: [345, 194], u: 18 };

const board4 = (W: number, D: number, H: number, sockets: Faces<Socket>, blower = 12): BoardBody => ({ form: "board", size: [W, D, H], blower, sockets });

export const NUC_BOARDS_AND_LAPTOPS: Readonly<Record<string, NucBody>> = {
  // bare boards
  "nuc-board": board4(101.6, 101.6, 28.8, {
    back: [
      ["dc", -40, 9],
      ["hdmi", -22, 7],
      ["rj45", -2, 9],
      ["usb-blue", 19, 13],
      ["usb-a", 19, 6],
      ["usb-c", 38, 7],
    ],
    front: [
      ["usb-blue", -26, 7],
      ["usb-blue", -8, 7],
      ["audio", 12, 7],
    ],
  }),
  "nuc-board-sbc": board4(146, 101.7, 17.39, {
    back: [
      ["dc", -62, 9],
      ["usb-a", -44, 8],
      ["usb-a", -26, 8],
      ["usb-blue", -8, 8],
      ["rj45", 12, 9],
      ["rj45", 28, 9],
      ["hdmi", 48, 7],
      ["hdmi", 64, 7],
    ],
  }, 0),
  "nuc-board-element": board4(110, 80, 16.21, {
    front: [
      ["dc", -40, 9],
      ["usb-blue", -22, 11],
      ["usb-blue", -22, 5],
      ["usb-blue", -4, 11],
      ["usb-blue", -4, 5],
      ["rj45", 16, 9],
      ["hdmi", 37, 7],
    ],
  }, 0),
  // laptops
  "nuc-queens-county": { ...LAPTOP_15, size: [356.4, 233.6, 20.5] },
  "nuc-king-county": { ...LAPTOP_15, size: [357, 235, 21.65] },
  "nuc-bishop-county": { ...LAPTOP_15, shell: "shell-silver", size: [355, 230, 14.9] },
  "nuc-p14e": { ...LAPTOP_15, shell: "shell-silver", screen: [298, 168], u: 15, size: [304, 230, 16.5] },
};
