import { circle, type Gadget, type Point, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { board, can, detail, part, pitch, printBox, tracks } from "./sbc-parts.ts";
import { aerial, at, coils, female, jack, key, leads, leds, lid, markings, mount, packages, pins, port, ribbon, small } from "./orange-pi-parts.ts";

export function orangeRv(): Gadget {
  const { pieces, top } = board("pcb-orange-azure", 89, 56, 1.6, plate(0, 0, 89, 56, 1.85, 3), [
    mount(23.5, 3.5), mount(81.5, 3.5), mount(23.5, 52.5), mount(81.5, 52.5),
  ], undefined, 0.3);
  pieces.push(
    ...port(top, -2.5, 45.5, -90, "net"), ...port(top, -2, 26, -90, "blue"), ...port(top, -2, 8, -90, "stack"),
    ...jack(top, 31.8, 58, 0), ...port(top, 53.5, 58, 0, "hdmi"), ...port(top, 74.5, 56.5, 0, "c"),
    ...ribbon(top, 40.2, 44.3, 90, 22.5, 30), ...ribbon(top, 85.5, 32, -90, 22.5, 30),
    ...pins(top, 28.2, 1.35, 20, 2, 0, true), ...pins(top, 62.8, 54.1, 3, 1),
    ...key(top, "power", 90.2, 48.2, 90), ...key(top, "reset", 47.2, 39.6), ...key(top, "boot", 19.5, 8.6),
    ...leds(top, 86.6, 54.2, 2, 0, -1.6), ...aerial(top, 86.6, 8),
    ...lid(top, 46, 20.5, 17.5), ...can(top, [73.9, 13.5, 11.5, 11.5], 1.6, "alu"),
    ...packages(top, [[22.9, 20.4, 10.4, 15.2], [22.1, 42.5, 5.2, 5.2], [30, 31.4, 4.1, 5.1],
      [52, 36, 5.5, 5.2], [67, 31.5, 6.5, 6.5], [75, 40.5, 3.2, 3.2]]),
    ...coils(top, [[60.5, 31.7, 3.5, 3.6], [60.5, 27.7, 3.5, 3.6], [78.6, 38.7, 4.5, 4.5]]),
    ...can(top, [64.9, 19.5, 2.8, 3.3], 1.2), ...can(top, [63.2, 13.6, 2.9, 3.3], 1.2),
    leads(top, 30, 31.4, 4, 1.27, 2.8, 90), leads(top, 52, 36, 4, 1.27, 3.2),
    printBox(top, [73.9, 13.5, 12.4, 12.4]),
    ...markings(top, [["LAN", 20, 51, 90], ["USB3", 16.4, 24.7, 90], ["USB2", 16.4, 9, 90], ["CAM", 43.9, 45, 90],
      ["HDMI", 53, 44.4], ["TX", 62.8, 51.5], ["RX", 65.34, 51.5], ["GND", 68, 51.5], ["TYPE C", 74.4, 46.8],
      ["PWR ON", 84, 48, 90], ["RESET", 44.7, 38.2, 90], ["UART BOOT", 22.5, 8.9, 90], ["LCD", 87.5, 33.6, 90],
      ["ANT", 83.7, 8.2, 90], ["GPIO", 46.8, 6.6], ["1", 77.9, 6.4], ["39", 26.3, 4.3], ["40", 26.3, 1.6]]),
    ...small(top, [[20.8, 47.5, 4], [18, 34.1, 5], [29.2, 37.5, 4], [34.9, 38.2, 4, 0, 1.45],
      [29.4, 17, 5, 0, 1.45], [42.7, 31.2, 10], [54.4, 41.8, 7], [59.3, 39.4, 10], [62.9, 36.6, 7],
      [62.4, 24.5, 5], [70.1, 24.5, 6], [73.6, 30, 5, 0, 1.55], [75, 43.3, 6], [81.7, 15, 4, 0, 1.5]],
      [[25.1, 46.9, 2.4, 2.4], [64.1, 35.2, 2.1, 2.4], [75.1, 34.5, 2.2, 2.4]]),
    tracks(top, pitch(0, 6, 0.35).map((v): Point[] => [[32 + v, 5], [32 + v, 7], [37 + v, 12], [39 + v, 12]])),
  );
  return { pieces };
}

export function orangeUltra(): Gadget {
  const { pieces, top } = board("pcb-slate", 89, 57, 1.6, plate(0, 0, 89, 57, 2, 3), [
    mount(6, 3.5), mount(67, 3.5), mount(6, 53.5), mount(67, 53.5),
  ], undefined, 0.3);
  pieces.push(
    ...port(top, 91, 10, 90, "net"), ...port(top, 91, 28, 90, "blue"), ...port(top, 91, 46, 90, "stack"),
    ...port(top, 17.4, -2.2, 180, "hdmi"), ...jack(top, 31.4, -2.2, 180), ...port(top, 45.8, -2.2, 180, "hdmi"),
    ...port(top, 59, -2.2, 180, "c"), ...ribbon(top, 2.6, 30.8, 90, 22, 30),
    ...pins(top, 59.36, 55.64, 20, 2, 180, true), ...pins(top, 1.6, 52.8, 1, 2),
    ...key(top, "power", -1.5, 10.3, -90), ...key(top, "boot", 6, 42.1),
    solid("plastic-black", layer(circle(2.7, 12), 0, 3.2, [circle(1.25, 8)], [0, 0.25]), at(top, 2.3, 3.2), {
      line: layer(circle(2.7, 8), 0, 3.2),
    }),
    sheet("hole", circle(1.25, 8), at(top, 2.3, 3.2, 2.2), detail),
    ...lid(top, 38.4, 31, 22), ...packages(top, [[16.5, 32, 13, 12], [64.6, 11.8, 6, 6]]),
    ...can(top, [68.5, 43, 11.2, 11.5], 1.7, "alu"), ...aerial(top, 72.8, 54), ...leds(top, 6, 16, 2, 0, 1.5),
    ...coils(top, [[62.7, 27, 3, 3], [58, 44.5, 2.6, 2.6]]),
    ...markings(top, [["HDMI RX", 17.4, 10.6], ["HDMI TX", 45.8, 10.6], ["DC IN", 55.2, 6.5, 90], ["PWR ON", 5.9, 9.7, 90],
      ["BOOT", 9.3, 42.2, 90], ["LCD", 6, 29, 90], ["FAN", 5.8, 48, 90], ["RTC", 67.4, 33.1], ["PCIE", 56.3, 40.5, 90],
      ["CAM0", 66, 25.8, 90], ["CAM2", 53.8, 18.2], ["LAN", 78.8, 2.1], ["1", 10.4, 49.5], ["40", 61, 55.1]]),
    ...small(top, [[6.1, 21.8, 6, 0, 1.4], [8.4, 36.4, 4, 0, 1.4], [16, 17.6, 8], [19, 21.5, 5],
      [48.7, 15, 6], [51.8, 31, 8, 0, 1.45], [54.2, 23.1, 6], [57, 32.3, 7], [61.5, 19.7, 5],
      [63.7, 49.8, 6], [72.9, 34.8, 4, 0, 1.5], [73, 21.6, 4, 0, 1.4]]),
    tracks(top, pitch(0, 6, 0.38).map((v): Point[] => [[22 + v, 49], [22 + v, 46], [28 + v, 40], [30 + v, 40]])),
  );
  for (const [x, y, turn] of [[59, 41, 90], [69, 25, 90], [53.5, 15.5, 0]]) {
    pieces.push(...ribbon(top, x, y, turn, 9.8, 15));
  }
  for (const [x, y] of [[2.6, 47.8], [67.8, 36.2]]) {
    pieces.push(...female(top, x, y, 1, 2, 3.6, "plastic-white"));
  }
  pieces.push(part(top, "plastic-grey", [59, 5.6, 4.6, 7.6], 2.6, 3.6, 0.4, detail));
  return { pieces };
}
