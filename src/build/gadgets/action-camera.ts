// Dimensions, lens profiles, bay clearances and key travel are estimates from the listed views.
// Local +z points through the lens. A bay's frame looks out through its open door.
import { HATCHES, PACKS } from "../../camera-moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { port } from "../ports.ts";
import { bar, circle, facing, type Gadget, lit, moveAll, type Piece, place, type Point, roundRect, sheet, stud, turned } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { detail, fine, type Frame, hatch, loadPack, main, powerSign, ring, squareKey } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

export type Packs = Readonly<Record<string, () => Gadget>>;
export interface Camera {
  key: string;
  skin: Material;
  w: number;
  h: number;
  tip: number;
  front: number;
  lens: readonly [x: number, y: number, width: number];
  screen: readonly [x: number, y: number, width: number, height: number, activeY: number, size: number];
  style: "bottom" | "folding" | "round";
  trim: () => Piece[];
  fingers?: () => Record<string, Piece[]>;
}

const line = { only: "drawing", plain: true, weight: 0.55 } as const;

/** The camera faces are small enough for the fine lettering to be legible at drawing scale. */
export function legend(mat: Material, word: string, high: number, at: Frame, wide?: number): Piece[] {
  return printed(mat, word, high, at, { wide, tint: true, weight: 0.15 }).map((letter) => ({ ...letter, only: undefined }));
}

/** A window over a stepped barrel. Nothing spans the aperture until the curved element at the bottom. */
function optics({ lens: [x, y, w], front, tip, style, skin }: Camera): Piece[] {
  const round = style === "round";
  const r = w / 2;
  const at = place(x, y, front);
  const depth = tip - front;
  const outer = round ? circle(r, 48) : roundRect(w, w, w * 0.2, 5);
  const rim = round ? circle(r, 144).map(([u, v], i): Point => i % 3 === 0 ? [u * 0.977, v * 0.977] : [u, v]) : outer;
  const window = round ? circle(r - 1.4, 40) : roundRect(w - 3.4, w - 3.4, w * 0.15, 4);
  const frame = style === "bottom" ? skin : "plastic-black";
  const bore = round ? 12.6 : 10.9;
  const radii = [bore, bore * 0.84, bore * 0.69, bore * 0.51, 4.1];
  const bands: Material[] = ["case-black", "rubber", "lens-coating", "black-glass"];
  const inset = round ? circle(r - 2.5, 40) : roundRect(w - 6.2, w - 6.2, 3.1, 5);
  const pieces: Piece[] = [
    body(frame, rim, -0.6, depth, { holes: [window], front: 0.65, back: 0.55, steps: 2 }, place(), detail),
    body(frame, outer, -0.6, depth, {}, place(), { ...line, weight: 1.25 }),
    body("black-glass", window, 0, depth - 0.36, { holes: [inset] }, place(), detail),
    body("plastic-black", inset, 0, depth - 0.62, { holes: [circle(bore, 32)] }, place(), detail),
    sheet("lens-cover", window, place(0, 0, depth - 0.16), { ...detail, lift: 0 }),
    sheet("black-glass", window, place(0, 0, depth), { ...line, tint: true }),
    sheet("plastic-black", inset, place(0, 0, depth + 0.02), { ...line, weight: 0.3 }),
  ];
  for (const [i, mat] of bands.entries()) {
    pieces.push(body(mat, circle(radii[i], 32), 0, depth - 0.8 - i * 0.86, { holes: [circle(radii[i + 1], 32)], front: 0.22, steps: 1 }, place(), detail));
    pieces.push(sheet(mat, circle(radii[i], 36), place(0, 0, depth + 0.04 * (i + 1)), { ...line, tint: true, weight: i % 2 ? 0.16 : 0.44 }));
  }
  pieces.push(
    turned("lens-coating", [[4.1, 0], [4.1, 1], [3.7, 1.5], [2.7, 1.94], [0.1, 2.2]], place(0, 0, 0, 90), detail, 24),
    turned("black-glass", [[2.65, 1.95], [1.7, 2.22], [0, 2.36]], place(0, 0, 0, 90), detail, 24),
    sheet("glass-purple", circle(0.74, 12, -1.2, 1.1), place(0, 0, 2.32), detail),
    sheet("pcb-green-gloss", circle(0.44, 10, 0.6, -0.7), place(0, 0, 2.39), detail),
    sheet("glass-purple", circle(3.6, 24), place(0, 0, depth + 0.2), { ...line, weight: 0.3 }),
    sheet("black-glass", circle(2.65, 20), place(0, 0, depth + 0.22), { ...line, tint: true, weight: 0 }),
    strokes("glass-purple", [circle(7.6, 32).slice(5, 12)], 0.45, place(0, 0, depth + 0.22), { only: "drawing", tint: true }),
    sheet("pcb-green-gloss", circle(0.58, 10, 0.9, -0.7), place(0, 0, depth + 0.25), { ...line, weight: 0, tint: true }),
    sheet("plastic-white", circle(0.7, 8, -1.1, 1.1), place(0, 0, depth + 0.25), { ...line, tint: true }),
  );
  return moveAll(at, pieces);
}

function display(at: Frame, w: number, h: number, kind: "finder" | "recording" | "status"): Piece[] {
  const rear = kind === "finder";
  const ink = kind === "status" ? "case-black" : "plastic-white";
  const counter = rear ? h * 0.42 : h * 0.08;
  const y = rear ? h * 0.42 : h * 0.36;
  const text = (word: string, high: number, up: number) => printed(ink, word, high, place(0, up, 0.27), { only: "drawing", tint: true });
  return moveAll(at, [
    lit(w, h, place(0, 0, 0.14), { kind, radius: 1.1, pixels: [Math.round(320 * w / h), 320] }),
    ...text("00:18", h * (rear ? 0.08 : 0.18), counter),
    ...text("4K 30", h * (rear ? 0.08 : 0.11), -h * (rear ? 0.42 : 0.31)),
    sheet(kind === "status" ? ink : "button-red", circle(h * 0.038, 10, -0.38 * w, y), place(0, 0, 0.27), { ...line, tint: true }),
    sheet(ink, roundRect(w * 0.16, h * 0.08, 0.25, 2), place(w * 0.31, y, 0.27), { ...line, holes: [roundRect(w * 0.135, h * 0.054, 0.12, 1)], weight: 0, tint: true }),
    sheet(ink, roundRect(w * 0.083, h * 0.036, 0.08, 1), place(w * 0.29, y, 0.28), { ...line, weight: 0, tint: true }),
  ]);
}

function screens({ screen: [x, y, width, height, activeY, size], front, tip, style, w, h }: Camera): Piece[] {
  const early = style === "bottom";
  const rear = facing.back(0, h / 2, -tip);
  const bw = w - 7.6;
  const bh = h - 7.4;
  return [
    sheet("black-glass", roundRect(width, height, early ? 1.6 : 3.3), place(x, y, front), fine),
    ...display(place(x, activeY, front), size, size, early ? "status" : "recording"),
    sheet("black-glass", roundRect(bw, bh, 3.6), rear, fine),
    ...display(rear.clone().multiply(place(2.2)), bw - 8.6, bh - 3.6, "finder"),
    ...printed("plastic-grey", style === "round" ? "DJI" : "GoPro", 1.9, rear.clone().multiply(place(-bw / 2 + 2.9, -bh / 4, 0.1)), { turn: 90, only: "mesh" }),
    sheet("button-red", circle(0.49, 8), rear.clone().multiply(place(-bw / 2 + 3, bh / 2 - 4, 0.1)), detail),
  ];
}

/** Leave the middle open for a sleeve with a through cut the size of the pack. */
function shell({ w, h, style, skin, tip, front, key }: Camera): Piece[] {
  const bottom = style === "bottom";
  const folding = style === "folding";
  const r = bottom ? 3.5 : folding ? 4 : 3.6;
  const backSeam = -tip + 3;
  const faceSeam = front - 3.8;
  const outline = plate(-w / 2, 0, w / 2, h, r, 5);
  const waist = [...outline];
  const { end: [ex, ey, ez], battery } = HATCHES[key];
  const [length, thick, width] = PACKS[battery];
  const reach = bottom ? ey : ex + w / 2;
  const half = width / 2 + 0.26;
  const halfZ = thick / 2 + 0.22;
  if (bottom) waist.push([-27.3, 0], [-27.3, ey], [4.6, ey], [4.6, 0]);
  else waist.splice(18, 0, [ex, h - r], [ex, r]);
  if (folding) waist.push([-24, 0], [-24, 3.5], [24, 3.5], [24, 0]);
  const bay = bottom ? facing.bottom(ex, ey, ez) : facing.left(ex, ey, ez);
  const rim = bottom ? plate(-27.3 - ex, backSeam - ez, 4.6 - ex, faceSeam - ez) : plate(backSeam - ez, r - ey, faceSeam - ez, h - r - ey);
  const cut = bottom ? roundRect(half * 2, halfZ * 2, 1, 3) : roundRect(halfZ * 2, half * 2, 1, 3);
  const deep = Math.min(reach - 0.85, length - 0.15);
  const contacts = battery === "gopro-hero13-battery" ? 5 : 4;
  const card = bottom ? place(0, 8.02, deep) : place(halfZ + 1.8, 0, deep, 0, 0, 90);
  const inside: Piece[] = [
    body("plastic-black", rim, 0, deep, { holes: [cut] }, place(), detail),
    sheet("rubber", cut, place(), detail),
    ...port("microsd", card),
  ];
  if (folding) inside.push(...port("usb-c", place(0, 7.6 - ey, deep)));
  for (let i = 0; i < contacts; i++) {
    const offset = (i - (contacts - 1) / 2) * 20 / contacts;
    inside.push(bar("pad-gold", 4, 1.6, 0.34, 0.14, place(bottom ? offset : 0, bottom ? 0 : offset, 0.12, 0, 0, bottom ? 90 : 0), detail, 1));
  }
  return [
    body(skin, outline, -tip, backSeam, { back: 2.8 }, place(), detail),
    body(skin, waist, backSeam, faceSeam, {}, place(), detail),
    body(skin, outline, faceSeam, front, { front: 3 }, place(), detail),
    body(skin, outline, -tip, front, {}, place(), { ...main, plain: false, only: "drawing" }),
    ...moveAll(bay, inside),
  ];
}

/** A seal and recessed latch on opposite faces, with the screws on the inside. */
function cover(at: Frame, w: number, h: number, skin: Material, deep: number, latch: number): Piece[] {
  return moveAll(at, [
    body(skin, roundRect(w, h, 1.45, 3), -deep, 0.16, { front: 0.15, back: 0.2, steps: 2 }, place(), fine),
    sheet("rubber", roundRect(w - 1.3, h - 1.2, 1.25, 3), facing.back(0, 0, -deep), detail),
    ...[-1, 1].map((sign) => sheet("satin-grey", circle(0.8, 8), facing.back(0, sign * (h / 2 - 2.3), -deep - 0.05), detail)),
    sheet("rubber", roundRect(10.6, 5, 1.1, 3), place(0, latch, 0.16), fine),
    bar("plastic-grey", 9.6, 3.7, 0.84, 0.4, place(0, latch, 0.28), fine, 1),
    ...[-1, 0, 1].map((i) => bar("rubber-grey", 7.5, 0.25, 0.19, 0.09, place(0, latch + i * 0.8, 0.7), detail, 1)),
  ]);
}

function batteryDoor({ style, w, h, skin, front, tip }: Camera): Piece[] {
  const z = (front - tip - 0.8) / 2;
  const width = tip + front - 7;
  if (style === "bottom") return cover(facing.bottom(-11.35, 0, z).multiply(place(0, 0, 0, 0, 0, -90)), width, 31.7, skin, 1.3, -9);
  const round = style === "round";
  const parts = cover(facing.left(-w / 2, h / 2, z), width, h - (round ? 7.4 : 8.2), skin, round ? 0.48 : 1.35, round ? -10 : -15);
  if (round) parts.push(...printed("band-grey", "DJI", 2.8, facing.left(-w / 2 - 0.17, 23, -3.8), { wide: 7 }));
  return parts;
}

function keys({ style, w, h }: Camera): Piece[] {
  const early = style === "bottom";
  const round = style === "round";
  const top = facing.top(round ? -21 : -14.8, h, -3.6);
  const side = early ? facing.left(-w / 2, 14, -3.5) : facing.right(w / 2, round ? 32 : 21, -3.5);
  const size = early ? 8.6 : 11;
  const press = { names: ["shutter"], travel: 0.7 };
  return [
    ...(round ? [
      stud("rubber", 6.8, 0.16, 0.08, top, fine, 28),
      stud("plastic-grey", 6.45, 0.95, 0.43, top, { ...fine, press }, 28),
      strokes("player-orange", ring(3), 0.56, top, { press }, 0.98),
    ] : squareKey("shutter", top, early ? 12.8 : 15, early ? 12.8 : 14, 0.94, { lines: ring(3.7), thick: 0.46, mat: "button-red" })),
    ...squareKey(round ? "quick-switch" : "mode", side, size, size, 0.78, { lines: powerSign(0, 1.3, 1.85), thick: 0.4, mat: "rubber-grey" }),
    ...printed("band-grey", round ? "QS" : "mode", round ? 2 : 1.25, side.clone().multiply(place(0, -2.3, 0.78)), { press: { names: [round ? "quick-switch" : "mode"], travel: 0.5 } }),
  ];
}

export function actionCamera(camera: Camera, packs: Packs): Making {
  const { key, w, style, skin } = camera;
  return (_lay, state) => {
    const pieces = [...shell(camera), ...screens(camera), ...optics(camera), ...keys(camera), ...camera.trim()];
    const moving = camera.fingers?.() ?? {};
    if (style !== "folding") {
      const early = style === "bottom";
      const z = early ? -4 : -3;
      pieces.push(...port("usb-c", place(w / 2, early ? 14 : 14.4, z, 0, 90, 90)));
      if (early) pieces.push(...port("micro-hdmi", place(w / 2, 24, z, 0, 90, 90)));
      moving["port-door"] = cover(facing.right(w / 2 + 0.45, early ? 19 : 14.4, z), 14, early ? 22.8 : 16.6, skin, 0.4, early ? 6 : 4);
    }
    const model: Doored = { pieces, compactNormals: true };
    for (const [name, parts] of Object.entries(moving)) {
      if (opens(state, name)) model.doors = [...(model.doors ?? []), doorOf(key, name, state, { pieces: parts })];
      else pieces.push(...parts);
    }
    hatch(model, key, state, { pieces: batteryDoor(camera) }, style !== "bottom");
    loadPack(model, key, packs[HATCHES[key].battery](), state);
    return model;
  };
}
