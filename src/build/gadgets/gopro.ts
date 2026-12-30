// The GoPro body with folding fingers: the HERO8 Black (66.3 by 28.4 by 48.6 mm) and the HERO9 to 13 Black (71.8 by 33.6 by 50.8 mm). A screen beside a square lens cover in front, a large screen behind, a red-ringed
// shutter on top, the mode key on the right side and the battery door on the left. Outlines follow straight photographs of a HERO9 (front, back, both sides, top), of an open HERO10 and of a HERO8 beside a HERO11.
// The door's swing and the key travel are estimates. No maker's logo, name or model number is drawn.
import { port } from "../ports.ts";
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { DEVICE_WORDS } from "./device-words.ts";
import { printed } from "./printed.ts";
import { boxMark, detail, fine, gridOf, hatch, holes, lensAt, loadPack, main, packOf, powerSign, ring, screenOff, squareKey } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { letter } from "./controllers.ts";
import { body } from "./pocket-parts.ts";

const face = "plastic-charcoal";
const side = "console-ash";

/** The measures of one of the two bodies. */
interface Body {
  w: number;
  h: number;
  /** The back face, the front face, and how far the lens cover stands out. */
  back: number;
  front: number;
  tip: number;
  /** The lens cover and the glass in it, as a box in front, and the lens's middle. */
  hood: readonly [number, number, number, number];
  lens: readonly [number, number];
}
const LATER: Body = { w: 71.8, h: 50.8, back: -16.8, front: 11.8, tip: 16.8, hood: [3, 17.2, 35.9, 50.5], lens: [19.6, 33.8] };
const HERO8: Body = { w: 66.3, h: 48.6, back: -14.2, front: 10.6, tip: 14.2, hood: [-3.5, 14, 30, 46.4], lens: [13.2, 30.2] };

interface Gopro {
  key: string;
  body: Body;
  /** The colour of the mark where the maker's name is. */
  mark: Material;
  /** The front screen as [left, bottom, right, top], and whether it is a small grey status screen. */
  screen: readonly [number, number, number, number];
  status?: boolean;
  /** Where the mark stands, and the middle of the speaker's holes. */
  at: Point;
  flecks?: boolean;
  /** Fins under the lens and three pins underneath, as on the HERO13. */
  fins?: boolean;
}

/** Where the middle band begins and ends between the two plates, and the battery's room in its left side. */
const layers = ({ w, h, back, front }: Body) => ({ z1: back + 3, z2: front - 5.7, left: -w / 2 + 4.3, deep: -w / 2 + 40.9, low: 3, tall: h - 3 });

function shell({ body: b, flecks }: Gopro): Piece[] {
  const { w, h, back, front } = b;
  const { z1, z2, left, deep, low, tall } = layers(b);
  const outline = plate(-w / 2, 0, w / 2, h, 4.3, 6);
  /** The band between the plates, with the room for the battery cut into its left side. */
  const band: Point[] = [...plate(left, 0, w / 2, h, [4.3, 4.3, 0, 0], 6), [left, tall], [deep, tall], [deep, low], [left, low]];
  // blue specks moulded into the front, clear of the screen and of the lens cover
  const specks = Array.from({ length: 150 }, (_, i): Point => [-w / 2 + 2 + ((i * 29.7) % (w - 4)), 2 + ((i * 17.3) % (h - 4))])
    .filter(([x, y]) => !(x < 2 && y > 12) && !(x > 1.5 && y > 15.5));
  const room = facing.left(deep, 0, 0);
  return [
    body(face, outline, back, z1, { back: 1.6, steps: 3 }, place(), main),
    body(side, band, z1, z2, {}, place(), fine),
    body(face, outline, z2, front, { front: 1.6, steps: 3 }, place(), main),
    ...(flecks ? specks.map(([x, y]) => sheet("switch-turquoise", circle(0.3, 5, x, y), place(0, 0, front), { ...detail, lift: 0.03 })) : []),
    // the walls of the battery's room, the card slot and the USB-C port under the battery
    sheet("case-matte", roundRect(z2 - z1, tall - low, 0.5, 1), facing.left(deep, (tall + low) / 2, (z1 + z2) / 2), { weight: 0.4, lift: 0.02 }),
    ...port("usb-c", room.clone().multiply(place((z1 + z2) / 2 - 2, 7.4, 0))),
    sheet("hole", roundRect(1.4, 6, 0.4, 2), room.clone().multiply(place((z1 + z2) / 2 + 7, 7.6, 0)), { weight: 0.3, lift: 0.06 }),
    // a microphone hole on top
    ...holes(facing.top(1.5, h, -2), [[0, 0]], 0.55),
  ];
}

function front({ key, body: b, mark, screen: [x0, y0, x1, y1], status, at: [mx, my], fins }: Gopro): Piece[] {
  const { front: z, tip, hood: [hx0, hy0, hx1, hy1], lens: [x, y] } = b;
  const at = place((x0 + x1) / 2, (y0 + y1) / 2, z);
  const cover = plate(hx0, hy0, hx1, hy1, 7, 6);
  const up = tip - 0.7;
  const [wide, high] = [hx1 - hx0, hy1 - hy0];
  return [
    ...(status
      ? [sheet("hole", roundRect(x1 - x0 + 1.6, y1 - y0 + 1.6, 1.6, 3), at, { weight: 0.5, lift: 0.04 }), sheet("lcd-dark", roundRect(x1 - x0, y1 - y0, 1, 3), at, { weight: 0.3, lift: 0.08 })]
      : screenOff(at, x1 - x0, y1 - y0, 4, 1.1)),
    // where the name is read, its own letters stand in place of the frame
    ...(NAMED.has(key) ? printed("pad-ash", "GoPro", 4.2, place(mx, my, z + 0.15), { wide: 14, weight: 0.16 }) : DEVICE_WORDS[key] ? [] : [boxMark(mark, place(mx, my, z + 0.05), 6.6)]),
    sheet("hole", roundRect(4.4, 1.1, 0.55, 3), place((x0 + x1) / 2, b.h - 3.2, z), { weight: 0.3, lift: 0.04 }),
    // the lens cover that screws off, standing proud of the front
    body(face, cover, z, up, { front: 0.9, steps: 3 }, place(), main),
    sheet("matte-black", roundRect(wide - 3.6, high - 3.5, 5, 5), place((hx0 + hx1) / 2, (hy0 + hy1) / 2, up), { weight: 0.5, lift: 0.03 }),
    sheet(face, roundRect(wide - 9.2, high - 9.5, 2.4, 4), place(x, y, up), { weight: 0.5, lift: 0.08 }),
    ...lensAt(x, y, up + 0.1, 6, 0.6),
    ...(fins
      ? Array.from({ length: 8 }, (_, i) => bar("case-matte", 1.5, 11, 0.7, 0.3, place(8.4 + i * 3.25, 10.4, z + 0.1), fine, 1))
      : holes(place(x, b.w > 70 ? 11.4 : 8, z), gridOf(3, 3, 2.1), 0.55)),
  ];
}

function rear({ body: { w, h, back } }: Gopro): Piece[] {
  const at = facing.back(0, h / 2 + 0.5, back);
  return [
    ...screenOff(at, w - 6.8, h - 7.6, 4.2, 0.6),
    sheet("lens-grey", circle(0.7, 10, 7.4 - w / 2, h / 2 - 7.8), at, { ...detail, lift: 0.14 }),
  ];
}

function keys({ body: { w, h } }: Gopro): Piece[] {
  // on the top the face's own up is away from the viewer
  const shutter = squareKey("shutter", facing.top(-w * 0.2, h - 0.1, -3.5), 15, 15, 1.2, { lines: ring(4), thick: 0.5, mat: "button-red" }, "case-matte", 0.7);
  const on = facing.right(w / 2, h * 0.45, -4.6);
  const press = { names: ["mode"], travel: 0.5 };
  return [
    ...shutter,
    ...squareKey("mode", on, 11.4, 11.4, 0.7, null),
    strokes("band-grey", powerSign(0, 1.6, 2), 0.42, on, { press, weight: 0 }, 0.73),
    letter("band-grey", "mode", 3, 0.34, on.clone().multiply(place(0, -2.8, 0.7)), { press, step: 1.95 }),
    // the little lower panel under the mode key
    sheet("matt-black", roundRect(18, 8.6, 0.8, 2), facing.right(w / 2, 9, -4.6), { weight: 0.55, lift: 0.04 }),
  ];
}

/** The two fingers that fold into the bottom, each with its screw hole, and the HERO13's pins. */
function foot({ fins }: Gopro): Piece[] {
  const at = facing.bottom(0, 0, -3);
  return [
    sheet("hole", roundRect(44, 12.4, 6.2, 8), at, { ...detail, lift: 0.04 }),
    ...[-1, 1].flatMap((s) => [
      sheet(side, roundRect(19, 9.6, 4.8, 8), at.clone().multiply(place(s * 11.5, 0, 0)), { ...detail, lift: 0.09 }),
      sheet("hole", circle(2.5, 16, s * 16, 0), at, { ...detail, lift: 0.14 }),
    ]),
    sheet(side, [[-2.6, -1.4], [-1.2, -1.4], [-1.2, -5], [1.6, -5], [1.6, -1.4], [3, -1.4], [3, 1.6], [1.2, 1.6], [1.2, 5], [-1.6, 5], [-1.6, 1.6], [-2.6, 1.6]], at, { ...detail, lift: 0.12 }),
    ...(fins ? [-4, 0, 4].map((x) => sheet("pad-gold", circle(1.1, 10, x, -9), at, { ...detail, lift: 0.06 })) : []),
  ];
}

/** The door over the battery: the left side from the top edge to the bottom one, with its latch low down. */
function door({ body: b }: Gopro): Gadget {
  const { w, h } = b;
  const { z1, z2, left, low, tall } = layers(b);
  const x = -w / 2;
  const corner = (cy: number, from: number): Point[] => Array.from({ length: 7 }, (_, k): Point => {
    const a = ((from + (90 * k) / 6) * Math.PI) / 180;
    return [x + 4.3 + 4.3 * Math.cos(a), cy + 4.3 * Math.sin(a)];
  });
  const shape: Point[] = [[left, h], ...corner(h - 4.3, 90), ...corner(4.3, 180), [left, 0], [left, low], [x + 1.6, low], [x + 1.6, tall], [left, tall]];
  const at = facing.left(x, 0, (z1 + z2) / 2);
  return { pieces: [
    body(side, shape, z1 + 0.15, z2 - 0.15, {}, place(), fine),
    sheet("matt-black", roundRect(z2 - z1 - 2, h - 17, 1.2, 3), at.clone().multiply(place(0, h / 2 + 2.6, 0)), { weight: 0.55, lift: 0.05 }),
    bar("case-matte", 1, 3, z2 - z1 - 2.3, 0.4, place(x + 0.1, 6.6, (z1 + z2) / 2), fine, 1),
    sheet("hole", roundRect(z2 - z1 - 1.3, 0.7, 0.3, 1), at.clone().multiply(place(0, 10.4, 0)), { weight: 0.4, lift: 0.04 }),
  ] };
}

function gopro(maker: Gopro) {
  return (_lay?: Lay, state?: DeviceState): Doored => {
    const model: Doored = { pieces: [...shell(maker), ...front(maker), ...rear(maker), ...keys(maker), ...foot(maker)] };
    hatch(model, maker.key, state, door(maker), true);
    loadPack(model, maker.key, GOPRO_PACKS[HATCHES[maker.key].battery](), state);
    return model;
  };
}

/** The flat batteries, each as it is on its own: the HERO5 to 8's, the HERO9's, the white long-life one of the HERO9 to 12 and the black one of the HERO13, with its five contacts. */
export const GOPRO_PACKS: Readonly<Record<string, () => Gadget>> = {
  "gopro-hero5-battery": () => packOf("gopro-hero5-battery", "matt-black", "band-grey"),
  "gopro-hero9-battery": () => packOf("gopro-hero9-battery", "matt-black", "switch-turquoise"),
  "gopro-enduro-battery": () => packOf("gopro-enduro-battery", "plastic-white", "plastic-grey"),
  "gopro-hero13-battery": () => packOf("gopro-hero13-battery", "matt-black", "switch-turquoise", "plastic-charcoal", 5),
};

/** The maker's name is read on these fronts, and stands where their mark does: clear of the screen and of the lens block. */
const NAMED = new Set(["gopro-hero9-black", "gopro-hero10-black", "gopro-hero11-black", "gopro-hero13-black"]);

/** The HERO9 to 13 differ in their mark, the flecks of the 12 and the taller screen and fins of the 13. */
const later = (key: string, mark: Material, more: Partial<Gopro> = {}) => gopro({ key, body: LATER, mark, screen: [-30.5, 13.9, 1.1, 45.1], at: [-14.6, 8.6], ...more });

export const GOPROS = {
  "gopro-hero8-black": gopro({ key: "gopro-hero8-black", body: HERO8, mark: "band-grey", screen: [-26.4, 19.4, -10.4, 35.4], status: true, at: [-19, 11.6] }),
  "gopro-hero9-black": later("gopro-hero9-black", "band-grey"),
  "gopro-hero10-black": later("gopro-hero10-black", "switch-turquoise"),
  "gopro-hero11-black": later("gopro-hero11-black", "button-blue"),
  "gopro-hero12-black": later("gopro-hero12-black", "switch-turquoise", { flecks: true }),
  "gopro-hero13-black": later("gopro-hero13-black", "button-blue", { screen: [-30.5, 4.6, 1.1, 45.1], at: [-14.6, 9.4], fins: true }),
  ...GOPRO_PACKS,
};
