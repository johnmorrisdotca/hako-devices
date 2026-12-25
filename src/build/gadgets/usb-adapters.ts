// Adapters and hubs for USB, and the software key for the parallel port: boxes lying on a table, some with a short cable of their own that comes round to the front.
import { WIRES } from "../../moving.ts";
import type { Making } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { bar, type Cable, circle, facing, type Gadget, inset, type Piece, type Point, place, pushed, roundRect, sheet, stood, stud, trailing } from "../solid.ts";
import { type Laying, label } from "./label-art.ts";
import { box, turn } from "./label-art-discs.ts";
import { hdmiSocket, netSocket, seam, usbSocket } from "./parts.ts";
import { cardSlot, comesRound, dSub, plugA, plugC, ribbon, socketC } from "./usb-parts.ts";

const lead = (mat: Material, points: readonly Vec3[], thick: number): Cable => ({ is: "cable", mat, points, coil: null, r: thick / 2, at: place(), trails: true });

/** A white network adapter: a box with a socket at one end and a short flat cable at the other. Its size is the maker's; measured on photographs of both ends. */
export function ethernetAdapter(): Gadget {
  const [L, H, D] = [71, 16.2, 26];
  const mat: Material = "usb-white";
  const { length, thick } = WIRES["usb-ethernet-adapter"];
  const points = comesRound([-L / 2 - 3, 8, 0], 35, 4.2, length);
  const [px] = points[points.length - 1];
  return {
    pieces: [
      ...trailing([
        ribbon(mat, points, 5.4, thick),
        pushed(mat, roundRect(15.4, 7.4, 1.4, 4), 23, 1, facing.right(px - 1, 4.2, 35), { weight: 1.2 }),
        ...plugA(facing.right(px + 22, 4.2, 35), { tongue: "connector-usb3", window: "connector-usb3" }),
      ]),
      bar(mat, 4, 4.4, 8, 1, place(-L / 2 - 1.2, 8, 0), { weight: 0.6 }),
      stood(mat, roundRect(L, D, 5, 7), H, 1.6, place(), { weight: 1.6 }),
      ...netSocket(facing.right(L / 2, 8.2, 0)),
      // the field for the maker's words underneath, sunk a little
      sheet("usb-white-shade", roundRect(46, 15, 2, 4), facing.bottom(-3, 0, 0), { weight: 0, only: "mesh", lift: 0.03 }),
      sheet(mat, roundRect(45.4, 14.4, 1.8, 4), facing.bottom(-3, 0, 0), { weight: 0, only: "mesh", lift: 0.06 }),
      sheet("led-green", circle(0.7, 14), facing.top(27, H, 8), { weight: 0, lift: 0.03 }),
    ],
    prints: [{ id: "top", at: [0, H + 0.05, 0], turn: [-90, 0, 0], w: 48, h: 16 }],
  };
}

/** The white adapter from USB-C to a television: its three sockets side by side at one edge, the cable at the other. Measured on a photograph. */
export function hdmiAdapter(): Gadget {
  const [L, H, D] = [52, 13, 56];
  const mat: Material = "usb-white";
  const { length, thick } = WIRES["usb-c-hdmi-adapter"];
  const points = comesRound([-L / 2 - 15, 6.5, 0], 41, 3.6, length, 3);
  const [px] = points[points.length - 1];
  const edge = (z: number) => facing.right(L / 2, H / 2, z);
  return {
    pieces: [
      lead(mat, points, thick),
      ...trailing([pushed(mat, roundRect(12, 6.2, 3, 6), 20, 1, facing.right(px, 3.6, 41), { weight: 1 }), ...plugC(facing.right(px + 20, 3.6, 41))]),
      stud(mat, 2.9, 15.5, 0.5, facing.left(-L / 2 + 0.5, 6.5, 0), { weight: 0.7 }, 24),
      stood(mat, roundRect(L, D, 5, 7), H, 2, place(), { weight: 1.6 }),
      ...usbSocket(edge(17.5), "plastic-white"),
      ...hdmiSocket(edge(-2)),
      ...socketC(edge(-18.5)),
    ],
    prints: [{ id: "top", at: [0, H + 0.05, 0], turn: [-90, 0, 0], w: 40, h: 30 }],
  };
}

/** The metal hub: two sockets and two slots for cards along its side, a socket for a television in its dark end. Measured on a photograph. */
export function hub(): Gadget {
  const [L, H, D] = [112, 13, 42];
  const mat: Material = "hub-grey";
  const { length, thick } = WIRES["usb-c-hub"];
  const points = comesRound([-L / 2 - 6, 6.5, 0], 46, 4, length);
  const [px] = points[points.length - 1];
  const side = (x: number) => facing.front(x, H / 2, D / 2);
  const plan = roundRect(L, D, 7, 8);
  // the end that is not metal: the plan from where the round corners begin
  const dark = plan.filter(([x]) => x > L / 2 - 7.01).sort((a, b) => a[1] - b[1]);
  return {
    pieces: [
      lead("card-slate", points, thick),
      ...trailing([
        pushed(mat, roundRect(12.4, 7, 3.4, 6), 23, 0.8, facing.right(px, 4, 46), { weight: 1 }),
        sheet("card-slate", roundRect(11, 5.6, 2.7, 6), facing.right(px + 23, 4, 46), { weight: 0.3, lift: 0.04 }),
        ...plugC(facing.right(px + 23, 4, 46)),
      ]),
      stud("card-slate", 3, 7, 0.6, facing.left(-L / 2 + 0.5, 6.5, 0), { weight: 0.6 }, 24),
      stood(mat, plan, H, 0.6, place(), { weight: 1.6 }),
      stood("card-slate", inset([[L / 2 - 7, -D / 2], ...dark.slice(1, -1), [L / 2 - 7, D / 2]], -0.18), H - 1.4, 0, place(0, 0.7, 0), { weight: 0.6 }),
      ...usbSocket(side(-43), "connector-usb3"),
      ...usbSocket(side(-24), "connector-usb3"),
      cardSlot(side(3), 26, 3),
      cardSlot(side(29), 12.6, 2),
      ...hdmiSocket(facing.right(L / 2 + 0.18, H / 2, 0)),
      ...[-1, 1].map((s) => bar("plastic-char", 60, 0.8, 3, 0.3, place(0, 0.1, s * 14), { weight: 0, only: "mesh" })),
    ],
    prints: [{ id: "top", at: [0, H + 0.05, 0], turn: [-90, 0, 0], w: 80, h: 26 }],
  };
}

/** The silver reader of memory cards: four slots, two above two, between an upper and a lower shell, and the small socket for its cable behind. Measured on a photograph. */
export function cardReader(): Gadget {
  const [L, H, D] = [100, 20, 60];
  const mat: Material = "reader-silver";
  const plan = roundRect(L, D, 6, 7);
  const face = (x: number, y: number) => facing.front(x, y, D / 2 - 1.5);
  return {
    pieces: [
      stood("reader-shade", inset(plan, 1.5), H - 6, 0, place(0, 3, 0), { weight: 0.7 }),
      stood(mat, plan, 4, 1, place(), { weight: 1.6 }),
      stood(mat, plan, 5, 1.8, place(0, H - 5, 0), { weight: 1.6 }),
      // the sides are whole: only the front lies back between the two shells
      stood(mat, plan.map(([x, y]): Point => [x, Math.max(y, -D / 2 + 6)]), H - 7, 0, place(0, 3.5, 0), { weight: 0 }),
      bar(mat, 6, H - 7, 5, 0.8, place(-1, H / 2 - 0.5, D / 2 - 2.8), { weight: 0.6 }),
      stud("led-green", 1.2, 0.5, 0.2, facing.front(-1, 10, D / 2 - 0.3), { weight: 0.3 }, 18),
      cardSlot(face(-26, 11.6), 43.6, 4.2),
      cardSlot(face(-26, 6.4), 38, 2.4),
      cardSlot(face(23.5, 11.8), 25, 3),
      cardSlot(face(23.5, 6.4), 22.6, 3.4),
      ...[-1, 1].map((side) => seam([[-24, 0], [24, 0]], 0.4, (side > 0 ? facing.right : facing.left)((side * L) / 2, 9.4, 0), { mat: "reader-shade", weight: 0.3 })),
      sheet("steel", roundRect(8.4, 4.4, 0.8, 2), facing.back(26, 9.5, -D / 2), { weight: 0.4, lift: 0.05 }),
      sheet("hole", roundRect(7.4, 3.4, 0.5, 2), facing.back(26, 9.5, -D / 2), { weight: 0, lift: 0.1 }),
      ...[-1, 1].flatMap((x) => [-1, 1].map((z) => stud("rubber", 3.4, 0.4, 0.1, facing.bottom(x * 40, 0.3, z * 21), { weight: 0, only: "mesh" }, 20))),
    ],
    prints: [{ id: "top", at: [0, H + 0.05, 0], turn: [-90, 0, 0], w: 70, h: 34 }],
  };
}

/** A key and a keyhole: the label of the software key. */
const keyLabel = (w: number, h: number, lay: Laying) =>
  label(roundRect(w, h, 0.6, 2), ["#d9d2b4", "#1f6b58", "#e0a93a", "#8f5f16", "#d9d2b4"], [
    { ink: 1, of: [box(-w / 2 + 1.4, -h / 2 + 1.4, w / 2 - 1.4, h / 2 - 1.4)] },
    { ink: 2, of: [circle(6.6, 36, -11, 1), box(-6, -0.6, 15, 2.6), box(7, -4.6, 9.4, 0), box(11.4, -5.6, 14, 0)] },
    { ink: 3, of: [box(-5, -0.6, 15, 0.1), ...[45, 135, 225, 315].map((a) => turn(box(-0.7, -0.7, 0.7, 0.7), a, -11 + 5 * Math.cos((a * Math.PI) / 180), 1 + 5 * Math.sin((a * Math.PI) / 180)))] },
    { ink: 1, of: [circle(2.9, 28, -12, 1)] },
    { ink: 4, of: [circle(1.6, 20, 0, 7), [[-1.4, 4], [1.4, 4], [0.6, 6.8], [-0.6, 6.8]]] },
  ], lay);

/** The software key: a green case with a connector at each side, to go between the computer's printer socket and the printer's cable. Measured on a photograph; the socket behind is the standard's. */
export function softwareKey(): Gadget {
  const [W, H, D] = [55, 17, 41];
  const lay: Laying = (pieces) => pieces.map((piece) => ({ ...piece, mesh: piece.mesh.clone().scale(1, 1, 0.5).translate(0, 0, 0.03), at: facing.top(0, H, 0) }));
  const mat: Material = "key-green";
  const pieces: Piece[] = [
    ...dSub(facing.back(0, H / 2, -D / 2), false),
    ...dSub(facing.front(0, H / 2, D / 2), true),
    stood(mat, roundRect(W, D, 1.2, 3), H / 2 - 0.2, 0.9, place(), { weight: 1.4 }),
    stood("key-green-shade", roundRect(W - 0.8, D - 0.8, 1, 3), 1, 0, place(0, H / 2 - 0.5, 0), { weight: 0, only: "mesh" }),
    stood(mat, roundRect(W, D, 1.2, 3), H / 2 - 0.1, 0.9, place(0, H / 2 + 0.1, 0), { weight: 1.4 }),
  ];
  return { pieces, sticker: keyLabel(46, 29, lay), prints: [{ id: "sticker", at: [0, H, 0], turn: [-90, 0, 0], w: 42, h: 24 }] };
}

export const USB_ADAPTERS: Readonly<Record<string, Making>> = {
  "usb-ethernet-adapter": () => ethernetAdapter(),
  "usb-c-hdmi-adapter": () => hdmiAdapter(),
  "usb-c-hub": () => hub(),
  "usb-card-reader": () => cardReader(),
  "parallel-port-dongle": () => softwareKey(),
};
