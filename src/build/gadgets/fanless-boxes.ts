// Two cases whose sides are their own heatsink: the fanless NUC of Simply NUC and the Jetson AGX Xavier developer kit.
import { circle, facing, type Gadget, type Piece, type Point, roundRect, sheet, solid } from "../solid.ts";
import { control, panel } from "./case-ports.ts";
import { layer, plate } from "./flat-shell.ts";
import { at, ethernet, type Face, slot } from "./sbc-connectors.ts";
import { detail, part, pitch, silk } from "./sbc-parts.ts";

/** A D-shaped serial port with its nine pins and its two nuts. */
function serial(face: Face, x: number, y: number): Piece[] {
  const shell: Point[] = [[-4.2, -8.6], [4.2, -6.8], [4.2, 6.8], [-4.2, 8.6]];
  const inner: Point[] = [[-2.8, -6.8], [2.8, -5.6], [2.8, 5.6], [-2.8, 6.8]];
  const frame = at(face, x, y);
  return [
    solid("steel", layer(shell, 0, 4.6, [inner], [0, 0.4]), frame),
    solid("usb-blue", layer(inner, 0, 1.6), frame, detail),
    ...[-1.2, 1.2].flatMap((u, row) => pitch((row - 4) * 1.2, 5 - row, 2.4).map(v =>
      sheet("gold", circle(0.55, 8), at(frame, u, v), { lift: 1.65, ...detail }))),
    ...[-11.6, 11.6].map(v => solid("steel", layer(circle(2.3, 6), 0, 3, [circle(1, 8)], [0, 0.3]), at(frame, 0, v), detail)),
  ];
}

function antenna(face: Face, x: number, y: number): Piece[] {
  const frame = at(face, x, y);
  return [
    solid("gold", layer(circle(4.6, 6), 0, 2.4, [], [0, 0.4]), frame),
    solid("gold", layer(circle(3.1, 20), 2.4, 9, [circle(1.8, 16)], [0, 0.3]), frame),
    sheet("plastic-white", circle(1.8, 16), frame, { lift: 7.5, ...detail }),
    solid("gold", layer(circle(0.6, 8), 2.4, 8.6), frame, detail),
  ];
}

export function simplyNucFanless(): Gadget {
  const front = facing.front(0, 0, 51);
  const back = facing.back(0, 0, -51);
  const wall = plate(-80, -34, 80, 14, 2, 2);
  const blades = pitch(-87.75, 28, 6.5).map((x, i) => {
    const high = 38 - 8 * (x / 90) ** 2;
    const half = Math.abs(x) > 80 ? 24 : 13.5;
    return solid("alu-cobalt", layer(roundRect(2.2, 100, 0.3, 1), high - half, high, [], [0, 0.4]), facing.top(x, 0, 0), i % 3 ? detail : {});
  });
  const ribs = [-1, 1].flatMap(s => pitch(-31, 7, 6.6).map(y =>
    solid("alu-cobalt", layer(roundRect(15, 100, 0.3, 1), y, y + 2.4, [], [0, 0.4]), facing.top(s * 87.5, 0, 0), detail)));
  const pieces: Piece[] = [
    solid("alu-cobalt", layer(roundRect(162, 99, 1, 1), -34, 14), facing.top(0, 0, 0), detail),
    ...blades, ...ribs,
    ...panel(front, "case-black", wall, [["usb", -10, -9], ["usb", 8, -9]], 9, [], plate(-80, -34, 80, 14)),
    solid("lid-silver", layer(circle(9.5, 32), 0, 2.2, [circle(7.4, 32)], [0, 0.5]), at(front, 58, -8)),
    ...control(at(front, 0, 0, 0.6), 58, -8, "power", "lid-silver"),
    solid("usb-blue", layer(circle(3.6, 24), 0.95, 1.05, [circle(2.8, 24)]), at(front, 58, -8), detail),
    ...[[-73, 7], [73, 7], [-73, -27], [73, -27]].flatMap(([x, y]) => [front, back].map(face =>
      solid("alu-dark", layer(circle(2.4, 12), 0, 0.9, [circle(1, 6)], [0, 0.3]), at(face, x, y), detail))),
    ...panel(back, "case-black", wall, [["barrel", -34, -6], ["hdmi", -18, -5], ["network", -1, -2, 180], ["usb", 16, -1], ["usb", 16, -10], ["hdmi", 36, -5]], 9, [], plate(-80, -34, 80, 14)),
    ...serial(back, -52, -9), ...antenna(back, -68, -10), ...antenna(back, 68, -10),
    part(back, "case-carbon", [3, -22, 56, 9], 0.7, 0, 4.4),
    ...[-31, 37].map(x => solid("alu-dark", layer(circle(1.7, 10), 0, 0.8), at(back, x, -22), detail)),
    ...[-68, 68].flatMap(x => [-38, 38].map(z => solid("plastic-black", layer(circle(7, 16), -38, -34, [], [1, 0]), facing.top(x, 0, z)))),
  ];
  return { pieces };
}

export function jetsonAgxXavier(): Gadget {
  const deck = facing.top(0, -22.5, 0);
  const lid = facing.top(0, 0, 0);
  const slits = pitch(-30, 6, 12).map(y => [[-42, y - 1.6], [40, y - 1.6], [42, y + 1.6], [-40, y + 1.6]] as Point[]);
  const fin = (x: number, z: number, w: number, d: number) =>
    solid("case-carbon", layer(roundRect(w, d, 0.3, 1), -19, 18), facing.top(x, 0, z), detail);
  const pieces: Piece[] = [
    solid("case-black", layer(roundRect(105, 105, 5, 4), -32.5, -27, [], [1, 0]), facing.top(0, 0, 0)),
    ...[[-47, -47], [47, -47], [-47, 47], [47, 47]].map(([x, y]) =>
      solid("steel", layer(circle(2.6, 6), -27, -24), at(lid, x, y), detail)),
    solid("pcb-black", layer(roundRect(105, 105, 3, 3), -24, -22.5), lid),
    solid("case-carbon", layer(roundRect(86, 86, 1, 1), -22.5, 18), lid),
    ...pitch(-42, 22, 4).flatMap(x => [fin(x, 46.5, 1.6, 8), fin(x, -46.5, 1.6, 8)]),
    solid("case-carbon", layer(roundRect(105, 105, 7, 5), 18, 32.5, slits, [0, 2]), lid, {
      line: layer(roundRect(105, 105, 7, 3), 18, 32.5, slits),
    }),
    ...slits.map(cut => sheet("hole", cut, lid, { lift: 19, ...detail })),
    silk(at(lid, 0, 0, 32.55), "NVIDIA", -22, -44, 5),
    part(deck, "plastic-black", [-6, -49, 51, 5], 5),
    ...pitch(-30.1, 20, 2.54).flatMap(x => [-50.2, -47.8].map(y =>
      solid("gold", layer(roundRect(0.64, 0.64, 0), 5, 9), at(deck, x, y), detail))),
    ...slot(deck, "usb-c", 38, -53.5), ...slot(deck, "micro", 27, -53.5),
    ...slot(deck, "usb-c", 53.5, -14, 90), ...slot(deck, "hdmi", 53.5, 8, 90),
    ...ethernet(deck, -53.5, -20, -90), ...slot(deck, "power", -53.5, 22, -90),
  ];
  return { pieces };
}
