// North American 2001 case. The top, front, back, base and side sections
// follow Evan-Amos's square views, scaled to the dimensions in the manual.
import type { DeviceState } from "../../moving.ts";
import { socketXs } from "../../xbox-original-moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { atHeight, bar, circle, facing, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { button } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { mainsSocket, netSocket, slats } from "./parts.ts";
import { plugFace } from "./xbox-original-cable.ts";
import { drive, tray } from "./xbox-original-tray.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const dark = "console-soot";
const casework = "console-cinder";
const sides = [-1, 1] as const;
const front = (x: number, y: number, z = 123) => facing.front(x, y, z);
const rear = (x: number, y: number, z = -121) => facing.back(x, y, z);

// The short end of the X is cut back to a V. The outer edge bows
// gradually, then folds down at the corner. Each arm has a lower step.
const arm: Point[] = [
  [0, 92], [37, 130], [65, 129.4], [100, 126.2], [139, 122.2],
  [156, 120], [159, 118], [160, 101], [64, 0],
];
const xShape: Point[] = [
  ...arm, ...arm.slice(0,-1).reverse().map(([x,z]): Point => [x,-z]),
  ...arm.slice(1).map(([x,z]): Point => [-x,-z]),
  ...arm.slice(1,-1).reverse().map(([x,z]): Point => [-x,z]),
].reverse();
const top = facing.top(0, 95, 0);
const step = xShape.map(([x,z]): Point => [x * 0.99,z * 0.985]);
const centre = circle(42.5, 32);

function lid(loaded: boolean): Piece[] {
  return [
    solid(dark, layer(step, -5, 0), top, mesh),
    solid(casework, layer(xShape, -2, 4, [loaded ? circle(42.5,16) : centre], [0,0]), top,
      { weight: 1.2, plain: true, line: layer(xShape, -2, 4) }),
    turned("console-ash", [[42.5,99],[39.6,97.2],[34,95.5],[0,95.5]], place(), mesh, loaded ? 16 : 36),
    sheet(dark, loaded ? circle(42.5,10) : centre, facing.top(0,99.1,0), { only: "drawing", weight: 0.6 }),
    turned("pad-lime", [[33.1,95.6],[33.1,97.4],[32.5,98.7],[30.6,99.4],[0,100]],
      place(), { weight: 0.8, plain: true, tint: true, colour: "#209808" }, loaded ? 16 : 32, loaded ? 10 : 24),
    ...sides.map(side => solid("console-ash", layer([[0,94],[32,125],[-32,125]], -1, 0),
      facing.top(0,91,0).multiply(place(0,0,0,0,0,side === 1 ? 0 : 180)), mesh)),
  ];
}

function grilles(loaded: boolean): Piece[] {
  const bars: Piece[] = [];
  for (const sign of sides) {
    const side = sign < 0 ? facing.left : facing.right;
    const vents = [-22, 22].map(y => plate(-96, 46+y-14, 96, 46+y+14));
    const panel: Point[] = [[sign * 64,0],[sign * 159,99],[sign * 159,-99]];
    bars.push(sheet(dark, panel, facing.top(0, 92, 0), { weight: 0, group: "panel" }));
    if (loaded) {
      bars.push(slats("console-soot", 21, 8.7, 3.2, 79, 0, side(sign * 159.3, 50, 0), mesh));
      bars.push(sheet("hole", plate(-95,10,95,90), side(sign * 157,0,0), mesh));
      for (let i = -10; i <= 10; i++) {
        const z = i * 8.7;
        const wide = 94 - 0.96 * Math.abs(z);
        bars.push(sheet("console-ash", roundRect(wide,2.3,0), facing.top(sign*(158-wide/2),94.35,z), mesh));
      }
      continue;
    }
    bars.push(solid(dark, layer(plate(-101, 9, 101, 93), -9, 0, vents),
      side(sign * 155,0,0), mesh));
    for (const y of [24,68]) {
      bars.push(sheet("steel", roundRect(191, 26, 0.6, 1), side(sign * 146, y, 0), mesh));
      bars.push(slats("hole", 20, 8.8, 4.1, 25, 0, side(sign * 147, y, 0), mesh));
    }
    for (let i = -10; i <= 10; i++) {
      const z = 8.7 * i;
      const start = 64 + Math.abs(z) * 0.96;
      // The top of each fin sits flush against the slope of the arm.
      const fin: Point[] = [[start,90],[157,90],[157,10],[159,10],[159,94],[start,94]];
      const section = (d: number) => fin.map(([x,y]): [number,number,number] => [sign * x,y,z+d]);
      bars.push(solid("console-night", skin([section(-1.3),section(1.3)]), place(),
        { ...mesh, group: "fins" }));
    }
    bars.push(slats("console-soot", 21, 8.7, 3.2, 79, 0,
      side(sign * 159.3, 50, 0), { only: "drawing", weight: 0 }));
    // One outline for the top of each bank in the two line weights.

    for (let i = -10; i <= 10; i++) {
      const z = i * 8.7;
      const wide = 94 - 0.96 * Math.abs(z);
      bars.push(sheet("console-ash", roundRect(wide,2.3,0), facing.top(sign*(158-wide/2),94.35,z),
        { only: "drawing", weight: 0, group: `rib-${sign}` }));
    }
  }
  return bars;
}

function housing(loaded: boolean): Piece[] {
  // The two halves of the case enclose a clear rectangular path for the
  // tray. The upper shell carries the wide front and back lips.
  const base = roundRect(308, 231, 4.5, loaded ? 1 : 2);
  const flat = roundRect(294, 224, 3, loaded ? 1 : 2);
  const outline = roundRect(314, 244, 4.5, loaded ? 1 : 2);
  const lower = skin([atHeight(flat, 4), atHeight(base, 10), atHeight(base, 66)]);
  const upper = skin([atHeight(outline, 85), atHeight(outline, 93)]);
  return [
    solid(dark, lower, place(), { plain: true, weight: 1.15 }),
    solid(casework, upper, place(), { plain: true, weight: 0.9 }),
    bar(casework, 301, 20, 91, 0, place(0,75,-75), mesh),
    bar(casework, 125, 20, 149, 0, place(92,75,45), mesh),
    bar(casework, 15, 20, 149, 0, place(-144,75,45), mesh),
    bar(dark, 143, 19, 1, 0, place(-62,75,-29), mesh),
    ...sides.flatMap(x => sides.map(z => pushed("rubber", roundRect(36, 16, 7.8, loaded ? 1 : 3), 4.5, 0,
      facing.bottom(x * 131, 4.5, z * 89).multiply(place(0,0,0,0,0,-x*z*43)), mesh, 1))),
    ...loaded ? [] : [-18, 36].map(x => sheet(dark, roundRect(8, 11, 0.8, 1), facing.bottom(x,4,-95), mesh)),
  ];
}

function port(x: number, loaded: boolean): Piece[] {
  const at = front(x,25,117);
  const hole = roundRect(24.6, 14.4, 6.6, 3);
  if (loaded) return [
    sheet("hole", roundRect(23,14,6,1), front(x,25,123.1), { weight: 0, group: "ports" }),
    sheet("plug-grey", plate(-7,-1,7,0.8), front(x,25,123.3), mesh),
  ];
  return [
    sheet("hole", hole, front(x,25,123.1), { only: "drawing", weight: 0.4 }),
    solid("plastic-gloss", layer(roundRect(25.4, 15.7, 7.3, 2), 0, 5, [roundRect(20,10,4.5,2)]), at, mesh),
    sheet(dark, plugFace, at, { ...mesh, lift: 0.2 }),
    bar("plug-grey", 15.7, 1.6, 3.4, 0, front(x,25,118.7), mesh),
    slats("pad-gold", 5, 3, 1.1, 1.25, 0, front(x,25.7,120.55), mesh),
    sheet("console-ash", circle(4.1, 12), front(x,42,123), mesh),
  ];
}

function fascia(loaded: boolean): Piece[] {
  const sidePanel = (s: number) => {
    const mid = s*97;
    const apertures = socketXs.filter(x => x*s > 0).map(x => roundRect(24.6, 14.4, 6.6, 2).map(([a,b]): Point => [x-mid+a,b+25]));
    const outline = plate(-61, 6, 61, 66, loaded ? 0 : 1.3, 2);
    return solid(casework, layer(outline, -6, 0, loaded ? [] : apertures, loaded ? [0,0] : [0,0.65]), front(mid,0), {
      plain: true, weight: 0.9, line: layer(outline, -6, 0),
    });
  };
  const portPanel = front(0,0,128);
  return [
    ...sides.map(sidePanel), ...socketXs.flatMap(x => port(x, loaded)),
    solid("console-ash", layer(plate(-32,7,32,66,loaded ? 0 : 1.1,2),-9,0),portPanel,{ weight: 0.85, plain: true }),
    ...[7,5].flatMap((r,i) => {
      const at = front(0,i ? 17 : 39,128);
      return [
        sheet("hole", circle(r+2.4, 18), at, loaded ? mesh : { weight: 0.45 }),
        ...loaded ? [pushed("console-silver", circle(r,10), 1.85, 0, at,
          { weight: 0, press:{names:[i ? "power" : "eject"], travel:1.1},line: sheet("console-silver",circle(r,8),place(0,0,1.85)).mesh })] :
          button(i ? "power" : "eject", 1.1, "console-silver", r, 1.85, at, { edge: 0.6, seg: 16 }),
      ];
    }),
    sheet("led-green", circle(8.6, loaded ? 12 : 24), front(0,39,128.15), { ...mesh, holes:[circle(7.7,loaded ? 12 : 24)] }),
    sheet("plastic-char", [[-3,-1.3],[3,-1.3],[0,3]], front(0,39,129.9),
      { ...mesh, press: { names: ["eject"], travel: 1.1 } }),
    bar(casework, 32, 17, 8, 0, front(19,76,124), loaded ? mesh : { weight: 0.5, plain: true }),
    bar(casework, 118, 17, 8, 0, front(96,76,118), loaded ? mesh : { weight: 0.65, plain: true }),
    ...sides.map(s => bar(casework, 121, 8, 8, 0, front(s * 97, 88, 118), mesh)),
    bar(casework, 63, 6, 8, 0, front(0, 87, 123), mesh),
    bar(casework, 146, 2, 9, 0, front(-62, 85.5, 122), mesh),
    ...loaded ? [] : sides.map(s => slats("hole", 11, 9.7, 6.6, 9.5, 0, facing.bottom(s*94,5.95,117), mesh)),
    ...sides.map(s => bar(dark, 5, 86, 18, 0, place(s * 155, 48, -109), mesh)),
    ...sides.map(s => bar(dark, 5, 86, 18, 0, place(s * 155, 48, 109), mesh)),
  ];
}

function connections(loaded: boolean): Piece[] {
  const fan = rear(40, 40, -115);
  const av = rear(-28, 25);
  const port = rear(-103, 26);
  return [
    bar(dark, 241, 72, 9, 0, rear(0, 44, -110), mesh),
    ...sides.map(s => bar(casework, 38, 84, 11, 0, rear(s*138,49,-115), mesh)),
    bar(casework, 149, 29, 8, 0, rear(-48,24,-116), mesh),
    bar(casework, 37, 29, 8, 0, rear(101,24,-116), mesh),
    sheet("steel", circle(35, loaded ? 14 : 32), fan, mesh),
    sheet("hole", circle(31, loaded ? 14 : 28), fan, { ...mesh, lift:0.2 }),
    ...Array.from({length: loaded ? 0 : 7},(_,i) => sheet("plastic-grey", [[5,2],[16,3],[29,10],[23,17],[10,8]],
      fan.clone().multiply(place(0,0,0.3,0,0,i*360/7)), mesh)),
    sheet("console-ash", circle(11, loaded ? 10 : 20), fan, { ...mesh, lift:0.6 }),
    ...Array.from({length: 9}, (_,i) => {
      const wide = i < 4 ? 75 : 238;
      return bar("console-ash", wide, 3, 5.2, 0, rear(i<4 ? 40 : 0, 12+i*8, -124), mesh);
    }),
    ...mainsSocket(rear(101,24)), ...netSocket(port),
    ...loaded ? [] : [slats("pad-gold", 8, 1.35, 0.66, 5, 0, rear(-103,27.5,-121.3), mesh)],
    sheet("hole", roundRect(31, 10.6, 1.25, 2), av, mesh),
    sheet("plastic-grey", roundRect(25.6, 4.1, 0.5, 1), av, { ...mesh, lift: 0.3 }),
    ...loaded ? [] : [slats("pad-gold", 12, 1.92, 0.7, 2.5, 0, rear(-28,25,-121.4), mesh)],
  ];
}

export function consoleBody(_lay?: Lay, state?: DeviceState): Doored {
  // A whole setup shows the case at a smaller scale. Use the same
  // positions, with less relief on the grilles and socket surrounds.
  const loaded = socketXs.filter((_, i) => {
    const key = state?.with?.[`controller-${i + 1}`];
    return key && key !== "none";
  }).length > 1;
  return {
    pieces: [...housing(loaded), ...lid(loaded), ...grilles(loaded), ...fascia(loaded), ...connections(loaded), ...drive(loaded)],
    doors: [doorOf("xbox", "tray", state, tray(loaded,state))],
  };
}
