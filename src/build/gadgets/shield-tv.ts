import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atHeight, circle, facing, type Gadget, inset, type Piece, place, type Point, roundRect, skin, solid } from "../solid.ts";
import { control, panel } from "./case-ports.ts";
import { layer } from "./flat-shell.ts";
import { seam } from "./parts.ts";
import { at } from "./sbc-connectors.ts";
import { detail, pitch } from "./sbc-parts.ts";

function endVents(): Point[][] {
  const point = (r: number, angle: number): Point => [r * Math.cos(angle), r * Math.sin(angle)];
  return pitch(0, 24, Math.PI / 12).map(a => [
    point(14.5, a), point(17.4, a), point(17.4, a + 0.16), point(14.5, a + 0.16),
  ]);
}

export function shieldTv(): Gadget {
  const left = facing.left(-82.5, 0, 0);
  const right = facing.right(82.5, 0, 0);
  const bore = circle(18.4, 48);
  const pieces: Piece[] = [
    solid("tube-black", layer(circle(20, 48), -165, 0, [bore], [0.65, 0.65]), right, {
      line: layer(circle(20, 20), -165, 0), weight: 1.6,
    }),
    ...panel(at(left, 0, 0, -3.4), "facet-black", bore, [["hdmi", 0, -1.1]], 12,
      [...endVents(), circle(2.25, 14, 0, 8.2)], circle(18.4, 16)),
    ...control(at(left, 0, 0, -3.4), 0, 8.2, "remote"),
    ...panel(at(right, 0, 0, -3.4), "facet-black", bore,
      [["network", 0, 6.8, 180], ["mains", 0, -4.7], ["card", 0, -11.4]], 13.5,
      endVents(), circle(18.4, 16)),
  ];
  return { pieces };
}

const slope = 8 / 159;
const height = (x: number) => 6.5 - slope * x;

function facet(mat: Material, points: Point[], rise: number) {
  const edge = inset(points, 0.48);
  const section = (outline: Point[], offset: number) =>
    atHeight(outline, 0).map(([x, , z]): Vec3 => [x, height(x) + offset, z]);
  const top = section(edge, rise);
  const sides = section(points, rise - 0.48);
  const bottom = section(points, -0.25);
  return solid(mat, skin([bottom, sides, top], 25), place(), {
    line: skin([bottom, top]), weight: 0.65,
  });
}

export function shieldTvPro(): Gadget {
  const rear = facing.back(0, 0, -49);
  const profile = filleted([[-79.5, -5.8, 0.9], [-69, -13, 0.9], [79.5, -13, 1],
    [79.5, 10.5, 0.8], [-79.5, 2.5, 0.8]], 3);
  const vents: Point[][] = [
    [[-76, -2.8], [-26, -4.4], [-26, 4.2], [-76, 1.2]],
    [[-65, -10.6], [-26, -10.6], [-26, -7.1], [-72, -5.1]],
  ];
  const pieces: Piece[] = [
    solid("facet-black", layer(profile, -98, -14, [], [0.55, 0]), rear, {
      line: layer(filleted([[-79.5, -5.8], [-69, -13], [79.5, -13], [79.5, 10.5], [-79.5, 2.5]]), -98, -14),
    }),
    ...panel(rear, "facet-black", profile, [
      ["usb", -10.5, -1.2], ["usb", 9.5, -1.2], ["hdmi", 30.5, -1.2],
      ["network", 51, -1.2], ["power", 68.5, -1.2],
    ], 14, vents),
  ];
  for (const x of [-61, -41]) {
    pieces.push(solid("facet-black", layer(roundRect(1.2, 5.3, 0.28, 1), -14, -0.8), at(rear, x, -1), detail));
  }
  const a: Point = [-78.9, -48.4];
  const b: Point = [78.9, -48.4];
  const c: Point = [78.9, 48.4];
  const d: Point = [-78.9, 48.4];
  const centre: Point = [-39, 21.5];
  const fork: Point = [-27, 48.4];
  const end: Point = [42, -27];
  pieces.push(
    facet("facet-gloss", inset([a, b, end, centre], 0.45), 1.05),
    facet("facet-black", inset([b, c, fork, centre, end], 0.45), 1.25),
    facet("facet-black", inset([a, centre, d], 0.45), 1.95),
    facet("case-carbon", inset([d, centre, fork], 0.45), 1.45),
  );
  const strip = seam([a, centre, end], 0.68, facing.top(0, 6.82, 0), { mat: "led-lime", ...detail });
  const positions = strip.mesh.getAttribute("position");
  for (let i = 0; i < positions.count; i++) positions.setZ(i, -slope * positions.getX(i));
  strip.mesh.computeVertexNormals();
  pieces.push(strip);
  return { pieces };
}
