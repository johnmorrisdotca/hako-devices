// The Game & Watch multi screens, built from a row (gw-rows.ts): two halves on a hinge, a screen in each. One kind has a screen above the other, the other two side by side. The lid opens flat.
// Lying on the table, shut. Places measured from a straight photograph of an open Green House and, for the side by side ones, of Mario Bros beside a ruler; the underside of the first from photographs of Donkey Kong.
import { type Mark, type Multi, MULTIS, type Side, SIDES } from "../../gw-rows.ts";
import type { Making } from "../doors.ts";
import { doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { atHeight, bar, circle, facing, type Gadget, inset, type Piece, pushed, rod, place, roundRect, sheet, skin, solid } from "../solid.ts";
import { dpad } from "./controllers.ts";
import { badge, gameName, label } from "./game-and-watch-words.ts";
import { markShape } from "./game-and-watch.ts";

const [W, D] = [115, 75];
/** The top of the half with the keys, the underside of the lid and its top; the play face starts `BACK` behind the middle, past the hinge. */
const [TOP, UNDER, ROOF] = [12, 12.6, 25];
const [BACK, FRONT] = [-31.5, 37.5];

/** On the half with the keys: across, and from the hinge towards the player. */
const base = (u: number, d: number, out = 0) => facing.top(u, TOP + out, BACK + d);
/** Inside the lid as it lies shut: across, and from the hinge towards the lid's free edge. */
const lid = (u: number, e: number, out = 0) => facing.bottom(u, UNDER - out, BACK + e);
const word = (at: ReturnType<typeof base>, text: string, high = 1.9, mat: Material = "plastic-black"): Piece[] => label(mat, text, high, at);

/** The name in a pale pill is printed in the case's colour. */
const titleInk = (shell: Material): Material => (shell === "shell-mint" ? "console-scarlet" : shell === "console-green" ? "console-blue" : shell);

function screen(at: (out: number) => ReturnType<typeof base>, frame: Material, art: readonly Mark[], v: number): Piece[] {
  return [
    pushed(frame, roundRect(58, 38, 1.6, 3), 0.5, 0.25, at(0), { weight: 1 }),
    sheet("lcd-grey", roundRect(53, 33, 0.8, 2), at(0.55), { weight: 0.8 }),
    ...art.map((mark, i) => sheet(mark[1], markShape(mark), at(0.6 + i * 0.004).multiply(place(mark[2], mark[3] * v)), { weight: 0.2 })),
  ];
}

function keys(multi: Multi): Piece[] {
  const press = (name: string) => ({ weight: 0.8, group: "buttons", press: { names: [name], travel: 0.8 } });
  const other = multi.other ?? multi.button;
  const round = (name: string, u: number, text: string): Piece[] => [
    sheet("hole", circle(5.3, 36), base(u, 46, 0.12), { weight: 0.4 }),
    pushed(other, circle(4.8, 36), 2.2, 0.8, base(u, 46), press(name)),
    ...word(base(u, 56, 0.12), text),
  ];
  // a rocker of two keys standing up or lying down, its ends named beside it
  const rocker = (u: number, lies: boolean, names: readonly [string, string]): Piece[] => [
    sheet("hole", lies ? roundRect(18.4, 8, 1.4, 3) : roundRect(8, 18.4, 1.4, 3), base(u, 46, 0.12), { weight: 0.4 }),
    ...[-1, 1].flatMap((s, i): Piece[] => [
      pushed(multi.button, lies ? roundRect(8.6, 6.8, 1, 2) : roundRect(6.8, 8.6, 1, 2), 2.2, 0.8, base(u + (lies ? s * 4.4 : 0), 46 + (lies ? 0 : s * 4.4)), press(names[i])),
      ...word(base(u + (lies ? s * 7 : 0), lies ? 54 : 46 + s * 12.5, 0.12), names[i].toUpperCase(), 1.8),
    ]),
  ];
  // two round keys on each side, a word over the upper one and under the lower one
  const four = (): Piece[] => (multi.words ?? []).flatMap((text, i): Piece[] => {
    const [u, d] = [i < 2 ? -42 : 42, i % 2 ? 56 : 46];
    return [
      sheet("hole", circle(4.3, 28), base(u, d, 0.12), { weight: 0.4 }),
      pushed(multi.button, circle(3.8, 28), 2.2, 0.8, base(u, d), press(["double-down", "hit", "enter", "stand"][i])),
      ...word(base(u, i % 2 ? d + 7 : d - 7, 0.12), text, text.length > 6 ? 1.35 : 1.7),
    ];
  });
  const set = (): Piece[] => {
    if (multi.keys === "rockers") return [...rocker(-42, false, ["up", "down"]), ...rocker(42, true, ["left", "right"])];
    if (multi.keys === "four") return four();
    if (multi.keys === "pair") return [...round("left", -42, "LEFT"), ...round("right", 42, "RIGHT")];
    const action = multi.action ?? "JUMP";
    return [...dpad(multi.button, 15, 5, 2.2, base(-42, 46), { gap: 0.6, travel: 0.8 }), ...word(base(-42, 57.5, 0.12), "CONTROLLER", 1.6), ...(action ? round("jump", 42, action) : [])];
  };
  return [
    ...set(),
    ...(multi.start ? [sheet("plastic-black", roundRect(9, 3.2, 0.6, 2), base(42, 36, 0.12), { holes: [roundRect(8.4, 2.6, 0.4, 2)], weight: 0 }), ...word(base(42, 36, 0.14), "START", 1.5)] : []),
    ...(["game-a", "game-b", "time"] as const).flatMap((name, i): Piece[] => {
      const d = [8.5, 16.5, 24.5][i];
      return [
        sheet("hole", roundRect(7, 4.6, 2.3, 6), base(41, d, 0.12), { weight: 0.3 }),
        pushed(other, roundRect(6.2, 3.8, 1.9, 6), 1.3, 0.5, base(41, d), press(name)),
        ...word(base(41, d + 4.1, 0.12), ["GAME A", "GAME B", "TIME"][i], 1.5),
      ];
    }),
    ...[8.5, 16.5].map((d) => sheet("steel", circle(1, 14), base(50, d, 0.12), { weight: 0.3 })),
    ...["ALARM", "ACL"].flatMap((text, i) => word(base(50, 11.8 + i * 8, 0.12), text, 1.1)),
  ];
}

/** The half with the keys, its hinge and its underside. */
function lower(multi: Multi): Piece[] {
  const plan = roundRect(W, D, 3, 4);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  return [
    solid(multi.shell, skin([ring(0, 1.6), ring(0.6, 0.6), ring(2, 0), ring(TOP - 0.6, 0), ring(TOP, 0.6)], 40), place(), { weight: 1.7 }),
    sheet(multi.face, roundRect(112, 68, 2, 3), base(0, 34.5, 0.04), { weight: 0.5, lift: 0.02 }),
    ...[-1, 1].flatMap((s) => [
      sheet(multi.upper, [[-12, -18], [12, -12], [12, 18], [-12, 18]].map(([x, y]): [number, number] => [x * s, y]).sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])), base(s * 42.5, 21, 0.08), { weight: 0.5, lift: 0.02 }),
      sheet(multi.keyPlate, s < 0 ? [[-12, -13], [12, -7], [12, 13], [-12, 13]] : [[-12, -7], [12, -13], [12, 13], [-12, 13]], base(s * 42.5, 52.5, 0.08), { weight: 0.5, lift: 0.02 }),
    ]),
    ...screen((out) => base(0, 30.5, out), multi.face, multi.lower, 1),
    // the name plate under the screen, without its word
    sheet(multi.pill, roundRect(28, 6, 3, 6), base(0, 57.5, 0.1), { weight: 0.5 }),
    ...word(base(0, 57.5, 0.16), "Nintendo", 3, ["plastic-white", "console-cream", "console-silver"].includes(multi.pill) ? "plastic-black" : "plastic-white"),
    ...badge(base(-42, 11.5, 0.12), 11.5),
    ...keys(multi),
    // the hinge: a barrel at each end and the ribbed spring cover between them
    ...[-1, 1].map((s) => rod(multi.shell, 3.1, 24, place(s * 45, TOP + 0.3, -34.4, 0, 0, 90), { weight: 0.8 }, 24)),
    rod("console-silver", 2.2, 62, place(0, TOP, -34.4, 0, 0, 90), { weight: 0.6 }, 18),
    ...Array.from({ length: 26 }, (_, i) => rod("plastic-grey", 2.35, 0.8, place(-30 + i * 2.4, TOP, -34.4, 0, 0, 90), { weight: 0, only: "mesh" }, 14)),
    // the catch at the front
    bar(multi.shell, 14, 3, 1.6, 0.5, place(0, TOP - 2.4, FRONT + 0.3), { weight: 0.5 }),
    // underneath: six screws, the printed label, the number's window and the battery door at a corner
    ...[[-45, -28], [0, -28], [45, -28], [-45, 28], [0, 28], [45, 28]].flatMap(([x, z]) => [sheet("hole", circle(2.2, 16), facing.bottom(x, 0, z), { weight: 0.5 }), sheet("steel", circle(1.5, 14), facing.bottom(x, -0.15, z), { weight: 0 })]),
    ...[0, 1, 2, 3, 4].map((i) => sheet("plastic-grey", roundRect(34 - (i % 2) * 8, 1.1, 0.3, 1), facing.bottom(-12, 0, -18 + i * 3), { weight: 0 })),
    sheet("plastic-white", roundRect(20, 4.6, 0.4, 1), facing.bottom(2, 0, 2), { weight: 0.5 }),
    sheet("hole", roundRect(14, 26, 1, 2), facing.bottom(47, 0, -18), { holes: [roundRect(13, 25, 0.8, 2)], weight: 0.5 }),
  ];
}

/** The lid as it lies shut: its metal face on top, and inside the other screen with its name and screws. */
function upper(multi: Multi): Piece[] {
  const plan = roundRect(W, FRONT - BACK, 3, 4).map(([x, y]): [number, number] => [x, y - (FRONT + BACK) / 2]);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  const top = (u: number, z: number, out = 0) => facing.top(u, ROOF + out, z);
  return [
    solid(multi.shell, skin([ring(UNDER, 0.6), ring(UNDER + 0.6, 0), ring(ROOF - 2.4, 0), ring(ROOF - 0.5, 1.4), ring(ROOF, 2.4)], 40), place(), { weight: 1.7 }),
    bar(multi.shell, 14, 3.6, 2.4, 0.6, place(0, UNDER + 2.6, FRONT + 0.2), { weight: 0.5 }),
    sheet(multi.plate, roundRect(108, 62, 1.6, 3), top(0, 3, 0.05), { weight: 0.8, lift: 0.02 }),
    ...[-13, 3, 19].map((z) => bar(multi.plate, 108, 0.5, 3.4, 0.2, place(0, ROOF + 0.2, z), { weight: 0.4 })),
    // the game's name in its pill, the maker's corner and the screen's kind along the foot
    sheet("plastic-black", roundRect(40, 8, 4, 8), top(6, -4, 0.55), { weight: 0.5 }),
    ...word(top(6, -4, 0.62), multi.title ?? gameName(multi.key), gameName(multi.key).length > 11 ? 3.2 : 4.2, "plastic-white"),
    ...badge(top(-45, -20, 0.55), 11.5),
    ...word(top(-45, -12.5, 0.6), "Nintendo", 2.2),
    ...word(top(32, 25, 0.62), "MULTI SCREEN", 2),
    sheet("plastic-black", roundRect(66, 0.5, 0.2, 1), top(-19, 25, 0.55), { weight: 0 }),
    sheet("plastic-black", roundRect(26, 5, 2.5, 6), top(32, 25, 0.55), { holes: [roundRect(25, 4.2, 2.1, 6)], weight: 0.4 }),
    ...multi.cover.map((mark, i) => sheet(mark[1], markShape(mark), top(mark[2] - 6, 12 - mark[3], 0.62 + i * 0.01), { weight: 0.3 })),
    // inside
    sheet(multi.face, roundRect(111, 65, 1.6, 3), lid(0, 34.5, 0.04), { weight: 0.5, lift: 0.02 }),
    ...[-1, 1].flatMap((s) => [
      pushed(multi.face, roundRect(17, 60, 1, 2), 0.5, 0.25, lid(s * 44, 34.5), { weight: 0.6 }),
      sheet(multi.face, roundRect(16, 28, 0.6, 2), lid(s * 44, 22, 0.56), { weight: 0.4, lift: 0.02 }),
      ...[[25, 59], [40, 13]].flatMap(([u, e]) => [sheet("hole", circle(2.4, 18), lid(s * u, e, 0.62), { weight: 0.5 }), sheet("steel", circle(1.7, 14), lid(s * u, e, 0.66), { weight: 0 }), sheet("hole", roundRect(2.4, 0.5, 0.2, 1), lid(s * u, e, 0.7), { weight: 0, only: "mesh" })]),
    ]),
    ...screen((out) => lid(0, 34, out), multi.face, multi.upper2, 1),
    sheet(multi.pill, roundRect(29, 6, 3, 6), lid(0, 60.5, 0.1), { weight: 0.5 }),
    ...word(lid(0, 60.5, 0.16), multi.title ?? gameName(multi.key), gameName(multi.key).length > 9 ? 2.4 : 3.2, ["plastic-white", "console-cream", "console-silver"].includes(multi.pill) ? titleInk(multi.shell) : "plastic-white"),
  ];
}

const multiBody = (multi: Multi): Making => (_lay, state) => {
  const pieces = lower(multi);
  const cover = upper(multi);
  const prints: Gadget["prints"] = [{ id: "back", at: [0, -0.3, 14], turn: [90, 0, 0], w: 40, h: 8 }];
  if (!opens(state, "lid")) return { pieces: [...pieces, ...cover], prints };
  return { pieces, prints, doors: [doorOf(multi.key, "lid", state, { pieces: cover })] };
};

/** Inside the lid of a side by side one as it lies shut, placed where it shows when open: across and towards the player. */
const folded = (x: number, z: number, out = 0) => facing.bottom(-85 - x, 13 - out, z).multiply(place(0, 0, 0, 0, 0, 180));

/** One half's face: its screen at the back and the coloured strip its keys stand in. */
function half(side: Side, at: (x: number, z: number, out?: number) => ReturnType<typeof base>, x: number, art: readonly Mark[]): Piece[] {
  return [
    sheet(side.face, roundRect(79, 89, 2, 3), at(x, 0, 0.04), { weight: 0.5, lift: 0.02 }),
    pushed(side.face, roundRect(58, 40, 1.6, 3), 0.5, 0.25, at(x, -13.5), { weight: 1 }),
    sheet("lcd-grey", roundRect(52, 34, 0.8, 2), at(x, -13.5, 0.55), { weight: 0.8 }),
    ...art.map((mark, i) => sheet(mark[1], markShape(mark), at(x + mark[2], -13.5 - mark[3], 0.6 + i * 0.004), { weight: 0.2 })),
    sheet(side.panel, roundRect(79, 33, 2, 3), at(x, 27.5, 0.08), { weight: 0.5, lift: 0.02 }),
  ];
}

/** A rocker of two keys, up and down, with its arrows beside it. */
function rocker(side: Side, at: (x: number, z: number, out?: number) => ReturnType<typeof base>, x: number, arrows: number, hand: "left" | "right"): Piece[] {
  return [
    sheet("hole", roundRect(8, 18, 1.4, 3), at(x, 26, 0.12), { weight: 0.4 }),
    ...[-1, 1].flatMap((s): Piece[] => {
      const name = `${s < 0 ? "up" : "down"}-${hand}`;
      return [
        pushed(side.button, roundRect(6.8, 8, 1, 2), 2.2, 0.8, at(x, 26 + s * 4.1), { weight: 0.8, group: "buttons", press: { names: [name], travel: 0.8 } }),
        sheet("plastic-white", [[-2, -1.6], [2, -1.6], [0, 1.6]], at(arrows, 26 + s * 5.5, 0.14).multiply(place(0, 0, 0, 0, 0, s < 0 ? 0 : 180)), { weight: 0 }),
      ];
    }),
  ];
}

/** One round key with its word beside it. */
function single(side: Side, at: (x: number, z: number, out?: number) => ReturnType<typeof base>, x: number, beside: number, name: "left" | "right"): Piece[] {
  return [
    sheet("plastic-white", circle(5.2, 32), at(x, 25.5, 0.1), { weight: 0.5 }),
    sheet("hole", circle(4.5, 32), at(x, 25.5, 0.14), { weight: 0 }),
    pushed(side.button, circle(4.2, 32), 2, 0.7, at(x, 25.5), { weight: 0.8, group: "buttons", press: { names: [name], travel: 0.8 } }),
    ...word(at(beside, 25.5, 0.14), side.pad ?? name.toUpperCase(), 2.6),
  ];
}

/** The keys of the left half, which lies in the lid while it is shut. */
function leftKeys(side: Side): Piece[] {
  if (side.pad) return [...dpad(side.button, 13, 4.4, 2, folded(-103.5, 25.5), { gap: 0.6, travel: 0.8 }), ...word(folded(-103.5, 36, 0.14), "CONTROLLER", 1.6)];
  return side.round ? single(side, folded, -103.5, -93, "left") : rocker(side, folded, -109, -101, "left");
}

const sideBody = (side: Side): Making => (_lay, state) => {
  const plan = (x0: number) => roundRect(88 - (x0 + 44), 95, 3, 4).map(([x, y]): [number, number] => [x + (x0 + 44) / 2, y]);
  const ring = (points: readonly [number, number][], y: number, by: number) => atHeight(inset(points, by), y);
  const right = (x: number, z: number, out = 0) => facing.top(x, 12.5 + out, z);
  const [whole, over] = [plan(-44), plan(-41)];
  const pieces: Piece[] = [
    solid(side.shell, skin([ring(whole, 0, 1.6), ring(whole, 0.6, 0.6), ring(whole, 2, 0), ring(whole, 11.9, 0), ring(whole, 12.5, 0.6)], 40), place(), { weight: 1.7 }),
    ...half(side, right, 1.5, side.right),
    ...(["game-a", "game-b", "time"] as const).flatMap((name, i): Piece[] => {
      const x = [-26, -17, -8][i];
      return [
        sheet("hole", roundRect(5, 7, 2.5, 6), right(x, 19, 0.12), { weight: 0.3 }),
        pushed("plastic-black", roundRect(4.2, 6.2, 2.1, 6), 1.3, 0.5, right(x, 19), { weight: 0.8, group: "buttons", press: { names: [name], travel: 0.8 } }),
        ...word(right(x, 26.5, 0.14), ["GAME A", "GAME B", "TIME"][i], 1.55),
      ];
    }),
    ...(side.round || side.pad ? single(side, right, 11.5, 23, "right") : rocker(side, right, 14, 22, "right")),
    ...badge(right(-28, 37, 0.14), 10),
    ...word(right(-13, 37, 0.14), "Nintendo", 2.8),
    ...(side.key.includes("mario-bros") ? word(right(29, 35, 0.14), "MARIO", 2.4) : []),
    // the hinge's two barrels
    ...[-1, 1].map((s) => rod(side.shell, 2.6, 22, place(-42.5, 12.6, s * 34, 90, 0, 0), { weight: 0.8 }, 20)),
    bar(side.shell, 1.6, 3, 14, 0.5, place(44.3, 10, 0), { weight: 0.5 }),
    ...[[-35, -40], [36, -40], [-35, 20], [36, 32]].flatMap(([x, z]) => [sheet("hole", circle(2.2, 16), facing.bottom(x, 0, z), { weight: 0.5 }), sheet("steel", circle(1.5, 14), facing.bottom(x, -0.15, z), { weight: 0 })]),
    sheet("plastic-white", roundRect(36, 15, 0.6, 1), facing.bottom(0, 0, -21), { weight: 0.5 }),
    ...[0, 1, 2, 3].map((i) => sheet("plastic-grey", roundRect(30 - (i % 2) * 6, 1.1, 0.3, 1), facing.bottom(0, -0.1, -25.5 + i * 3), { weight: 0 })),
    sheet("hole", roundRect(32, 15, 1, 2), facing.bottom(-4, 0, 37), { holes: [roundRect(31, 14, 0.8, 2)], weight: 0.5 }),
  ];
  const top = (x: number, z: number, out = 0) => facing.top(x, 26 + out, z);
  const cover: Piece[] = [
    solid(side.shell, skin([ring(over, 13, 0.6), ring(over, 13.6, 0), ring(over, 23.6, 0), ring(over, 25.5, 1.4), ring(over, 26, 2.4)], 40), place(), { weight: 1.7 }),
    sheet(side.plate, roundRect(76, 84, 1.6, 3), top(1.5, 0, 0.05), { weight: 0.8, lift: 0.02 }),
    sheet("plastic-white", roundRect(48, 26, 3, 6), top(1.5, -8, 0.55), { weight: 0.5 }),
    ...side.cover.map((mark, i) => sheet(mark[1], markShape(mark), top(1.5 + mark[2], -8 - mark[3], 0.62 + i * 0.01), { weight: 0.3 })),
    ...badge(top(-28, -34, 0.55), 10),
    ...word(top(1.5, 23, 0.6), gameName(side.key), 5),
    ...word(top(24, 36, 0.66), "MULTI SCREEN", 1.9),
    sheet("plastic-black", roundRect(76, 0.5, 0.2, 1), top(1.5, 36, 0.55), { weight: 0 }),
    sheet("plastic-black", roundRect(24, 4.4, 2.2, 6), top(24, 36, 0.6), { holes: [roundRect(23, 3.6, 1.8, 6)], weight: 0.4 }),
    ...half(side, folded, -86.5, side.left),
    ...leftKeys(side),
    ...(side.key.includes("mario-bros") ? word(folded(-99, 40, 0.14), "LUIGI", 2.4) : []),
    ...word(folded(-78, 39, 0.14), gameName(side.key), 3.4),
    ...["ACL", "ALARM"].flatMap((text, i) => word(folded(-80 + i * 7, 22.5, 0.14), text, 1.2)),
    ...[-80, -73].map((x) => sheet("steel", circle(1, 14), folded(x, 19, 0.12), { weight: 0.3 })),
  ];
  const prints: Gadget["prints"] = [{ id: "back", at: [0, -0.3, 12], turn: [90, 0, 0], w: 40, h: 8 }];
  if (!opens(state, "lid")) return { pieces: [...pieces, ...cover], prints };
  return { pieces, prints, doors: [doorOf(side.key, "lid", state, { pieces: cover })] };
};

export const SIDE_GADGETS: Readonly<Record<string, Making>> = Object.fromEntries(SIDES.map((side) => [side.key, sideBody(side)]));
export const MULTI_GADGETS: Readonly<Record<string, Making>> = Object.fromEntries(MULTIS.map((multi) => [multi.key, multiBody(multi)]));
