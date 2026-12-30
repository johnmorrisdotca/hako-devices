import type { Material } from "../kit.ts";
import { circle, inset, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { at, type Face } from "./sbc-connectors.ts";
import { batch, detail, part, pitch } from "./sbc-parts.ts";

const shapes = {
  usb: roundRect(12.6, 5.7, 0.4, 1),
  typeC: roundRect(8.6, 2.7, 1.24, 3),
  hdmi: [[-5.6, -2.3], [5.6, -2.3], [6.95, -0.9], [6.95, 2.3], [-6.95, 2.3], [-6.95, -0.9]],
  display: [[-7.8, -2.4], [7.8, -2.4], [7.8, 2.4], [-5.7, 2.4], [-7.8, 0.3]],
  network: [[-6.2, -5.2], [6.2, -5.2], [6.2, 3.3], [3.1, 3.3], [3.1, 5.4], [-3.1, 5.4], [-3.1, 3.3], [-6.2, 3.3]],
  barrel: circle(3.15, 16),
  power: roundRect(8.5, 2.8, 0.52, 2),
  card: roundRect(11.6, 1.35, 0.21, 1),
  fibre: roundRect(18.5, 8.7, 0.45, 1),
  mains: [[-4.5, -4.1], [-1.6, -4.1], [-0.6, -2.3], [0.6, -2.3], [1.6, -4.1], [4.5, -4.1],
    [7.4, -2.9], [8.6, 0], [7.4, 2.9], [4.5, 4.1], [1.6, 4.1], [0.6, 2.3], [-0.6, 2.3],
    [-1.6, 4.1], [-4.5, 4.1], [-7.4, 2.9], [-8.6, 0], [-7.4, -2.9]],
} satisfies Record<string, Point[]>;

export type Port = readonly [kind: keyof typeof shapes, x: number, y: number, turn?: number];

function contacts(face: Face, count: number, width: number, y: number, depth: number) {
  const step = width / count;
  return batch("port-metal", pitch((step - width) / 2, count, step).map(x =>
    sheet("port-metal", roundRect(step * 0.55, 3, 0), place(x, y, -depth + 3, -90))), face);
}

function socket(face: Face, kind: Port[0], depth: number): Piece[] {
  const hole = shapes[kind];
  const rim = inset(hole, -0.38);
  const metallic = kind !== "mains" && kind !== "power";
  const pieces: Piece[] = [
    sheet("hole", hole, face, { lift: -depth + 0.04, ...detail }),
    // metal only at the mouth: a long metal tube takes the light and reads as open
    solid(metallic ? "port-metal" : "plastic-char", layer(rim, -1.4, -0.2, [hole], [0, 0.14]), face, detail),
    solid("hole", layer(rim, -depth, -1.4, [hole]), face, detail),
  ];
  if (kind === "barrel" || kind === "mains") {
    for (const x of kind === "mains" ? [-4.3, 4.3] : [0]) {
      pieces.push(solid("steel", layer(circle(0.86, 10), -depth, -2.4, [], [0, 0.3]), at(face, x, 0), detail));
    }
  } else if (kind === "network") {
    pieces.push(contacts(face, 8, 10.4, -5.18, depth));
  } else if (kind === "card") {
    pieces.push(contacts(face, 8, 9, -0.65, depth));
  } else {
    const [w, h, y, pins] = {
      usb: [11.7, 1.35, 1.35, 4], typeC: [7.4, 0.68, 0, 12], power: [7.1, 0.8, 0, 2],
      hdmi: [11.7, 0.95, 0, 10], display: [13.4, 1, 0, 10], fibre: [15.4, 1.2, 0, 19],
    }[kind];
    pieces.push(part(face, kind === "usb" ? "usb-blue" : "plastic-black",
      [0, y, w, h], depth - 1.3, -depth, 0.22, detail), contacts(face, pins, w - 1, y + h / 2, depth));
  }
  return pieces;
}

/** Cut the sockets through the end wall. The frame is at the outside of the case. */
export function panel(face: Face, mat: Material, outline: Point[], ports: Port[], depth: number,
  vents: Point[][] = [], line = outline): Piece[] {
  const holes = ports.map(([kind, x, y, turn]) => shapes[kind].map(([u, v]): Point =>
    [x + (turn ? -u : u), y + (turn ? -v : v)]));
  const cuts = holes.map(hole => inset(hole, -0.38));
  return [
    solid(mat, layer(outline, -depth, 0, [...cuts, ...vents], [0, 0.45]), face, {
      line: layer(line, -depth, 0, holes), weight: 1.2,
    }),
    ...ports.flatMap(([kind, x, y, turn]) => socket(at(face, x, y, 0, turn), kind, depth)),
    ...vents.map(vent => sheet("hole", vent, face, { lift: -depth + 0.02, ...detail })),
  ];
}

export function control(face: Face, x: number, y: number, name: string, mat: Material = "plastic-black") {
  const frame = at(face, x, y);
  const rim = circle(2.25, 14);
  return [
    solid("hole", layer(rim, -1.8, -0.05, [circle(1.85, 14)], [0, 0.12]), frame, detail),
    solid(mat, layer(circle(1.74, 14), -1.35, 0.3, [], [0, 0.3]), frame, {
      line: layer(circle(1.74, 8), -1.35, 0.3), press: { names: [name], travel: 0.32 },
    }),
  ];
}
