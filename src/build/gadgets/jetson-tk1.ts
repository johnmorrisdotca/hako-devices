import { port } from "../ports.ts";
import { atDepth, circle, type Gadget, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";
import { chips, marks, pcb } from "./banana-parts.ts";
import { serial, switchKey } from "./beagle-parts.ts";
import { blocks, cardBay, network, pins, power, quiet, socket, sockets, sparse, standoff } from "./board-sockets.ts";
import { layer, plate } from "./flat-shell.ts";
import { small, stitch } from "./orange-pi-parts.ts";
import { at, type Face, mouth, slot } from "./sbc-connectors.ts";
import { batch, detail, part, pitch, printBox } from "./sbc-parts.ts";

function cooler(face: Face): Piece[] {
  const edge = circle(27, 24);
  const cut = circle(21.6, 24);
  const blade: Point[] = [[9.8, 0], [14, 1.5], [20.9, 0.8], [19.8, 7], [15, 7.6], [9.8, 4.3]];
  const blades = pitch(0, 8, 45).map(angle => solid("fan-black", skin([
    atDepth(blade, 11), atDepth(blade.map(([u, v]): Point => [u, v - 1.6]), 16.4),
  ], 38), place(0, 0, 0, 0, 0, angle)));
  const fin = layer(plate(21.7, -0.5, 26.4, 0.5, 0, 1), 4, 17.4);
  const pieces: Piece[] = [
    part(face, "chip", [0, 0, 26, 26], 1.8, 0, 0.5, detail),
    solid("case-black", layer(edge, 1.8, 4, [], [0.35, 0.25]), face, {
      line: layer(circle(27, 12), 1.8, 4),
    }),
    batch("case-black", pitch(0, 22, 360 / 22).map(a => solid("case-black", fin, place(0, 0, 0, 0, 0, a))), face),
    solid("fan-black", layer(edge, 17.4, 20, [cut], [0.3, 0.45]), face, {
      line: layer(circle(27, 16), 17.4, 20, [circle(21.6, 16)]),
    }),
    batch("fan-black", blades, face),
    solid("fan-black", layer(circle(11.2, 12), 4, 19.8, [], [0, 0.54]), face, {
      line: layer(circle(11.2, 12), 4, 19.8),
    }),
    solid("matte-black", layer(circle(10.3, 14), 19.8, 20.12, [], [0, 0.12]), face, detail),
  ];
  for (const s of [-1, 1]) {
    const mount = at(face, 18 * s, -21 * s);
    pieces.push(
      solid("fan-black", layer(circle(4.4, 8), 1.8, 19.5, [], [0.3, 0.4]), mount, {
        line: layer(circle(4.4, 6), 1.8, 19.5),
      }),
      solid("plastic-black", layer(circle(2.6, 8), 19.5, 23, [], [0, 0.34]), mount, {
        line: layer(circle(2.6, 6), 19.5, 23),
      }),
      sheet("hole", roundRect(3.4, 0.75, 0.2, 1), mount, { lift: 23.01, ...detail }),
    );
  }
  return pieces;
}

function fanLead(face: Face): Piece[] {
  const colours = ["lid-red", "usb-amber", "plastic-black"] as const;
  return [
    ...slot(face, "power", 40, 17, 0, true),
    ...colours.map((colour, i) => stitch(face, [
      [38 + i * 1.5, 17, 6], [38 + i * 1.5, 22, 13], [35 + i, 30, 15],
      [32 + i, 42, 14], [33 + i, 55, 12], [41, 61 + i, 10],
    ], 0.52, colour)),
  ];
}

function audioStack(face: Face): Piece[] {
  const frame = mouth(face, 130, 106, 20, 90);
  const pieces: Piece[] = [part(frame, "pcb-shield", [0, 0, 12, 20], 17, -19.5, 0.65),
    part(frame, "plastic-black", [0, 0, 11.6, 19.4], 2.5, -2.5, 0.5)];
  for (const v of [-5, 5]) {
    const jack = at(frame, 0, v);
    pieces.push(solid(v < 0 ? "jack-green" : "jack-pink", layer(circle(4.1, 16), -2.5, 0, [], [0, 0.4]), jack, {
      line: layer(circle(4.1, 8), -2.5, 0),
    }), ...port("audio", jack));
  }
  return pieces;
}

function powerHeader(face: Face): Piece[] {
  const frame = at(face, 52, 120);
  const gaps = pitch(-7.62, 4, 5.08).map(x => circle(1.75, 10, x));
  return [
    part(frame, "pcb-ivory", [0, 0, 23, 9], 2.6, 0, 0.7, detail),
    solid("plastic-white", layer(roundRect(21.5, 6.6, 0.82, 2), 2.6, 12, gaps, [0, 0.4]), frame, {
      line: layer(roundRect(21.5, 6.6, 0), 2.6, 12),
    }),
    ...pitch(-7.62, 4, 5.08).flatMap(x => [
      sheet("hole", circle(1.75, 10), at(frame, x, 0), { lift: 2.65, ...detail }),
      solid("steel", layer(circle(1.18, 6), 2.6, 11, [circle(0.72, 4)]), at(frame, x, 0), detail),
    ]),
  ];
}

function boxedHeader(face: Face): Piece[] {
  const frame = at(face, 23, 5.5);
  const well = roundRect(26.1, 5.8, 0.32, 1);
  return [
    solid("plastic-black", layer(roundRect(28.6, 8.6, 0.56, 2), 0, 9.5, [well], [0, 0.32]), frame, {
      line: layer(roundRect(28.6, 8.6, 0), 0, 9.5, [roundRect(26.1, 5.8, 0)]),
    }),
    ...pins(frame, 0, 0, 10, 2, 0, 8.4),
  ];
}

export function jetsonTk1(): Gadget {
  const { pieces, top } = pcb("pcb-green-gloss", 127, 127, 1.8,
    [[5.5, 5.5], [121.5, 5.5], [5.5, 121.5], [121.5, 121.5]], []);
  pieces.push(
    ...serial(top, 131, 21), ...socket(top, "hdmi", 130, 48, 90),
    ...socket(top, "usb-a", 130, 64, 90, "usb-blue", true), ...network(top, 130, 83, 90), ...audioStack(top),
    ...power(top, -2, 81, -90), ...socket(top, "sd", -1, 28, -90),
    ...quiet(boxedHeader(top)), ...sockets(top, 70, 5.5, 25, 4, 8.5), ...pins(top, 110, 9, 4),
    ...switchKey(top, 12, 121, "power", false), ...switchKey(top, 22, 121, "reset", false),
    ...switchKey(top, 32, 121, "recovery", false), ...quiet(powerHeader(top)),
    ...quiet(cardBay(top, 93, 101, -90, 32, true)), ...slot(top, "sata", 91, 81, 0, true),
    ...quiet(standoff(top, 67, 120)), ...quiet(fanLead(top)), ...cooler(at(top, 65, 63)),
    ...quiet(chips(top, [[15, 58, 8, 8], [26, 70, 8, 8], [35, 57, 10, 13], [48, 31, 10, 13],
      [83, 29, 10, 13], [93, 54, 10, 13], [101, 81, 5, 5], [48, 103, 5, 5]])),
    ...blocks(top, [[13, 69], [19, 72], [22, 78], [33, 88], [57, 17], [91, 18]]),
    printBox(top, [35, 57, 11, 14]), printBox(top, [48, 31, 11, 14]), printBox(top, [83, 29, 11, 14]),
    ...small(top, sparse([[6, 48, 8], [13, 64, 8], [20, 86, 10], [25, 98, 10], [37, 109, 10],
      [48, 95, 8], [52, 20, 9], [61, 31, 10], [72, 16, 10], [85, 38, 10], [95, 66, 9],
      [100, 100, 6, 0, 1.3], [104, 47, 9, 0, 1.3], [105, 27, 8, 0, 1.3]]), [], true),
    ...marks(top, [["POWER", 12, 115], ["RESET", 22, 115], ["RECOVERY", 33, 115], ["DC", 12, 81],
      ["SD", 22, 28], ["FAN", 40, 12], ["SATA", 91, 76], ["USB", 112, 64, 90], ["HDMI", 113, 48, 90],
      ["LAN", 105, 85, 90], ["MIC", 107, 110], ["OUT", 107, 103]]),
  );
  return { pieces };
}
