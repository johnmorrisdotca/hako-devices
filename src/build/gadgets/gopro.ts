// The GoPro body of the HERO9, 10, 11, 12 and 13 Black, 71.8 by 33.6 by 50.8 mm: a colour screen beside a square lens cover in front, a large screen behind, a red-ringed shutter on top, the mode key on the right side and the battery door on the left.
// Outlines follow straight photographs of a HERO9 (front, back, both sides, top) and of an open HERO10. The door's swing and the key travel are estimates. No maker's logo, name or model number is drawn.
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { boxMark, detail, fine, gridOf, hatch, holes, lensAt, loadPack, main, packOf, powerSign, ring, screenOff, squareKey } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { letter } from "./controllers.ts";
import { body } from "./pocket-parts.ts";

const [W, H, R] = [71.8, 50.8, 4.3];
const [BACK, FRONT] = [-16.8, 11.8];
/** Where the middle band begins and ends between the two plates. */
const [Z1, Z2] = [-13.8, 6.1];
/** The left of the middle band, the floor and roof of the battery's room, and how deep it reaches. */
const [LEFT, LOW, TALL, DEEP] = [-31.6, 3, 47.8, 5];
const face = "plastic-charcoal";
const side = "console-ash";

interface Gopro {
  key: string;
  /** The colour of the mark where the maker's name is. */
  mark: Material;
  flecks?: boolean;
  /** The later body: a taller front screen, fins under the lens and three pins underneath. */
  later?: boolean;
}

const outline = plate(-W / 2, 0, W / 2, H, R, 6);
/** The band between the plates, with the room for the battery cut into its left side. */
const band: Point[] = [...plate(LEFT, 0, W / 2, H, [R, R, 0, 0], 6), [LEFT, TALL], [DEEP, TALL], [DEEP, LOW], [LEFT, LOW]];

function shell({ flecks }: Gopro): Piece[] {
  // blue specks moulded into the front, clear of the screen and of the lens cover
  const specks = Array.from({ length: 150 }, (_, i): Point => [-W / 2 + 2 + ((i * 29.7) % (W - 4)), 2 + ((i * 17.3) % (H - 4))])
    .filter(([x, y]) => !(x < 2 && y > 12) && !(x > 1.5 && y > 15.5));
  return [
    body(face, outline, BACK, Z1, { back: 1.6, steps: 3 }, place(), main),
    body(side, band, Z1, Z2, {}, place(), fine),
    body(face, outline, Z2, FRONT, { front: 1.6, steps: 3 }, place(), main),
    ...(flecks ? specks.map(([x, y]) => sheet("switch-turquoise", circle(0.3, 5, x, y), place(0, 0, FRONT), { ...detail, lift: 0.03 })) : []),
    // the walls of the battery's room, the card slot and the USB-C port under the battery
    sheet("case-matte", roundRect(Z2 - Z1, TALL - LOW, 0.5, 1), facing.left(DEEP, (TALL + LOW) / 2, (Z1 + Z2) / 2), { weight: 0.4, lift: 0.02 }),
    sheet("hole", roundRect(9.4, 3.6, 1.6, 3), facing.left(DEEP, 7.4, -6), { weight: 0.4, lift: 0.06 }),
    sheet("steel", roundRect(7.4, 1.1, 0.5, 2), facing.left(DEEP, 7.4, -6), { ...detail, lift: 0.1 }),
    sheet("hole", roundRect(1.4, 6, 0.4, 2), facing.left(DEEP, 7.6, 3), { weight: 0.3, lift: 0.06 }),
    // microphone holes: a small one on top
    ...holes(facing.top(1.5, H, -2), [[0, 0]], 0.55),
  ];
}

function front({ mark, later }: Gopro): Piece[] {
  const at = place(0, 0, FRONT);
  const [x, y] = [19.6, 33.8];
  const hood = plate(3, 17.2, W / 2, H - 0.3, 7, 6);
  const low = later ? 4.6 : 13.9;
  return [
    ...screenOff(place(-14.7, (45.1 + low) / 2, FRONT), 31.6, 45.1 - low, 4, 1.1),
    boxMark(mark, place(-14.6, later ? 9.4 : 8.6, FRONT + 0.05), 6.6),
    sheet("hole", roundRect(4.4, 1.1, 0.55, 3), place(-14.9, 47.6, FRONT), { weight: 0.3, lift: 0.04 }),
    // the lens cover that screws off, standing proud of the front
    body(face, hood, FRONT, 16.1, { front: 0.9, steps: 3 }, place(), main),
    sheet("matte-black", roundRect(29.4, 29.8, 5, 5), place(x, y, 16.1), { weight: 0.5, lift: 0.03 }),
    sheet(face, roundRect(23.8, 23.8, 2.4, 4), place(x, y, 16.1), { weight: 0.5, lift: 0.08 }),
    ...lensAt(x, y, 16.2, 6, 0.6),
    ...(later
      ? Array.from({ length: 8 }, (_, i) => bar("case-matte", 1.5, 11, 0.7, 0.3, place(8.4 + i * 3.25, 10.4, FRONT + 0.1), fine, 1))
      : holes(at.clone().multiply(place(x, 11.4, 0)), gridOf(3, 3, 2.1), 0.55)),
  ];
}

function rear(): Piece[] {
  return [
    ...screenOff(facing.back(0, 25.9, BACK), 65, 43.2, 4.2, 0.6),
    sheet("lens-grey", circle(0.7, 10, -28.5, 17.6), facing.back(0, 25.9, BACK), { ...detail, lift: 0.14 }),
  ];
}

function keys(): Piece[] {
  // on the top the face's own up is away from the viewer
  const shutter = squareKey("shutter", facing.top(-14.8, H - 0.1, -3.5), 15.8, 15.8, 1.2, { lines: ring(4), thick: 0.5, mat: "button-red" }, "case-matte", 0.7);
  const on = facing.right(W / 2, 23, -4.8);
  const mode = squareKey("mode", on, 11.4, 11.4, 0.7, null);
  const press = { names: ["mode"], travel: 0.5 };
  return [
    ...shutter,
    ...mode,
    strokes("band-grey", powerSign(0, 1.6, 2), 0.42, on, { press, weight: 0 }, 0.73),
    letter("band-grey", "mode", 3, 0.34, on.clone().multiply(place(0, -2.8, 0.7)), { press, step: 1.95 }),
    // the little lower panel under the mode key
    sheet("matt-black", roundRect(18.6, 9, 0.8, 2), facing.right(W / 2, 9.1, -4.7), { weight: 0.55, lift: 0.04 }),
  ];
}

/** The two fingers that fold into the bottom, each with its screw hole, and the later body's pins. */
function foot({ later }: Gopro): Piece[] {
  const at = facing.bottom(0, 0, -3);
  return [
    sheet("hole", roundRect(44, 12.4, 6.2, 8), at, { ...detail, lift: 0.04 }),
    ...[-1, 1].flatMap((s) => [
      sheet(side, roundRect(19, 9.6, 4.8, 8), at.clone().multiply(place(s * 11.5, 0, 0)), { ...detail, lift: 0.09 }),
      sheet("hole", circle(2.5, 16, s * 16, 0), at, { ...detail, lift: 0.14 }),
    ]),
    sheet(side, [[-2.6, -1.4], [-1.2, -1.4], [-1.2, -5], [1.6, -5], [1.6, -1.4], [3, -1.4], [3, 1.6], [1.2, 1.6], [1.2, 5], [-1.6, 5], [-1.6, 1.6], [-2.6, 1.6]], at, { ...detail, lift: 0.12 }),
    ...(later ? [-4, 0, 4].map((x) => sheet("pad-gold", circle(1.1, 10, x, -9), at, { ...detail, lift: 0.06 })) : []),
  ];
}

/** The door over the battery: the left side from the top edge to the bottom one, with its latch low down. */
function door(): Gadget {
  const x = -W / 2;
  const corner = (cy: number, from: number): Point[] => Array.from({ length: 7 }, (_, k): Point => {
    const a = ((from + (90 * k) / 6) * Math.PI) / 180;
    return [x + R + R * Math.cos(a), cy + R * Math.sin(a)];
  });
  const shape: Point[] = [[LEFT, H], ...corner(H - R, 90), ...corner(R, 180), [LEFT, 0], [LEFT, LOW], [x + 1.6, LOW], [x + 1.6, TALL], [LEFT, TALL]];
  const at = facing.left(x, 0, (Z1 + Z2) / 2);
  return { pieces: [
    body(side, shape, Z1 + 0.15, Z2 - 0.15, {}, place(), fine),
    sheet("matt-black", roundRect(18, 34, 1.2, 3), at.clone().multiply(place(0, 28, 0)), { weight: 0.55, lift: 0.05 }),
    bar("case-matte", 1, 3, 17.6, 0.4, place(x + 0.1, 6.6, (Z1 + Z2) / 2), fine, 1),
    sheet("hole", roundRect(18.6, 0.7, 0.3, 1), at.clone().multiply(place(0, 10.4, 0)), { weight: 0.4, lift: 0.04 }),
  ] };
}

function gopro(maker: Gopro) {
  return (_lay?: Lay, state?: DeviceState): Doored => {
    const model: Doored = { pieces: [...shell(maker), ...front(maker), ...rear(), ...keys(), ...foot(maker)] };
    hatch(model, maker.key, state, door(), true);
    const own = HATCHES[maker.key].battery;
    loadPack(model, maker.key, GOPRO_PACKS[own](), state);
    return model;
  };
}

/** The flat batteries, each as it is on its own: the first black, the later long-life ones white. */
export const GOPRO_PACKS: Readonly<Record<string, () => Gadget>> = {
  "gopro-hero9-battery": () => packOf("gopro-hero9-battery", "matt-black", "switch-turquoise"),
  "gopro-enduro-battery": () => packOf("gopro-enduro-battery", "plastic-white", "plastic-grey"),
  "gopro-hero13-battery": () => packOf("gopro-hero13-battery", "plastic-white", "console-night"),
};

export const GOPROS = {
  "gopro-hero9-black": gopro({ key: "gopro-hero9-black", mark: "band-grey" }),
  "gopro-hero10-black": gopro({ key: "gopro-hero10-black", mark: "switch-turquoise" }),
  "gopro-hero11-black": gopro({ key: "gopro-hero11-black", mark: "button-blue" }),
  "gopro-hero12-black": gopro({ key: "gopro-hero12-black", mark: "switch-turquoise", flecks: true }),
  "gopro-hero13-black": gopro({ key: "gopro-hero13-black", mark: "button-blue", later: true }),
  ...GOPRO_PACKS,
};
