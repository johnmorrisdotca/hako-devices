// Two Game & Watch shapes of their own, and the yellow promotional one. The crystal screens: a thin clear slab with a coloured plate inside it and a screen one could see through. The Micro Vs. System: a rounded case
// whose top half stands up, with a round controller for each of two players lying under it. Both are placed from photographs of the front; thicknesses, the backs and the controllers are estimates.
import type { Making } from "../doors.ts";
import { doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { atHeight, circle, facing, inset, type Piece, place, type Point, pushed, rod, roundRect, sheet, skin, solid } from "../solid.ts";
import { dpad } from "./controllers.ts";
import { badge, label } from "./game-and-watch-words.ts";

type At = ReturnType<typeof place>;
const word = (at: At, text: string, high: number, mat: Material = "plastic-white"): Piece[] => label(mat, text, high, at);
const press = (name: string, travel = 0.6) => ({ weight: 0.7, group: "buttons", press: { names: [name], travel } });

const [W, D, H] = [122, 47, 9];

const crystal = (face: Material, name: string): Making => () => {
  const on = (x: number, z: number, up = 0) => facing.top(x, 7 + up, z);
  const plan = roundRect(W, D, 2, 4);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  const small = (x: number, z: number, key: string, r = 2.4): Piece[] => [
    sheet("steel", circle(r + 0.7, 18), on(x, z, 0.75), { weight: 0.3 }),
    pushed("console-silver", circle(r, 18), H - 6.4, 0.5, on(x, z, 0.7), press(key)),
  ];
  const pieces: Piece[] = [
    // the foot is white, and a clear slab under the plate shows round its edge
    solid("console-white", skin([ring(0, 1), ring(0.8, 0.2), ring(2.8, 0), ring(3, 0.6)], 40), place(), { weight: 1.4 }),
    solid("clear-acrylic", skin([ring(3, 0.4), ring(3.4, 0), ring(5.6, 0), ring(6, 0.5)], 40), place(), { weight: 0.9 }),
    pushed(face, roundRect(W - 4, D - 3, 1.2, 2), 1.7, 0.3, facing.top(0, 6, 0), { weight: 0.9 }),
    // the screen in its silver frame
    sheet("console-silver", roundRect(57, 40, 2.4, 3), on(-1, 0, 0.75), { weight: 0.9 }),
    sheet("black-glass", roundRect(50, 29, 1, 2), on(-1, 0, 0.8), { weight: 0.7, tint: true }),
    ...word(on(-1, -17.2, 0.86), "CRYSTAL SCREEN", 2.1, "plastic-black"),
    ...word(on(-1, 17.4, 0.86), "Nintendo", 2.3, "plastic-black"),
    // alarm and reset, then the two mode keys
    ...[-47, -41].flatMap((x) => [sheet("plastic-white", circle(2.2, 18), on(x, -16, 0.8), { holes: [circle(1.3, 14)], weight: 0.3 })]),
    ...small(-47, -8.5, "time", 1.7),
    ...small(-41, -8.5, "game-a", 1.7),
    ...small(-44, 1, "up"),
    ...small(-50, 6.5, "left"),
    ...small(-38, 6.5, "right"),
    ...small(-44, 12, "down"),
    ...small(44, 11, "jump", 3.2),
    ...word(on(44, 19, 0.85), "JUMP", 1.9),
    ...badge(on(44, -15, 0.86), 8.5),
    ...word(on(44, -4, 0.85), name, name.length > 8 ? 2 : 3),
    ...([["ACL", -50, -16], ["ALARM", -36.5, -16], ["TIME", -52.5, -8.5], ["GAME", -35.5, -8.5], ["UP", -44, -2.5], ["LEFT", -52, 11], ["RIGHT", -36, 11], ["DOWN", -44, 16.5]] as const).flatMap(([text, x, z]) => word(on(x, z, 0.85), text, 1.4)),
    // the battery door underneath
    sheet("hole", roundRect(30, 18, 1.6, 2), facing.bottom(30, 0, 0), { holes: [roundRect(29, 17, 1.2, 2)], weight: 0.4 }),
  ];
  return { pieces };
};

/** The promotional Super Mario Bros. of 1987: a squarish yellow case, the screen over a white plate with the keys. Its size is an estimate from the photograph. */
const promo: Making = () => {
  const on = (x: number, z: number, up = 0) => facing.top(x, 12 + up, z);
  const plan = roundRect(90, 93, 7, 6);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  const dark = (x: number, z: number, text: string, high = 2) => word(on(x, z, 0.9), text, high, "plastic-black");
  const pill = (x: number, key: string): Piece => pushed("console-silver", roundRect(6.6, 3.6, 1.7, 5), 1, 0.4, on(x, 14.5, 0.8), press(key));
  const dot = (x: number): Piece => sheet("plastic-black", circle(0.8, 12), on(x, 14.5, 0.9), { weight: 0.3 });
  const pieces: Piece[] = [
    solid("promo-amber", skin([ring(0, 1.4), ring(1, 0.3), ring(2.4, 0), ring(9.6, 0), ring(11.4, 0.8), ring(12, 1.8)], 48), place(), { weight: 1.6 }),
    sheet("black-glass", roundRect(60, 40, 2.4, 3), on(0, -19, 0.05), { weight: 0.9 }),
    sheet("phone-lcd", roundRect(52, 33, 1.2, 2), on(0, -19, 0.1), { weight: 0.7, tint: true }),
    sheet("plastic-white", roundRect(80, 32, 3, 3), on(0, 24, 0.6), { weight: 0.7 }),
    ...dpad("button-magenta", 17, 5.2, 1.4, on(-27, 24, 0.8), { gap: 0.6, travel: 0.6 }),
    pushed("button-magenta", circle(5, 28), 1.6, 0.6, on(28, 24, 0.8), press("jump")),
    pill(-13, "game-a"), pill(-2.5, "time"), dot(7), dot(15),
    ...dark(-13, 19, "GAME", 1.6), ...dark(-2.5, 19, "TIME", 1.6), ...dark(7, 19, "ALARM", 1.6), ...dark(15, 19, "ACL", 1.6),
    ...dark(-27, 36.5, "CONTROLLER"), ...dark(28, 33, "JUMP"), ...dark(1, 30, "SUPER MARIO BROS.", 2.3), ...dark(27, 38, "NINTENDO"),
  ];
  return { pieces };
};

const [MW, MD] = [148, 74];
const capsule = (by: number): Point[] => inset(roundRect(MW, MD, MD / 2 - 1, 10), by);

/** A round controller, lying in its well: a cross and one key. */
function controller(x: number, face: Material): Piece[] {
  const at = (u: number, v: number, up = 0) => facing.top(x + u, 11.4 + up, -v);
  return [
    pushed("console-cream", circle(25, 40), 3.4, 1, facing.top(x, 8, 0), { weight: 1 }),
    sheet(face, circle(20, 36), at(0, 0, 0.05), { weight: 0.5 }),
    ...dpad("plastic-white", 11, 3.6, 1.6, at(-9, 0), { gap: 0.4, travel: 0.6 }),
    pushed("plastic-white", circle(3.6, 24), 1.5, 0.5, at(9, 0), press(x < 0 ? "jump-left" : "jump-right", 0.5)),
    ...word(at(0, -13, 0.08), x < 0 ? "CONTROLLER 1" : "CONTROLLER 2", 2),
    ...word(at(9, -6.5, 0.08), "JUMP", 1.6),
    rod("plastic-black", 0.9, 14, place(x, 9.6, -30, 90, 0, 0), { weight: 0.4 }, 10),
  ];
}

const microVs = (key: string, face: Material, name: string): Making => (_lay, state) => {
  const ring = (y: number, by: number) => atHeight(capsule(by), y);
  const base: Piece[] = [
    solid("console-cream", skin([ring(0, 2), ring(0.8, 0.8), ring(2.6, 0), ring(8, 0), ring(8.2, 0.8)], 40), place(), { weight: 1.6 }),
    sheet("hole", capsule(4), facing.top(0, 8.25, 0), { weight: 0.4 }),
    ...controller(-37, face),
    ...controller(37, face),
    sheet("plastic-white", roundRect(34, 12, 1, 2), facing.bottom(0, 0, 8), { weight: 0.5 }),
  ];
  const top = (u: number, v: number, up = 0) => facing.top(u, 26 + up, -v);
  const half = MW / 2;
  // the coloured ends of the face, each following the capsule's round
  const end = (s: number): Point[] => {
    const arc = capsule(3.4).filter(([x]) => x * s > 47);
    const sorted = arc.sort((a, b) => Math.atan2(a[1], a[0] * s - 30) - Math.atan2(b[1], b[0] * s - 30));
    const out: Point[] = [[47 * s, -(MD / 2 - 3.4)], ...sorted, [47 * s, MD / 2 - 3.4]];
    return s > 0 ? out : out.reverse();
  };
  const lid: Piece[] = [
    solid("console-cream", skin([ring(15, 0.8), ring(15.8, 0), ring(23.6, 0), ring(25.4, 1.2), ring(26, 2.6)], 40), place(), { weight: 1.6 }),
    ...[-1, 1].map((s) => sheet(face, end(s), top(0, 0, 0.06), { weight: 0.5 })),
    pushed("console-cream", roundRect(96, 44, 7, 6), 0.8, 0.4, top(0, 9), { weight: 1 }),
    sheet("phone-lcd", roundRect(84, 32, 2.4, 3), top(0, 9, 0.9), { weight: 0.8, tint: true }),
    sheet("steel", [[-9, -8], [9, -8], [14, 7], [-14, 7]], top(0, -23, 0.1), { weight: 0.6 }),
    ...word(top(0, -23, 0.14), "Nintendo", 2.6, "plastic-black"),
    ...[-37, 37].map((u) => sheet("console-silver", roundRect(34, 7, 3, 4), top(u, -24, 0.1), { weight: 0.5 })),
    ...word(top(-37, -24, 0.14), name, name.length > 11 ? 2.4 : 3, "console-scarlet"),
    ...word(top(37, -24, 0.14), "MICRO VS. SYSTEM", 2.2, "plastic-black"),
    ...["GAME A", "GAME B", "TIME"].flatMap((text, i) => word(top(half - 14, 9.5 - i * 8, 0.14), text, 1.3, "plastic-black")),
    ...(["game-a", "game-b", "time"] as const).map((mode, i) => pushed("console-silver", roundRect(7, 4, 2, 5), 1.4, 0.5, top(half - 14, 13 - i * 8), press(mode))),
    // the hinge at the back
    ...[-22, 22].map((x) => rod("console-cream", 3.2, 24, place(x, 11.6, -MD / 2 + 1, 0, 0, 90), { weight: 0.7 }, 18)),
  ];
  if (!opens(state, "lid")) return { pieces: [...base, ...lid] };
  return { pieces: base, doors: [doorOf(key, "lid", state, { pieces: lid })] };
};

export const CRYSTAL_GADGETS: Readonly<Record<string, Making>> = {
  "game-and-watch-balloon-fight-bf-803": crystal("crystal-teal", "BALLOON FIGHT"),
  "game-and-watch-climber-dr-802": crystal("crystal-coral", "CLIMBER"),
  "game-and-watch-super-mario-bros-ym-801": crystal("crystal-azure", "SUPER MARIO BROS."),
  "game-and-watch-super-mario-bros-ym-901-s": promo,
  "game-and-watch-donkey-kong-3-ak-302": microVs("game-and-watch-donkey-kong-3-ak-302", "crystal-teal", "DONKEY KONG 3"),
  "game-and-watch-donkey-kong-hockey-hk-303": microVs("game-and-watch-donkey-kong-hockey-hk-303", "console-blue", "DONKEY KONG HOCKEY"),
  "game-and-watch-boxing-bx-301": microVs("game-and-watch-boxing-bx-301", "console-scarlet", "PUNCH-OUT!!"),
};
