// USB sticks and the small adapters that go straight into the socket, lying on their back with the plug to the right. Their sizes are measured against the plug, whose size is the standard's.
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { bar, circle, facing, type Gadget, inset, type Piece, type Point, place, pushed, roundRect, sheet, solid, stood, stud, wire } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { plugA, tub } from "./usb-parts.ts";

const flat = place(0, 0, 0, -90, 0, 0);
const top = (x: number, y: number, z = 0) => facing.top(x, y, z);

/** The cap of the plain stick, open to the left, its middle at `x`. */
function capPieces(x: number, gives?: string): Piece[] {
  const [long, w, h] = [19.5, 20, 9];
  const section = roundRect(w, h, 1.1, 3);
  const hollow = roundRect(13.4, 5.8, 0.5, 3);
  const at = facing.left(x + long / 2, h / 2, 0);
  return [
    solid("stick-cyan", tub(section, hollow, long, 17.5, 1.4), at, { weight: 1.6, line: tub(section, hollow, long, 17.5) }),
    sheet("hole", hollow, at.clone().multiply(place(0, 0, 2.1)), { only: "mesh", weight: 0 }),
  ].map((piece): Piece => (gives ? { ...piece, gives } : piece));
}
/** The plain stick of coloured plastic with a cap: two halves, the upper with a raised panel, and a slot for a cord at its end. Measured on a photograph with the cap off. */
export function flashDrive(): Gadget {
  const mat: Material = "stick-cyan";
  const long = 47;
  const x = -33.25 + long / 2;
  const end = x + long / 2;
  const plan = roundRect(long, 20, 1.8, 4);
  return {
    pieces: [
      ...plugA(facing.right(end + 2.5, 4.5, 0), { long: 15 }),
      bar(mat, 2.6, 7, 17, 0.5, place(end + 1.2, 4.5, 0), { weight: 0.7 }),
      stood(mat, plan, 4.2, 0.6, place(x, 0, 0), { weight: 1.6 }),
      stood("stick-cyan-shade", inset(plan, 0.35), 0.6, 0, place(x, 3.9, 0), { weight: 0, only: "mesh" }),
      stood(mat, plan, 4, 0.6, place(x, 4.4, 0), { weight: 1.6 }),
      stood(mat, inset(plan, 1.3), 0.9, 0.35, place(x, 8.1, 0), { weight: 0.6 }),
      sheet("hole", roundRect(1.8, 7, 0.9, 4), top(x - long / 2 + 3.4, 9), { weight: 0.5, lift: 0.03 }),
      sheet("hole", roundRect(1.8, 7, 0.9, 4), facing.bottom(x - long / 2 + 3.4, 0, 0), { weight: 0, lift: 0.03, only: "mesh" }),
      ...capPieces(33.25 - 19.5 / 2, "cap"),
    ],
    prints: [{ id: "top", at: [x + 2, 9.1, 0], turn: [-90, 0, 0], w: 34, h: 12 }],
  };
}
export const flashDriveCap = (): Gadget => ({ pieces: capPieces(0) });

/** The stick whose metal cover turns round a pin: a black body 19 mm wide between two sheets joined at one end. Measured on a photograph with the cover turned away. */
export function swivelStick(state?: DeviceState): Doored {
  const px = SWIVEL_PIN;
  const [w, back, front, far] = [9.3, 15.3, 22.3, 38.8];
  const body: Point[] = [[px + front - 1.5, -9.5], [px + front, -8.3], [px + front, 8.3], [px + front - 1.5, 9.5], [px - back + 5.5, 9.5], [px - back, 6.4], [px - back, -8], [px - back + 1.5, -9.5]];
  const round = Array.from({ length: 21 }, (_, k): Point => {
    const a = Math.PI / 2 + (Math.PI * k) / 20;
    return [px + w * Math.cos(a), w * Math.sin(a)];
  });
  const leaf: Point[] = [[px + far, -w], [px + far, w], ...round];
  const hole = circle(5.1, 32, px);
  const metal: Material = "stick-steel";
  const cover: Piece[] = [
    ...([[0.4, 1.2, [0.25, 0]], [9.4, 10.2, [0, 0.25]]] as const).map(([low, high, edges]) => solid(metal, layer(leaf, low, high, [hole], edges), flat, { weight: 1.4, line: layer(leaf, low, high, [hole]) })),
    solid(metal, layer(circle(6.9, 36, px), 10.1, 10.6, [hole], [0, 0.25]), flat, { weight: 0.6 }),
    solid(metal, layer(circle(6.9, 36, px), 0, 0.5, [hole], [0.25, 0]), flat, { weight: 0, only: "mesh" }),
    bar(metal, 0.9, 9.8, 2 * w, 0.3, place(px + far - 0.45, 5.3, 0), { weight: 1 }),
    wire("steel", Array.from({ length: 13 }, (_, k): Vec3 => [px + far - 0.6 + 3.2 * Math.sin((Math.PI * k) / 12), 5.3, 4.2 * Math.cos((Math.PI * k) / 12)]), 0.55, { weight: 0.5 }),
  ];
  const still: Piece[] = [
    ...plugA(facing.right(px + front, 5.3, 0), { long: 12 }),
    solid("plastic-char", layer(body, 1.35, 9.25, [], [0.5, 0.5]), flat, { weight: 1.4, line: layer(body, 1.35, 9.25) }),
    stud("plastic-char", 4.9, 10.2, 0.3, top(px, 0.2), { weight: 0.6 }, 32),
    sheet("plastic-light-grey", circle(0.7, 14), top(px + 12.4, 9.25), { weight: 0, lift: 0.03 }),
  ];
  const print = { id: "top", at: [px + 22, 10.25, 0] as Vec3, turn: [-90, 0, 0] as Vec3, w: 26, h: 14 };
  return opens(state, "cover") ? { pieces: still, doors: [doorOf("usb-stick-swivel", "cover", state, { pieces: cover, prints: [print] })] } : { pieces: [...still, ...cover], prints: [print] };
}
/** Where the swivel stick's pin is, from its middle: the hinge in moving.ts is there too. */
const SWIVEL_PIN = -13;

/** The stick whose plug slides out under the thumb: a black case with a long hollow in its top, and the round button that the plug is fixed to. Measured on a photograph with the plug in. */
export function slidingStick(state?: DeviceState): Doored {
  const [L, W, H] = [57, 20, 9];
  const plan = roundRect(L, W, 3.4, 6);
  const lane = roundRect(23.6, 11, 5.4, 10).map(([x, y]): Point => [x + 1, y]);
  const nose = place(L / 2, H / 2, 0, 0, 90, 0);
  const plug: Piece[] = [
    ...plugA(facing.right(L / 2 - 14.5, H / 2, 0), { long: 13.6 }),
    bar("plastic-char", 14, 5.6, 14, 0.4, place(L / 2 - 21.6, H / 2, 0), { weight: 0, only: "mesh" }),
    stud("plastic-gloss", 4.7, 1.4, 0.5, top(-4.4, H - 0.8), { weight: 0.7 }, 32),
    stud("plastic-char", 3.3, 0.25, 0.1, top(-4.4, H + 0.6), { weight: 0.4 }, 28),
  ];
  // the case is a tube: an upper and a lower half with the plug's opening between them
  const mouth = roundRect(13, 5.4, 0.7, 3);
  const live = opens(state, "plug");
  return {
    ...(live ? { doors: [doorOf("usb-stick-slider", "plug", state, { pieces: plug })] } : {}),
    pieces: [
      solid("plastic-gloss", layer(plan, 0, 1.8, [], [0.8, 0]), flat, { weight: 0, only: "mesh" }),
      solid("plastic-gloss", layer(plan, H - 1.8, H, [lane], [0, 0.8]), flat, { weight: 1.6, line: layer(plan, 0, H) }),
      ...[1, -1].map((side) => bar("plastic-gloss", L - 6, H - 3.4, (W - 13) / 2, 0, place(0, H / 2, side * (W / 2 - (W - 13) / 4)), { weight: 0, only: "mesh" })),
      solid("plastic-gloss", layer(plan, 1.7, H - 1.7, [plate(-L / 2 + 3, -6.5, L / 2 - 1.2, 6.5)]), flat, { weight: 0, only: "mesh" }),
      sheet("plastic-gloss", roundRect(W - 6.8, H - 1.8, 0.2, 1), nose, { weight: 0, only: "mesh", holes: [mouth], lift: 0.02 }),
      sheet("hole", mouth, nose, { weight: 0.5, only: "drawing", lift: 0.03 }),
      sheet("plastic-char", lane, top(0, H), { weight: 0.5, only: "drawing", lift: 0.02 }),
      ...(live ? [] : plug),
    ],
    prints: [{ id: "top", at: [-19.5, H + 0.05, 0], turn: [-90, 0, 90], w: 14, h: 8 }],
  };
}

/** The wireless network stick of clear blue plastic with its aerial up: a body with one round end, and a round-topped flap standing at its far edge. Measured on a photograph; its underside is plain. */
export function wirelessStick(): Gadget {
  const mat: Material = "stick-lagoon";
  const [half, r] = [33, 11.75];
  const cx = -7.5;
  const end: Point[] = Array.from({ length: 25 }, (_, k): Point => [cx - half + r - r * Math.sin((Math.PI * k) / 24), r * Math.cos((Math.PI * k) / 24)]);
  const plan: Point[] = [[cx + half - 1, -r], [cx + half, -r + 1], [cx + half, r - 1], [cx + half - 1, r], ...end];
  // the raised field on its top runs round the dent for the thumb
  const field: Point[] = [[cx + half - 8, -7], [cx + half - 8, 7], ...Array.from({ length: 17 }, (_, k): Point => [cx - half + 11 - 7 * Math.sin((Math.PI * k) / 16), 7 * Math.cos((Math.PI * k) / 16)])];
  const flap: Point[] = [[13.5, 0], [13.5, 9], ...Array.from({ length: 21 }, (_, k): Point => [13.5 * Math.cos((Math.PI * k) / 20), 9 + 12.5 * Math.sin((Math.PI * k) / 20)]).slice(1), [-13.5, 0]];
  const fx = cx + half - 18;
  return {
    pieces: [
      ...plugA(facing.right(cx + half + 1.5, 5.6, 0), { long: 14 }),
      bar("plastic-light-grey", 1.8, 7.4, 16, 0.3, place(cx + half + 0.7, 5.6, 0), { weight: 0.5 }),
      pushed(mat, flap, 4.4, 1.3, place(fx, 8, -r + 0.3), { weight: 1.4 }),
      ...[-5, 5].map((x) => bar("stick-lagoon-shade", 1.1, 15, 0.5, 0.2, place(fx + x, 18.5, -r + 4.8), { weight: 0.4 })),
      bar("stick-lagoon-shade", 27.6, 3, 5, 0.8, place(fx, 9.2, -r + 2.4), { weight: 0.5 }),
      bar("pcb-green", 56, 1.2, 17, 0, place(cx + 4, 5.4, 0), { weight: 0, only: "mesh" }),
      bar("plastic-char", 12, 2, 10, 0, place(cx + 14, 7, 0), { weight: 0, only: "mesh" }),
      stood(mat, plan, 5.4, 1.3, place(), { weight: 1.6 }),
      stood("stick-lagoon-shade", inset(plan, 0.3), 0.6, 0, place(0, 5.1, 0), { weight: 0, only: "mesh" }),
      stood(mat, plan, 5.3, 1.6, place(0, 5.6, 0), { weight: 1.6 }),
      stood(mat, field, 0.4, 0.15, place(0, 10.7, 0), { weight: 0.5 }),
      sheet("stick-lagoon-shade", circle(5.2, 32).map(([x, y]): Point => [x * 1.15, y]), top(cx - half + 11.5, 11.1), { weight: 0.5, lift: 0.03 }),
      stud("plastic-light-grey", 1.7, 0.5, 0.2, top(cx - 2, 10.9), { weight: 0.5 }, 24),
      sheet("led-green", circle(0.9, 16), top(cx - 2, 11.4), { weight: 0, lift: 0.03 }),
    ],
    prints: [{ id: "top", at: [cx + 12, 11.2, 0], turn: [-90, 0, 0], w: 22, h: 8 }],
  };
}

/** The smallest Bluetooth adapter: a gold plug with nothing but a black foot to hold it by. Measured on a photograph. */
export function bluetoothStick(): Gadget {
  const [w, h] = [14, 6.4];
  const x = -9.6;
  return {
    pieces: [
      ...plugA(facing.right(x + 5.6, h / 2, 0), { long: 13.6, mat: "plug-gold", tongue: "plastic-black" }),
      ...[-2.7, 2.7].map((z) => sheet("hole", roundRect(0.7, 1.4, 0.2, 1), top(x + 7, h / 2 + 2.25, z), { weight: 0.2, lift: 0.03 })),
      bar("plastic-black", 3.6, 4.7, 12.2, 0.5, place(x + 3.9, h / 2, 0), { weight: 0.8 }),
      pushed("plastic-black", roundRect(w, h, 1.3, 5), 2.4, 0.5, facing.right(x, h / 2, 0), { weight: 1.4 }),
    ],
    prints: [{ id: "end", at: [x - 0.05, h / 2, 0], turn: [0, -90, 0], w: 11, h: 3 }],
  };
}

/** The receiver of a wireless mouse: a black grip as wide as a fingernail, with a coloured patch, on a plug. Measured on a photograph. */
export function mouseReceiver(): Gadget {
  const [w, h] = [14.4, 6.1];
  const x = -9.35;
  return {
    pieces: [
      ...plugA(facing.right(x + 6.2, h / 2, 0), { long: 12.5, tongue: "plastic-black" }),
      sheet("steel", circle(0.9, 16), top(x + 8, h / 2 + 2.25), { weight: 0.3, lift: 0.04 }),
      bar("bezel", 2.2, 5, 12.8, 0.6, place(x + 5.3, h / 2, 0), { weight: 0.7 }),
      pushed("bezel", roundRect(w, h, 1.5, 5), 5, 0.9, facing.right(x, h / 2, 0), { weight: 1.4 }),
      sheet("rainbow-orange", roundRect(3, 3, 1, 4), top(x + 2.5, h, -4), { weight: 0.3, lift: 0.03 }),
    ],
    prints: [{ id: "end", at: [x - 0.05, h / 2, 0], turn: [0, -90, 0], w: 11, h: 3 }],
  };
}

export const USB_STICKS: Readonly<Record<string, Making>> = {
  "usb-flash-drive": () => flashDrive(),
  "usb-flash-drive-cap": () => flashDriveCap(),
  "usb-stick-swivel": (_lay, state) => swivelStick(state),
  "usb-stick-slider": (_lay, state) => slidingStick(state),
  "usb-wifi-dongle": () => wirelessStick(),
  "usb-bluetooth-dongle": () => bluetoothStick(),
  "usb-mouse-receiver": () => mouseReceiver(),
};
