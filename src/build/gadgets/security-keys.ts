// Security keys lying on their back with the plug to the right: flat keys with a hole for a key ring, a short key with two plugs, and the small ones that stay in the socket. No maker's letter or name is drawn.
import type { Material } from "../kit.ts";
import { bar, circle, facing, type Gadget, type Piece, type Point, place, roundRect, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { plugC } from "./usb-parts.ts";

const flat = place(0, 0, 0, -90, 0, 0);
const BODY: Material = "matte-black";
const TOUCH = { press: { names: ["touch"], travel: 0.15 } };

/** A plan outline from `low` to `high` above the table, its edges eased by `edge`, with a round hole right through at `hole`, which a drawing shows as a dark spot. */
function slab(mat: Material, plan: readonly Point[], low: number, high: number, edge: number, hole?: readonly [number, number], weight = 1.4): Piece[] {
  const holes = hole ? [circle(hole[1], 24, hole[0])] : [];
  const body = solid(mat, layer(plan, low, high, holes, [edge, edge]), flat, { weight, line: layer(plan, low, high) });
  return hole ? [body, sheet("hole", circle(hole[1], 24), facing.top(hole[0], high, 0), { weight: 0.5, lift: 0.01, only: "drawing" })] : [body];
}
/** The metal ring that lines the hole for a key ring. */
function eyelet(x: number, out: number, within: number, high: number): Piece[] {
  return [
    solid("pad-gold", layer(circle(out, 24, x), 0.1, high + 0.08, [circle(within, 24, x)]), flat, { weight: 0.5, only: "mesh" }),
    sheet("pad-gold", circle(out, 24), facing.top(x, high, 0), { weight: 0.5, lift: 0.08, only: "drawing", holes: [circle(within, 24)] }),
  ];
}
/** The round gold contact that is touched, in its shallow well. */
function goldDisc(x: number, high: number): Piece[] {
  return [
    sheet("hole", circle(5.2, 36), facing.top(x, high, 0), { weight: 0.5, lift: 0.02 }),
    solid("pad-gold", layer(circle(4.7, 36, x), high - 0.3, high + 0.16, [], [0, 0.15]), flat, { weight: 0.7, line: layer(circle(4.7, 36, x), high - 0.3, high + 0.16), ...TOUCH }),
  ];
}
/** The three curves that say a key may be held to a phone. */
function waves(x: number, high: number): Piece[] {
  return [1.1, 1.9, 2.7].map((r) => {
    const arc = (by: number) => Array.from({ length: 9 }, (_, k): Point => {
      const a = ((145 + (70 * k) / 8) * Math.PI) / 180;
      return [by * Math.cos(a), by * Math.sin(a)];
    });
    return sheet("plastic-char", [...arc(r + 0.35), ...arc(r).reverse()], facing.top(x, high + 0.16, 0), { weight: 0, lift: 0.03, ...TOUCH });
  });
}
/** The fingerprint reader in its metal ring, and the green lamp beside it. */
function reader(x: number, high: number): Piece[] {
  return [
    solid("alu", layer(circle(7.4, 40, x), high - 0.1, high + 0.3, [circle(6.4, 40, x)], [0, 0.15]), flat, { weight: 0.8, line: layer(circle(7.4, 40, x), high - 0.1, high + 0.3, [circle(6.4, 40, x)]) }),
    solid("plastic-char", layer(circle(6.4, 40, x), high - 0.3, high + 0.06), flat, { weight: 0.3, ...TOUCH }),
    sheet("led-power", circle(0.55, 12), facing.top(7.1, high, 0), { weight: 0, lift: 0.04 }),
  ];
}
/** The flat tongue of USB-A without a shell round it, its four contacts up: from `x` to `x` + 11.5. */
function tongue(x: number): Piece[] {
  const [low, high] = [0.55, 2.65];
  return [
    ...slab(BODY, plate(x - 0.5, -5.8, x + 11.5, 5.8, [0.7, 0.7, 0, 0]), low, high, 0.2, undefined, 0.9),
    ...([[-3.45, 8.3], [-1.2, 7.4], [1.2, 7.4], [3.45, 8.3]] as const).map(([z, long]) => sheet("pad-gold", roundRect(long, 1.8, 0.15, 1), facing.top(x + 2.3 + long / 2, high, z), { weight: 0.4, lift: 0.03 })),
  ];
}

interface Keyed {
  plug: "a" | "c";
  thick: number;
  /** The gold disc of a touch contact, or a fingerprint reader. */
  touch: "disc" | "reader";
  nfc?: boolean;
  /** A metal lining to the hole for the ring. */
  lined?: boolean;
}

/** The key that hangs on a key ring, 45 by 18 mm: traced from photographs taken from above. */
function ringKey({ plug, thick, touch, nfc, lined = true }: Keyed): Gadget {
  const hole = [-17.6, 2.4] as const;
  const end = plug === "a" ? 11 : 10.5;
  const body = plate(-22.5, -9, end, 9, [0.8, 0.8, 1.5, 1.5], 4);
  const neck = plate(end - 0.3, -4.8, 15.9, 4.8, [0.4, 0.4, 0, 0]);
  const x = -3.6;
  return {
    pieces: [
      ...slab(BODY, body, 0, thick, 0.45, hole, 1.6),
      ...(lined ? eyelet(hole[0], 2.4, 1.95, thick) : []),
      ...(plug === "a" ? tongue(end) : [...slab(BODY, neck, 0.15, thick - 0.15, 0.35, undefined, 0.9), ...plugC(facing.right(15.9, thick / 2, 0))]),
      ...(touch === "disc" ? goldDisc(x, thick) : reader(x, thick)),
      ...(nfc ? waves(x + 1.9, thick) : []),
    ],
  };
}

/** The short key with one plug and a contact on each side, 13 by 29.5 mm: round at its far end, where the ring goes through. */
function shortKey(): Gadget {
  const [end, near, half, thick] = [-14.75, 8.15, 6.5, 5];
  const round = Array.from({ length: 19 }, (_, k): Point => {
    const a = Math.PI / 2 + (Math.PI * k) / 18;
    return [end + half + half * Math.cos(a), half * Math.sin(a)];
  });
  const body: Point[] = [[near - 0.8, -6.25], [near, -5.45], [near, 5.45], [near - 0.8, 6.25], ...round];
  const hole = [end + 4.7, 2.9] as const;
  return {
    pieces: [
      ...slab(BODY, body, 0, thick, 0.9, hole, 1.6),
      ...eyelet(hole[0], 2.9, 2.35, thick),
      ...[-1, 1].map((s) => bar("pad-gold", 4, 1.8, 1, 0.3, place(-3.75, thick / 2, s * 6.3), { weight: 0.6, ...TOUCH })),
      ...plugC(facing.right(near, thick / 2, 0)),
    ],
  };
}

/** The key with a Lightning plug at one end and USB-C at the other, traced from a photograph of it held up. */
function twoPlugKey(): Gadget {
  const thick = 5;
  const hole = [-3.3, 2.45] as const;
  const middle = thick / 2;
  return {
    pieces: [
      ...slab(BODY, plate(-13.5, -6.4, 14, 6.4, 0.8), 0, thick, 0.5, hole, 1.6),
      ...eyelet(hole[0], 2.45, 1.9, thick),
      sheet("hole", circle(3.05, 32), facing.top(hole[0], thick, 0), { weight: 0.3, lift: 0.01, holes: [circle(2.45, 32)] }),
      ...[-1, 1].map((s) => bar("pad-gold", 3.4, 1.6, 0.9, 0.3, place(4.5, middle, s * 6.3), { weight: 0.6, ...TOUCH })),
      ...slab("steel", plate(-20.5, -3.35, -13.2, 3.35, [0, 0, 1.4, 1.4]), middle - 0.75, middle + 0.75, 0.25, undefined, 0.9),
      sheet("plastic-white", plate(-20.2, -2.9, -17.5, 2.9, 0.8), flat.clone().multiply(place(0, 0, middle + 0.75)), { weight: 0.3, lift: 0.02 }),
      ...Array.from({ length: 8 }, (_, k) => sheet("pad-gold", roundRect(1.7, 0.34, 0.1, 1), facing.top(-18.85, middle + 0.75, (k - 3.5) * 0.62), { weight: 0, lift: 0.04 })),
      ...plugC(facing.right(14, middle, 0)),
    ],
  };
}

/** The small one for USB-C: a lip 12 by 7 mm that stays outside the socket, a contact at each side and a gold sliver that lights. */
function smallC(): Gadget {
  const [x, high] = [-3.3, 7];
  return {
    pieces: [
      bar(BODY, 3.5, high, 12, 1.2, place(x, high / 2, 0), { weight: 1.6 }, 4),
      sheet("pad-gold", roundRect(0.55, 3, 0.25, 3), facing.top(x + 0.2, high, 0), { weight: 0.3, lift: 0.02 }),
      sheet("pad-gold", roundRect(1.2, 2.4, 0.4, 3), facing.front(x, high / 2, 6), { weight: 0.3, lift: 0.02, ...TOUCH }),
      sheet("pad-gold", roundRect(1.2, 2.4, 0.4, 3), facing.back(x, high / 2, -6), { weight: 0.3, lift: 0.02, ...TOUCH }),
      ...plugC(facing.right(-1.55, high / 2, 0)),
    ],
  };
}

/** The small one for USB-A from 2015 on, 12 by 13 mm: a gold lip with a slot for a cord, and the bare tongue that goes into the socket. Traced from a photograph taken from above. */
function nano(): Gadget {
  const lip = plate(-6.5, -5, -4.6, 5, [0, 0, 1.3, 1.3], 5);
  const slot = plate(-6.05, -1.2, -5.1, 1.2, 0.47);
  return {
    pieces: [
      solid("pad-gold", layer(lip, 0.5, 2.5, [slot], [0.2, 0.2]), flat, { weight: 1.2, line: layer(lip, 0.5, 2.5), ...TOUCH }),
      sheet("hole", slot, flat.clone().multiply(place(0, 0, 2.5)), { weight: 0.4, lift: 0.02, only: "drawing" }),
      ...slab(BODY, plate(-4.9, -6, -2.4, 6, 0.3), 0, 3.1, 0.3, undefined, 1.4),
      ...slab(BODY, plate(-2.7, -6, 6.5, 6, [0.8, 0.8, 0, 0]), 0.45, 2.65, 0.2, undefined, 1.2),
      ...([[-3.85, 3.1, 7.8], [-1.1, 1.85, 6.8], [1.1, 1.85, 6.8], [3.85, 3.1, 7.8]] as const).map(([z, wide, long]) => sheet("pad-gold", roundRect(long, wide, 0.12, 1), facing.top(-2.1 + long / 2, 2.65, z), { weight: 0.4, lift: 0.03 })),
      sheet("plastic-char", roundRect(0.8, 3.4, 0.3, 2), facing.top(5.45, 2.65, 0), { weight: 0.3, lift: 0.03 }),
    ],
  };
}

/** The first small one of 2012: its board is bare, the contacts parted by grooves, with a slot for a cord in the lip that stays outside. Traced from a photograph of its face. */
function smallA(): Gadget {
  const [lip, face] = [3.3, 2.2];
  const plan: Point[] = [[6.5, -5.75], [6.5, 5.75], [6, 6], [-3.4, 6], [-3.4, -6], [6, -6]];
  const nose = plate(-6.5, -6, -3.4, 6, [0, 0, 2.4, 2.4], 6);
  const slot = plate(-5.7, -1.7, -4.6, 1.7, 0.55);
  const groove = (x0: number, z0: number, x1: number, z1: number) => sheet("key-brown", plate(Math.min(x0, x1) - 0.14, Math.min(z0, z1) - 0.14, Math.max(x0, x1) + 0.14, Math.max(z0, z1) + 0.14), flat.clone().multiply(place(0, 0, face)), { weight: 0, lift: 0.03 });
  return {
    pieces: [
      solid("pad-gold", layer(plan, 0, face, [], [0.2, 0.2]), flat, { weight: 1.4, line: layer(plan, 0, face) }),
      solid("usb-amber", layer(nose, 0, lip, [slot], [0.3, 0.3]), flat, { weight: 1.4, line: layer(nose, 0, lip) }),
      sheet("hole", slot, flat.clone().multiply(place(0, 0, lip)), { weight: 0.4, lift: 0.02, only: "drawing" }),
      ...[-2.4, 0, 2.4].map((z) => groove(-2.4, z, 5.6, z)),
      groove(-2.4, -2.4, -2.4, 2.4),
      groove(5.6, -2.4, 5.6, 2.4),
      groove(-2.4, 2.4, -2.4, 6),
      groove(-2.4, -2.4, -2.4, -6),
    ],
  };
}

export const SECURITY_KEYS: Readonly<Record<string, () => Gadget>> = {
  "yubikey-5-nfc": () => ringKey({ plug: "a", thick: 3.3, touch: "disc", nfc: true }),
  "yubikey-5c-nfc": () => ringKey({ plug: "c", thick: 3.8, touch: "disc", nfc: true }),
  "yubikey-4": () => ringKey({ plug: "a", thick: 3, touch: "disc" }),
  "yubikey-neo": () => ringKey({ plug: "a", thick: 3, touch: "disc", nfc: true, lined: false }),
  "yubikey-bio": () => ringKey({ plug: "a", thick: 3.5, touch: "reader" }),
  "yubikey-c-bio": () => ringKey({ plug: "c", thick: 4, touch: "reader" }),
  "yubikey-5c": shortKey,
  "yubikey-5ci": twoPlugKey,
  "yubikey-5c-nano": smallC,
  "yubikey-4-nano": nano,
  "yubikey-5-nano": nano,
  "yubikey-nano": smallA,
};
