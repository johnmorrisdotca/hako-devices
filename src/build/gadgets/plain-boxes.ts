// Plainer boxes and sticks: the Apple IIGS, the Network Server towers of 1996, the iSight camera, the aluminium remote of 2009, the Apple TV 4K of 2022 and the cube-shaped
// streaming boxes. Where no size is published it is an estimate, and so are the places of bays, buttons and sockets.
import type { Making } from "../doors.ts";
import { port, type PortKind } from "../ports.ts";
import { printed } from "./printed.ts";
import { bar, lit, type Piece, place, pushed, roundRect, sheet, stud, turned } from "../solid.ts";

function server(bays: number): Piece[] {
  const w = 419;
  const d = 457;
  const h = 622;
  const front = (x: number, y: number, z = 0) => place(x, y, d / 2 + z);
  const wide = 340 / bays;
  return [
    bar("plastic-light-grey", w, h - 14, d, 14, place(0, h / 2 + 7, 0), { weight: 1.6 }),
    ...[-1, 1].map((s) => bar("plastic-char", 46, 14, d - 30, 4, place(s * (w / 2 - 40), 7, 0), { weight: 0.8 })),
    // the upper door: the little display, the key lock and the two drives
    bar("tube-putty", w - 26, 210, 6, 5, front(0, h - 122, 1), { weight: 1.1 }),
    sheet("black-glass", roundRect(96, 34, 3, 3), front(-112, h - 62, 4.2), { weight: 0.8 }),
    lit(86, 24, front(-112, h - 62, 4.6), { kind: "panel", pixels: [344, 96], radius: 1 }),
    stud("steel", 9, 3, 1, front(128, h - 62, 4), { weight: 0.6 }),
    ...[h - 128, h - 182].flatMap((y) => [
      sheet("grey-shade", roundRect(156, 42, 3, 3), front(70, y, 4.2), { weight: 0.8 }),
      sheet("hole", roundRect(132, 5, 2, 2), front(70, y + 6, 4.5), { weight: 0.5 }),
    ]),
    ...printed("plastic-char", `Network Server ${bays === 7 ? 700 : 500}`, 10, front(-88, h - 150, 4.4)),
    // the row of drive trays behind the lower door
    ...Array.from({ length: bays }, (_, i) => {
      const x = -170 + wide * (i + 0.5);
      return [
        bar("tube-putty", wide - 6, 236, 8, 4, front(x, 248, 1), { weight: 0.9 }),
        sheet("grey-shade", roundRect(wide * 0.5, 26, 4, 3), front(x, 340, 5.2), { weight: 0.6 }),
        sheet("led-power", roundRect(6, 6, 3, 4), front(x, 150, 5.2), { weight: 0.3 }),
      ];
    }).flat(),
    ...Array.from({ length: 11 }, (_, i) => sheet("grey-shade", roundRect(w - 90, 4, 2, 2), front(0, 40 + i * 8.6, 0.4), { weight: 0.4 })),
    ...serverBack(d),
  ];
}

/** The server's back. Which sockets there are follows Apple's developer note; no photograph of the back was found, so their places are estimates. As seen from behind, the logic board's panel is on the right and the power supplies on the left. */
function serverBack(d: number): Piece[] {
  const at = (x: number, y: number, z = 0) => place(x, y, -d / 2 - z, 0, 180);
  const sockets: readonly (readonly [PortKind, number, number])[] = [
    ["adb", 48, 512], ["mini-din-8", 70, 512], ["mini-din-8", 92, 512], ["audio", 116, 512], ["audio", 130, 512],
    ["vga", 60, 486], ["aaui", 100, 486], ["db-25", 84, 458],
  ];
  return [
    sheet("tube-putty", roundRect(176, 500, 4, 3), at(105, 307), { weight: 0.9, lift: 0.2 }),
    ...sockets.flatMap(([kind, x, y]) => port(kind, at(x, y, 0.4))),
    stud("steel", 10, 3, 1, at(166, 505, 1), { weight: 0.6 }),
    // the six covers over the card slots, each held by a screw
    ...Array.from({ length: 6 }, (_, i) => [
      sheet("steel", roundRect(17, 130, 2, 2), at(38 + i * 24, 340, 0.4), { weight: 0.6 }),
      stud("alu-dark", 3, 1, 0.3, at(38 + i * 24, 410, 0.8), { weight: 0.3 }),
    ]).flat(),
    // the two power supplies, each with its inlet and a grille
    ...[-1, 0].flatMap((i) => {
      const x = -55 + i * 98;
      return [
        sheet("tube-putty", roundRect(90, 220, 4, 3), at(x, 440), { weight: 0.9, lift: 0.3 }),
        ...port("mains-c14", at(x, 370, 0.6)),
        ...Array.from({ length: 9 }, (_, k) => sheet("hole", roundRect(66, 5, 2, 2), at(x, 424 + k * 13, 0.6), { weight: 0.35 })),
      ];
    }),
    ...Array.from({ length: 14 }, (_, k) => sheet("grey-shade", roundRect(170, 4, 2, 2), at(-104, 70 + k * 11), { weight: 0.35, lift: 0.3, only: k % 2 ? "mesh" : undefined })),
  ];
}

/** The computer's box alone, as it sits under its monitor: a plain upper case on a plinth that stands a little forward, its sockets along the back. */
function sixteen(): Piece[] {
  const w = 279;
  const back = (x: number, y: number) => place(x, y, -171.5, 0, 180);
  return [
    bar("plastic-platinum", w, 25, 343, 4, place(0, 12.5, 0), { weight: 1.4 }),
    bar("plastic-platinum", w, 88, 325, 4, place(0, 73, -9), { weight: 1.4 }),
    bar("grey-shade", w - 8, 4, 318, 1, place(0, 27, -9), { weight: 0.4 }),
    sheet("plastic-char", roundRect(2.6, 11, 1.3, 3), place(100, 12.5, 171.5), { weight: 0.5, lift: 0.3 }),
    ...[-1, 1].flatMap((s) => Array.from({ length: 14 }, (_, i) => sheet("grey-shade", roundRect(62, 3.4, 1.7, 2), place(s * 92, 117, -158 + i * 8.6, -90), { weight: 0.35, lift: 0.3 }))),
    ...printed("plastic-char", "Apple IIGS", 8, place(-86, 62, 153.8)),
    // game pad, disk drive, modem, printer, colour monitor, composite picture, keyboard and sound; two rows of pins' worth of room, so no screw posts
    ...([[-111, "de-9-female"], [-80, "db-19"], [-50, "mini-din-8"], [-33, "mini-din-8"], [-6, "da-15"], [23, "rca"], [43, "adb"], [62, "phones"]] as const).flatMap(([x, kind]) => port(kind, back(x, 48), undefined, true)),
    ...port("mains-c14", back(106, 48)),
  ];
}

/** The camera: an aluminium barrel with a pierced face, the lens in its middle, standing on a little clip. */
function camera(): Piece[] {
  const lie = place(0, 40, -44, 90);
  return [
    turned("alu", [[0, 0], [16, 0], [17.5, 2], [17.5, 84], [16.5, 86]], lie, { weight: 1.4 }, 40, 24),
    turned("plastic-black", [[16.5, 85.8], [13, 87.6], [8, 88], [0, 88]], lie, { weight: 0.8 }, 40, 24),
    stud("black-glass", 6.5, 2.4, 1, place(0, 40, 43), { weight: 0.6 }),
    sheet("led-power", roundRect(2.4, 2.4, 1.2, 4), place(0, 51.5, 44.4), { weight: 0.3 }),
    bar("frosted", 12, 24, 8, 3, place(0, 14, -6), { weight: 0.9 }),
    bar("frosted", 34, 6, 30, 3, place(0, 3, -6), { weight: 1 }),
  ];
}

function remote(): Piece[] {
  const top = (x: number, z: number, lift = 0) => place(x, 8.2 + lift, z, -90);
  return [
    bar("alu", 32, 8, 119, 3.6, place(0, 4, 0), { weight: 1.4 }),
    stud("plastic-black", 12.5, 1, 0.4, top(0, -34), { weight: 0.8 }),
    stud("alu", 5.6, 1.4, 0.4, top(0, -34), { weight: 0.6 }),
    stud("plastic-black", 6.6, 1, 0.4, top(-7.4, -10), { weight: 0.7 }),
    stud("plastic-black", 6.6, 1, 0.4, top(7.4, -10), { weight: 0.7 }),
  ];
}

/** A square black puck: a top a little inset, a small light on the front and the sockets behind. */
function puck(): Piece[] {
  return [
    pushed("plastic-black", roundRect(93, 93, 19, 8), 31, 4, place(0, 0, 0, -90), { weight: 1.5 }),
    sheet("plastic-gloss", roundRect(66, 66, 13, 8), place(0, 31, 0, -90), { weight: 0.5, lift: 0.15 }),
    ...printed("black-glass", "tv", 14, place(0, 31.3, 0, -90), { heavy: true }),
    sheet("led-white", roundRect(2.4, 1.6, 0.8, 3), place(0, 13, 46.5), { weight: 0.3, lift: 0.2 }),
    ...([[-20, "mains-c8"], [0, "hdmi"], [20, "ethernet"]] as const).flatMap(([x, kind]) => port(kind, place(x, 14, -46.5, 0, 180))),
  ];
}

/** The cube: four buttons pressed into its top and a strip of light along the front of it; the later one is wrapped in cloth. */
function cube(cloth: boolean): Piece[] {
  const top = (x: number, z: number) => place(x, 77, z, -90);
  return [
    pushed(cloth ? "matte-black" : "plastic-gloss", roundRect(86, 86, cloth ? 17 : 11, 8), 77, cloth ? 5 : 2.5, place(0, 0, 0, -90), { weight: 1.6 }),
    ...(cloth ? [sheet("plastic-gloss", roundRect(68, 68, 12, 8), top(0, 0), { weight: 0.5, lift: 0.15 })] : []),
    ...([[0, -18], [-18, 0], [18, 0], [0, 18]] as const).map(([x, z]) => stud("plastic-black", 5.5, 0.9, 0.4, top(x, z), { weight: 0.6 })),
    bar("led-blue", cloth ? 40 : 58, 1.6, 1.4, 0.6, place(0, cloth ? 70 : 76, 43), { weight: 0.4 }),
    ...([[-24, "barrel"], [-6, "hdmi"], [12, "micro-usb"], [26, "phones"]] as const).flatMap(([x, kind]) => port(kind, place(x, 16, -43, 0, 180))),
  ];
}

const model = (pieces: () => Piece[]): Making => () => ({ pieces: pieces() });

export const PLAIN_BOXES: Readonly<Record<string, Making>> = {
  "apple-tv-4k-3rd-generation": model(puck),
  "amazon-fire-tv-cube-1st-generation": model(() => cube(false)),
  "amazon-fire-tv-cube-3rd-generation": model(() => cube(true)),
  "apple-iigs": model(sixteen),
  "network-server-500-132": model(() => server(5)),
  "network-server-700-150": model(() => server(7)),
  "apple-isight-external": model(camera),
  "apple-remote-2nd-generation": model(remote),
};
