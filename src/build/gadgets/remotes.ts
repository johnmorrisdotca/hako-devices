// Small hand remotes, standing on their lower edge with the keys to the viewer. Every key stands out of its face and goes down when pressed.
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, type Point, place, roundRect, sheet, solid } from "../solid.ts";
import { buttonCell } from "./batteries.ts";
import { letter } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { fitted } from "./organiser-parts.ts";
import { seam } from "./parts.ts";

/** A key standing `high` out of the face at `z`, in its well, with what is marked on it: lines that go down with it. */
const key = (name: string, outline: readonly Point[], z: number, mat: Material, ink: Material, marks: readonly (readonly Point[])[] = [], high = 0.8, travel = 0.5): Piece[] => {
  const press = { names: [name], travel };
  return [
    seam([...outline, outline[0]], 0.45, place(0, 0, z + 0.01), { mat: "hole", only: "mesh", weight: 0 }),
    solid(mat, layer(outline, 0, high, [], [0, 0.25]), place(0, 0, z), { weight: 0.7, press }),
    ...marks.map((points) => seam(points, 0.55, place(0, 0, z + high + 0.02), { mat: ink, only: "mesh", weight: 0, press })),
  ];
};
/** Part of a ring between two angles, in degrees. */
const sector = (x: number, y: number, r0: number, r1: number, from: number, to: number, seg = 8): Point[] => {
  const along = (r: number): Point[] => Array.from({ length: seg + 1 }, (_, k): Point => {
    const a = ((from + (k / seg) * (to - from)) * Math.PI) / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });
  return [...along(r1), ...along(r0).reverse()];
};
/** The marks of the keys, each about its own middle. */
const moved = (x: number, y: number, lines: readonly (readonly (readonly [number, number])[])[]): Point[][] => lines.map((line) => line.map(([a, b]): Point => [x + a, y + b]));
const PLAY = [[[-2.2, -1.3], [-2.2, 1.3], [0, 0], [-2.2, -1.3]], [[0.9, -1.3], [0.9, 1.3]], [[2.2, -1.3], [2.2, 1.3]]] as const;
const PLUS = [[[-1.6, 0], [1.6, 0]], [[0, -1.6], [0, 1.6]]] as const;
const MINUS = [[[-1.6, 0], [1.6, 0]]] as const;
const SCREEN = [[[-2.2, -1], [2.2, -1], [2.2, 1.8], [-2.2, 1.8], [-2.2, -1]], [[-1.2, -2], [1.2, -2]]] as const;
const MIC = [[[0, -0.2], [0, 1.9]], [[-1.3, 0.4], [-1.1, -0.7], [0, -1.2], [1.1, -0.7], [1.3, 0.4]], [[0, -1.2], [0, -2.2]]] as const;

/** A body: a flat slab with the corners of its face rounded and its edges eased. */
const slab = (mat: Material, outline: readonly Point[], z0: number, z1: number, edge: readonly [number, number] = [0.9, 0.9]): Piece => solid(mat, layer(outline, z0, z1, [], edge), place(), { weight: 1.5 });

const REMOTE = "apple-remote-1st-generation";

/** The drawer in the foot of the white remote, in the remote's own millimetres: its end, two arms and the floor under its button cell. */
const drawer = (): Piece[] => [
  solid("plastic-white", layer(plate(-11.6, -0.06, 11.6, 2.1, 0.3), -2.9, 2.9, [], [0.25, 0.25]), place(), { weight: 0.9 }),
  ...[-1, 1].map((s) => bar("card-ash", 1.3, 17, 4.2, 0.2, place(s * 10.9, 10.4, -0.2), { weight: 0.6 })),
  solid("card-ash", layer(plate(-10.4, 2, 10.4, 15, [0.2, 0.2, 9, 9]), -2.3, -1.65), place(), { weight: 0.6 }),
  ...[-5, 5].map((x) => bar("steel", 2.4, 3, 0.4, 0, place(x, 10, -1.55), { weight: 0.3 })),
];

/** The drawer on its own, lying flat with its open face up. */
export const appleRemoteDrawer = (): Gadget => ({ pieces: moveAll(place(0, 2.9, 11, -90), drawer()) });

/** The white remote of 2005: a black end that sends, a ring round one key and the menu key under it. Traced from a photograph taken straight on. Its button cell is in a drawer that slides out of the foot. */
export function appleRemote(_lay?: Lay, state?: DeviceState): Doored {
  const [W, H, T] = [32, 83, 8];
  const z = T / 2;
  const [ring, menu] = [62.9, 40.5];
  const model: Doored = {
    pieces: [
      // the drawer's mouth and the pin hole that lets it go
      sheet("hole", roundRect(23.4, 5.9, 0.4, 2), facing.bottom(0, -0.01, 0), { weight: 0.5, lift: 0.02 }),
      sheet("hole", circle(0.6, 12), facing.bottom(13.6, 0, 0), { weight: 0.3, lift: 0.03 }),
      slab("plastic-white", plate(-W / 2, 0, W / 2, 79.8, [1.4, 0.2, 0.2, 1.4]), -z, z),
      slab("black-glass", plate(-W / 2, 79.8, W / 2, H, [0.2, 0.7, 0.7, 0.2]), -z, z, [0.5, 0.5]),
      ...key("up", sector(0, ring, 7.3, 11.6, 46, 134), z, "plastic-white", "card-ash", moved(0, ring + 9.4, PLUS)),
      ...key("left", sector(0, ring, 7.3, 11.6, 136, 224), z, "plastic-white", "card-ash", moved(-9.4, ring, [[[1.2, -1.1], [-0.2, 0], [1.2, 1.1]], [[-0.2, -1.1], [-1.6, 0], [-0.2, 1.1]]])),
      ...key("down", sector(0, ring, 7.3, 11.6, 226, 314), z, "plastic-white", "card-ash", moved(0, ring - 9.4, MINUS)),
      ...key("right", sector(0, ring, 7.3, 11.6, 316, 404), z, "plastic-white", "card-ash", moved(9.4, ring, [[[-1.2, -1.1], [0.2, 0], [-1.2, 1.1]], [[0.2, -1.1], [1.6, 0], [0.2, 1.1]]])),
      ...key("select", circle(7, 36, 0, ring), z, "plastic-white", "card-ash", moved(0, ring, PLAY)),
      ...key("menu", circle(5.4, 32, 0, menu), z, "plastic-white", "card-ash"),
      letter("card-ash", "MENU", 1.9, 0.4, place(0, menu, z + 0.85), { only: "mesh", press: { names: ["menu"], travel: 0.5 } }),
    ],
  };
  fitted(model, place(), { pieces: drawer() }, "drawer", state, REMOTE);
  // the cell lies flat in the drawer, goes out with it and then lifts out of it
  if (state?.with?.battery === undefined) {
    const pieces = moveAll(place(0, 13, -1.6, 90), buttonCell("cr2032").pieces);
    if (opens(state, "drawer") || opens(state, "battery")) model.doors = [...(model.doors ?? []), { ...doorOf(REMOTE, "battery", state, { pieces }), on: model.doors?.find((door) => door.name === "drawer") }];
    else model.pieces = [...model.pieces, ...pieces.map((piece) => (piece.is === "solid" ? { ...piece, gives: "battery" } : piece))];
  }
  return model;
}

/** The first Siri Remote of 2015: black glass, a touch surface above and keys below, on an aluminium back. Traced from a photograph taken straight on. */
export function siriRemote1(): Gadget {
  const [W, H, T] = [38, 124, 6.4];
  const z = T / 2;
  return {
    pieces: [
      slab("alu-dark", plate(-W / 2, 0, W / 2, H, 6), -z, z - 0.9, [1.2, 0]),
      slab("black-glass", plate(-W / 2, 0, W / 2, H, 6), z - 0.9, z, [0, 0.4]),
      // the touch surface, which is also pressed
      solid("card-coal", layer(plate(-18.2, 70.6, 18.2, H - 0.8, [0.3, 5.4, 5.4, 0.3]), 0, 0.12), place(0, 0, z), { weight: 0.5, press: { names: ["select"], travel: 0.1 } }),
      sheet("hole", plate(-1.8, 118.3, 1.8, 119.6, 0.6), place(0, 0, z + 0.14), { weight: 0.3 }),
      ...key("menu", circle(6.3, 32, -8.5, 78.8), z + 0.12, "card-coal", "plastic-white"),
      seam(circle(5.6, 40, -8.5, 78.8).concat([[-8.5 + 5.6, 78.8]]), 0.5, place(0, 0, z + 0.95), { mat: "plastic-white", only: "mesh", weight: 0, press: { names: ["menu"], travel: 0.5 } }),
      letter("plastic-white", "MENU", 1.9, 0.35, place(-8.5, 78.8, z + 0.96), { only: "mesh", press: { names: ["menu"], travel: 0.5 } }),
      ...key("tv", circle(6.3, 32, 8.4, 78.8), z + 0.12, "card-coal", "plastic-white", moved(8.4, 78.8, SCREEN)),
      ...key("siri", circle(6.3, 32, -8.5, 62.6), z, "card-coal", "plastic-white", moved(-8.5, 62.6, MIC)),
      ...key("play", circle(6.3, 32, -8.5, 46.2), z, "card-coal", "plastic-white", moved(-8.5, 46.2, PLAY)),
      ...key("volume-up", plate(2.4, 54.4, 14.5, 68.9, [0.1, 6, 6, 0.1]), z, "card-coal", "plastic-white", moved(8.45, 62.6, PLUS)),
      ...key("volume-down", plate(2.4, 39.7, 14.5, 54.2, [6, 0.1, 0.1, 6]), z, "card-coal", "plastic-white", moved(8.45, 46.2, MINUS)),
      sheet("hole", roundRect(8, 2, 0.9, 3), facing.bottom(0, 0, 0), { weight: 0.3, lift: 0.03 }),
    ],
  };
}

/** The silver Siri Remote of 2021: one aluminium body, a round clickpad with a ring of four dots, six keys, a power key and the Siri key on its right side. Traced from photographs of the front and the side. */
export function siriRemote2(): Gadget {
  const [W, H, T] = [36, 140, 9.1];
  const z = T / 2;
  const pad = 109.7;
  const dot = (a: number): Piece => sheet("plastic-white", circle(0.55, 10, 13.9 * Math.cos((a * Math.PI) / 180), pad + 13.9 * Math.sin((a * Math.PI) / 180)), place(0, 0, z + 1.03), { weight: 0, only: "mesh", press: { names: [["right", "up", "left", "down"][a / 90]], travel: 0.5 } });
  return {
    pieces: [
      slab("alu", plate(-W / 2, 0, W / 2, H, 5.4, 6), -z, z, [1.3, 1.3]),
      ...(["right", "up", "left", "down"] as const).flatMap((name, i) => key(name, sector(0, pad, 9.3, 15.7, i * 90 - 44.5, i * 90 + 44.5), z, "card-coal", "plastic-white", [], 1)),
      ...[0, 90, 180, 270].map(dot),
      ...key("select", circle(8.9, 40, 0, pad), z, "black-glass", "plastic-white", [], 0.8),
      ...key("power", circle(3.1, 24, 10.4, 131.6), z, "alu", "card-ink", [[...circle(1.5, 20, 10.4, 131.6).slice(6), ...circle(1.5, 20, 10.4, 131.6).slice(0, 4)], [[10.4, 131.9], [10.4, 133.7]]], 0.5),
      sheet("hole", plate(-1.1, 130.8, 1.1, 131.9, 0.4), place(0, 0, z), { weight: 0.3, lift: 0.03 }),
      ...key("back", circle(6.2, 32, -7.9, 86.4), z, "card-coal", "plastic-white", moved(-7.9, 86.4, [[[0.8, -1.8], [-1, 0], [0.8, 1.8]]])),
      ...key("tv", circle(6.2, 32, 7.3, 86.4), z, "card-coal", "plastic-white", moved(7.3, 86.4, SCREEN)),
      ...key("play", circle(6.2, 32, -7.9, 71.3), z, "card-coal", "plastic-white", moved(-7.9, 71.3, PLAY)),
      ...key("mute", circle(6.2, 32, -7.9, 56.4), z, "card-coal", "plastic-white", moved(-7.9, 56.4, [[[-2, -0.8], [-0.8, -0.8], [0.8, -2], [0.8, 2], [-0.8, 0.8], [-2, 0.8], [-2, -0.8]], [[-2.4, 2.2], [2.2, -2.2]]])),
      ...key("volume-up", plate(1.4, 63.8, 13.5, 77.5, [0.1, 6, 6, 0.1]), z, "card-coal", "plastic-white", moved(7.45, 71.3, PLUS)),
      ...key("volume-down", plate(1.4, 50.1, 13.5, 63.6, [6, 0.1, 0.1, 6]), z, "card-coal", "plastic-white", moved(7.45, 56.4, MINUS)),
      // the Siri key on the right side
      solid("alu", layer(plate(-2.2, 102.8, 2.2, 117, 2), 0, 0.6, [], [0, 0.2]), facing.right(W / 2 - 0.1, 0, 0), { weight: 0.5, press: { names: ["siri"], travel: 0.35 } }),
      sheet("hole", roundRect(8, 2.6, 1.2, 3), facing.bottom(0, 0, 0), { weight: 0.3, lift: 0.03 }),
    ],
  };
}

export const REMOTES: Readonly<Record<string, Making>> = {
  "apple-remote-battery-drawer": appleRemoteDrawer,
  "apple-remote-1st-generation": appleRemote,
  "siri-remote-1st-generation": siriRemote1,
  "siri-remote-2nd-generation": siriRemote2,
};
