import { type Gadget, place, roundRect, solid } from "../solid.ts";
import { chips, key, leds, marks, pcb } from "./banana-parts.ts";
import { network, pads, pins, power, socket, sockets, standoff } from "./board-sockets.ts";
import { layer, plate } from "./flat-shell.ts";
import { leads, lid, small } from "./orange-pi-parts.ts";
import { at, ribbon, slot } from "./sbc-connectors.ts";
import { batch, board, detail, part, pitch } from "./sbc-parts.ts";

export function beagleAhead(): Gadget {
  const corners = [6, 6, 14, 14] as const;
  const { pieces, top } = board("pcb-kit-graphite", 96.5, 60.7, 1.6, plate(0, 0, 96.5, 60.7, corners, 6),
    [[5.5, 9, 1.45, 2.6], [5.5, 51.7, 1.45, 2.6], [71, 6, 1.45, 2.6], [71, 54.7, 1.45, 2.6]],
    plate(0, 0, 96.5, 60.7, corners, 2), 0.16);
  pieces.push(
    ...sockets(top, 39, 2.9, 23, 2, 8.5), ...sockets(top, 39, 57.8, 23, 2, 8.5),
    ...network(top, 99, 31, 90, 1, 18.3), ...socket(top, "usb-a", 99, 46, 90),
    ...socket(top, "micro-usb", 97, 15, 90), ...ribbon(top, 5, 39, 16, -90),
    ...chips(top, [[21, 19, 12, 12], [68, 33, 8, 8], [78, 16, 5, 5]]),
    ...pads(top, 38, 9, 5, 1), ...pads(top, 89, 7, 4, 1, 90), ...leds(top, 7, 15, 3, true),
    ...small(top, [[9, 25, 6, 0, 1.3], [14, 28, 8], [25, 12, 8], [31, 49, 9],
      [61, 14, 10], [69, 39, 6], [80, 54, 8]], [], true),
  );
  return { pieces };
}

function heatsink(back: ReturnType<typeof place>) {
  const frame = at(back, 50.8, 27);
  const fin = layer(roundRect(0.86, 53, 0), 6, 18.2);
  return [
    part(frame, "fan-black", [0, 0, 82.8, 54], 3, 3, 0.8),
    ...[-40, 40].map(x => part(frame, "fan-black", [x, 0, 2.8, 53.8], 12.2, 6, 0.42)),
    batch("fan-black", pitch(-36, 25, 3).map(x => solid("fan-black", fin, place(x, 0))), frame),
    ...[-30, -15, 0, 15, 30].map(x => solid("fan-black", layer(roundRect(0.86, 53, 0), 6, 18.2),
      at(frame, x, 0), { only: "drawing" })),
  ];
}

export function beagleBoneAi64(): Gadget {
  const { pieces, top, back } = pcb("pcb-cream", 101.6, 78.7, 1.3,
    [[3.2, 3.2], [98.4, 3.2], [3.2, 75.5], [98.4, 75.5], [3.2, 35.2]], []);
  pieces.push(
    ...socket(top, "usb-c", 17, -2.2), ...power(top, 28, -2.2), ...socket(top, "mini-dp", 44, -2.2),
    ...socket(top, "usb-a", 64, -2.2, 0, "usb-blue", false, true), ...network(top, 84, -2.2),
    ...sockets(top, 56, 22, 23, 2, 8.5), ...sockets(top, 56, 75.7, 23, 2, 8.5),
    ...pins(top, 96.7, 12, 6, 1, 90, 5.2), ...slot(top, "power", 5.5, 14, -90, true),
    ...ribbon(top, 14, 78.7, 20, 180), ...leds(top, 90, 68, 4),
    ...key(top, "power", 98, 40), ...key(top, "reset", 98, 49), ...key(top, "boot", 98, 58),
    ...marks(top, [["POWER", 92, 40], ["RESET", 92, 49], ["BOOT", 92, 58], ["FAN", 6, 19],
      ["USB", 17, 8], ["DC", 28, 12], ["DP", 44, 9], ["USB", 64, 16], ["LAN", 85, 20]]),
    ...chips(top, [[26, 40, 5, 5], [13, 60, 5, 5], [36, 64, 5, 5], [57, 55, 5, 5], [73, 40, 6, 6]]),
    ...small(top, [[7, 30, 8], [8, 53, 9], [17, 66, 8], [19, 28, 9], [33, 46, 11],
      [42, 61, 9], [44, 34, 8], [60, 50, 9], [68, 58, 10], [84, 30, 8], [86, 62, 5]], [], true),
    ...socket(back, "microsd", 0, 60, -90), ...ribbon(back, 27, 79.5, 15.5, 180),
    ...ribbon(back, 52, 79.5, 15.5, 180), ...ribbon(back, 84, 79.5, 15.5, 180),
    ...marks(back, [["CSI0", 36.5, 75, 90], ["CSI1", 61.5, 75, 90], ["DSI", 93, 75, 90],
      ["SD", 9, 68], ["FAN", 4, 23], ["JTAG", 3.5, 37]]),
    ...slot(back, "power", 5, 17, -90, true), ...pads(back, 3.6, 44, 5, 2, 90),
    ...standoff(back, 6, 72, 3), ...standoff(back, 6, 30, 3), ...standoff(back, 72, 74, 3),
    ...standoff(back, 77, 26, 3), ...standoff(back, 90, 42, 3),
    ...lid(back, 41.5, 52, 24), ...chips(back, [[71, 63, 13, 11], [70, 47, 10, 14], [89, 57, 8, 8],
      [87, 29, 8, 8], [42, 26, 9, 9], [17, 35, 7, 7], [55, 29, 3.5, 3.5], [92, 69, 5, 4]]),
    leads(back, 89, 57, 18, 0.4, 4.2), leads(back, 89, 57, 18, 0.4, 4.2, 90),
    leads(back, 87, 29, 18, 0.4, 4.2), leads(back, 42, 26, 18, 0.46, 4.6),
    ...small(back, [[15, 57, 9, 0, 1.26], [18, 43, 9], [22, 51, 6, 0, 1.3], [31, 68, 9],
      [44, 67, 9], [56, 66, 6], [58, 49, 8, 0, 1.3], [64, 33, 9], [80, 54, 7, 0, 1.4],
      [82, 65, 9], [81, 37, 9], [93, 45, 5], [95, 56, 6, 0, 1.4], [90, 13, 5]], [], true),
    part(back, "smd", [49.5, 14.5, 3.5, 6.5], 1.6, 0, 0.42, detail),
    ...pads(back, 17, 8, 5, 2), ...pads(back, 36, 10, 5, 4), ...pads(back, 72, 6, 4, 1),
    ...heatsink(back),
  );
  return { pieces };
}
