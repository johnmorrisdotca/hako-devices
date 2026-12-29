import { type Gadget, type Point } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { board, can, detail, part, pitch, silk, tracks } from "./sbc-parts.ts";
import { capacitor, coils, female, jack, key, leds, markings, mount, packages, pins, port, small, solder } from "./orange-pi-parts.ts";

function bone(black: boolean): Gadget {
  const { pieces, top, back } = board(black ? "pcb-black" : "pcb-ivory", 86.4, 53.3, 1.6,
    plate(0, 0, 86.4, 53.3, [9.5, 5.8, 5.8, 9.5], 5), [
      mount(6.4, 3.2), mount(6.4, 50.1), mount(80, 3.2), mount(80, 50.1),
    ], plate(0, 0, 86.4, 53.3, [9.5, 5.8, 5.8, 9.5], 2), 0.3);
  const lan = black ? 25.5 : 24;
  const power = black ? 43.7 : 44.3;
  const usb = black ? 39.3 : 37.4;
  pieces.push(
    ...female(top, 37.8, 2.74, 23, 2, 8.5), ...female(top, 37.8, 50.56, 23, 2, 8.5),
    ...port(top, 88.4, lan, 90, "net"), ...jack(top, 88.3, power, 90, true),
    ...port(top, -2.2, usb, -90, "usb"), ...port(back, 87.9, 20.6, 90, "card"),
    ...leds(top, 80, 8.1, 4, 0, 1.6),
    ...markings(top, [["P8", 7.2, 6.2], ["P9", 7.2, 47.1], ["1", 9, 6.2], ["1", 9, 47.1], ["46", 66.8, 6.2],
      ["46", 66.8, 47.1], ["USB", 13.6, usb, 90], ["ETHERNET", 65.3, lan, 90], ["5V", 74, power, 90],
      ["USR", 82.2, 10.4, 90]]),
    silk(back, "MICRO SD", 74.2, 20.6, 0.85, 90),
    ...small(top, [[9, 9.6, 5], [12, 15.8, 5], [15, 45.8, 6], [25, 30.4, 7], [28.5, 8.4, 9],
      [45, 34.2, 6], [46, 10, 7], [55.3, 41.8, 6], [58.3, 32.4, 5], [69, 9.2, 6], [76, 35.8, 5]]),
    tracks(top, pitch(0, 5, 0.44).map((v): Point[] => [[35 + v, 5.6], [35 + v, 10], [40 + v, 15], [40 + v, 17.4]])),
  );
  if (black) {
    pieces.push(
      ...port(back, 87.8, 31.5, 90, "micro-hdmi"), ...port(back, -1.8, 10, -90, "mini"),
      ...pins(top, 24.7, 44.8, 6, 1), ...key(top, "boot", 6.4, 10.9),
      ...key(top, "reset", 72.1, 3.3), ...key(top, "power", 75.1, 11.1),
      ...capacitor(top, 17.2, 42.8, 3.2, 5.5),
      ...packages(top, [[40, 26.2, 15.5, 15.5], [24.8, 26.3, 10.2, 13.7], [55.6, 18.3, 12.4, 13.9],
        [22.4, 12.5, 7.7, 8.4], [59.6, 37.7, 6.3, 6.3], [57.6, 28, 5, 5], [36.8, 39.2, 5.1, 5.1]]),
      ...can(top, [63.3, 29.2, 4.3, 3.5], 1.2), ...coils(top, [[29.4, 38.7, 3.2, 3.2], [20.2, 37.4, 3.2, 3.2]]),
      ...markings(top, [["S2", 5.1, 14.2], ["RESET", 72, 6.1], ["PWR", 72, 12.5, 90], ["J1", 22, 44.7],
        ["HDMI", 4.7, 27.3, 90], ["USB", 83, 6.5]]),
      part(top, "plastic-tan", [12.8, 43.5, 1.5, 3.2], 4.6, 0, 0.65, detail),
    );
  } else {
    pieces.push(
      ...port(back, -1.8, 12.5, -90, "mini"),
      ...packages(top, [[42.2, 19.2, 15.4, 15.4], [46.8, 40.3, 10.1, 10.1], [17.3, 19.8, 10.4, 15],
        [60.3, 37.7, 6.2, 6.2], [58.6, 21.8, 5, 5], [64.3, 12.6, 4.6, 4.6], [34.3, 36.5, 4, 6.6]]),
      ...coils(top, [[57.8, 44.2, 4.5, 4.5], [63.7, 44.2, 4.5, 4.5], [52.1, 37.2, 4.5, 4.5]]),
      ...can(top, [59, 27.5, 4.2, 3.8], 1.2), ...can(top, [17.5, 36.3, 8, 4], 2.1, "gold"),
      ...markings(top, [["USB", 82.5, 12.4, 90]]),
    );
  }
  for (const y of [1.47, 4.01, 49.29, 51.83]) pieces.push(solder(back, 20.66, y, 23, 2.54, 0, 0.52));
  return { pieces };
}

export const beagleBone = () => bone(false);
export const beagleBlack = () => bone(true);
