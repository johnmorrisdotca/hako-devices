import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import {
  atDepth,
  bar,
  circle,
  type Gadget,
  inset,
  type Piece,
  place,
  type Point,
  pushed,
  roundRect,
  sheet,
  skin,
  solid,
  type Solid,
} from "../solid.ts";
import { button } from "./controllers.ts";

type Frame = ReturnType<typeof place>;

export const offset = (outline: readonly Point[], x: number, y: number): Point[] =>
  outline.map(([u, v]) => [u + x, v + y]);

// The inside wall returns to the floor of the recess. Both rims catch the light.
export function rim(
  mat: Material,
  outer: readonly Point[],
  inner: readonly Point[],
  high: number,
  at: Frame,
  edge = 0.4,
  floor = 0,
): Solid {
  const ring = (points: readonly Point[], by: number, z: number) => atDepth(inset(points, by), z);
  const turn = (points: readonly Point[], sign: number) => [
    ring(points, 0, high - edge),
    ring(points, sign * edge * 0.29, high - edge * 0.29),
    ring(points, sign * edge, high),
  ];
  const mesh = skin(
    [atDepth(outer, 0), ...turn(outer, 1), ...turn(inner, -1).reverse(), atDepth(inner, floor)],
    48,
    [false, false],
  );
  const line = skin([atDepth(outer, 0), atDepth(outer, high), atDepth(inner, high), atDepth(inner, floor)], 35, [
    false,
    false,
  ]);
  return solid(mat, mesh, at, { line, weight: 0.7, plain: true });
}

export function roundKey(name: string, mat: Material, trim: Material, r: number, at: Frame, high = 1.05): Piece[] {
  const well = circle(r + 0.45, 20);
  return [
    rim(trim, circle(r + 1.65, 20), well, high, at),
    ...button(name, 0.8, mat, r, 2.7, at, { seg: 20, edge: 0.65, dome: 0.3, group: "play" }),
  ];
}

export function pin(name: string, mat: Material, at: Frame, high: number): Piece[] {
  return [
    rim(mat, circle(1.1, 12), circle(0.85, 12), high, at, 0.1),
    sheet("hole", circle(0.85, 12), at, { weight: 0.4 }),
    pushed("plastic-char", circle(0.65, 12), 0.4, 0.12, at, {
      only: "mesh",
      press: { names: [name], travel: 0.3 },
    }, 1),
  ];
}

export const modeHole = roundRect(8, 5.4, 2.6, 2);

export function modes(mat: Material, trim: Material, at: Frame, pitch: number): Piece[] {
  return ["game-a", "game-b", "time"].flatMap((name, i) => {
    const there = at.clone().multiply(place((i - 1) * pitch));
    return [
      rim(trim, modeHole, roundRect(7.1, 4.2, 2, 2), 1.05, there, 0.3),
      sheet("hole", roundRect(7.1, 4.2, 2, 2), there, { weight: 0, only: "mesh" }),
      pushed(mat, roundRect(6.3, 3.5, 1.7, 2), 1.75, 0.5, there, {
        group: "modes",
        plain: true,
        weight: 0.65,
        press: { names: [name], travel: 0.8 },
      }, 2),
    ];
  });
}

export function rocker(mat: Material, trim: Material, at: Frame, vertical = false, length = 23, width = 11): Piece[] {
  const turn = vertical ? 0 : 90;
  const frame = at.clone().multiply(place(0, 0, 0, 0, 0, turn));
  const well = roundRect(width - 2, length - 2, 1.5, 2);
  return [
    rim(trim, roundRect(width, length, 2.3, 2), well, 1.15, frame),
    sheet("hole", well, frame, { weight: 0, only: "mesh" }),
    pushed(mat, roundRect(width - 3.1, length - 3.2, 0.9, 2), 2.65, 0.65, frame, {
      weight: 0.8,
      plain: true,
      press: { names: vertical ? ["up", "down"] : ["left", "right"], travel: 0.85, tilt: 1.7 / (length - 3.2) },
    }, 2),
  ];
}

export function screw(at: Frame): Piece[] {
  return [
    sheet("hole", circle(2, 12), at, { weight: 0.45 }),
    pushed("steel", circle(1.48, 12), 0.45, 0.2, at, { only: "mesh" }, 1),
    sheet("hole", roundRect(2.2, 0.45, 0.2, 1), at.clone().multiply(place(0, 0, 0.45)), {
      only: "mesh",
    }),
  ];
}

export type Action = "jump" | "punch" | "hit" | "open" | "arms";

// A key over stepping stones, a swinging bag, or a ball and a bat.
export function scene(action: Action, at: Frame): Piece[] {
  const mark = (mat: Material, outline: Point[], x: number, y: number, lift = 0.06): Piece =>
    sheet(mat, outline, at.clone().multiply(place(x, y)), { lift, tint: true, weight: 0.3 });
  if (action === "jump") {
    return [
      ...[-21, 0, 21].map((x, i) =>
        mark("watch-sea", roundRect(15, 2.5, 0.8, 1), x, -11 + i * 6),
      ),
      mark("watch-champagne", circle(4, 14), -14, 9),
      mark("black-glass", circle(2, 12), -14, 9, 0.1),
      mark("watch-champagne", [[-1, 0], [1, 0], [1, -5], [3, -5], [3, -7], [-1, -7]], -14, 5.5, 0.08),
    ];
  }
  if (action === "open") {
    return [
      ...[-13, 13].map((x) => mark("watch-rose", [[-6, -4], [6, -4], [0, 3]], x, 9)),
      ...[-13, 13].map((x) => mark("watch-rose", roundRect(1.4, 16, 0.5, 1), x, -3)),
      ...[-24, 24].map((x) => mark("watch-sea", roundRect(5, 9, 1, 2), x, -8, 0.08)),
      mark("watch-champagne", circle(4, 14), 0, -3, 0.1),
    ];
  }
  if (action === "arms") {
    return [
      mark("watch-champagne", circle(9, 20), 0, -8),
      ...[-19, 19].map((x) => mark("watch-crimson", circle(3, 14), x, 4, 0.08)),
      mark("watch-amber", roundRect(22, 3, 1.2, 2), 0, 3, 0.08),
      mark("watch-sea", roundRect(40, 1.4, 0.5, 1), 0, 13),
    ];
  }
  if (action === "punch") {
    return [
      mark("console-silver", roundRect(1.3, 9, 0.5, 1), 9, 11),
      mark("watch-rose", roundRect(10, 17, 4, 3), 9, -2, 0.08),
      mark("watch-sea", roundRect(15, 4, 1.6, 2), -12, -6),
      mark("watch-crimson", roundRect(9, 8, 3, 2), -5, -4, 0.08),
    ];
  }
  return [
    mark("watch-amber", [[-12, -2], [-9, -2], [8, 4], [10, 3], [11, 1], [9, 0], [-9, -4]], -7, -5),
    mark("console-silver", circle(3.5, 16), 11, 7, 0.1),
    mark("watch-sky", [[-10, -4], [0, 0], [8, 0], [0, -1.4]], -4, 9),
  ];
}

// The sister cases have six screws and a sliding cover. The frame faces out from the back or underside.
export function withBack(
  machine: Doored,
  key: string,
  state: DeviceState | undefined,
  mat: Material,
  back: Frame,
  screws: readonly Point[],
  centre: Point,
  w: number,
  h: number,
  recessed = false,
): Doored {
  const at = back.clone().multiply(place(centre[0], centre[1], recessed ? -1.3 : 0));
  const outline = roundRect(w, h, 2, 2);
  const inside = roundRect(w - 2, h - 2, 1.2, 2);
  const pieces = [
    ...machine.pieces,
    ...screws.flatMap(([x, y]) => screw(back.clone().multiply(place(x, y)))),
    rim(mat, outline, inside, 1.3, at),
    ...(recessed ? [] : [
      sheet("hole", inside, at, { weight: 0.4 }),
      ...[-1, 1].map((s) =>
        bar("steel", 4, 2.2, 0.45, 0.2, at.clone().multiply(place(0, s * (h / 2 - 4), 0.23)), { weight: 0.4 }, 1),
      ),
    ]),
  ];
  const cover: Gadget = {
    pieces: [
      pushed(mat, roundRect(w - 2.7, h - 2.7, 1.2, 2), 0.75, 0.35, at.clone().multiply(place(0, 0, 0.55)), {
        weight: 0.7,
      }, 2),
      ...[-1, 0, 1].map((s) =>
        bar(mat, Math.min(10, w - 6), 0.65, 0.65, 0.3, at.clone().multiply(place(0, s * 1.6, 1.52)), {
          group: "grip",
          plain: true,
          weight: 0.4,
        }, 1),
      ),
    ],
  };
  if (!opens(state, "battery")) return { ...machine, pieces: [...pieces, ...cover.pieces] };
  return {
    ...machine,
    pieces,
    doors: [...(machine.doors ?? []), { ...doorOf(key, "battery", state, cover), behind: true }],
  };
}
