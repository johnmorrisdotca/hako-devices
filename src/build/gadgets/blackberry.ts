import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import {
  bar, circle, dots, facing, grid, inset, type Piece, place, type Point,
  pushed, roundRect, sheet, stud, turned,
} from "../solid.ts";
import { caps, keycaps, navigation } from "./blackberry-keys.ts";
import { contour, HANDSETS, type Handset } from "./blackberry-rows.ts";
import { plate } from "./flat-shell.ts";
import { filleted, oval, type PhoneKey, plateOn } from "./phone-parts.ts";
import { body, eased } from "./pocket-parts.ts";

const fine = { only: "mesh" as const };
const press = (name: string, travel = 0.48) => ({ names: [name], travel });

function rear(row: Handset, outline: Point[], back: number): Piece[] {
  const { kind, size: [w, , h] } = row;
  const wide = kind === "wide";
  const tall = kind === "tall";
  const pager = wide || tall;
  const storm = kind === "storm";
  const camera = !pager && kind !== "bar";
  const x = w / 2;
  const cover = wide ? plate(-36, 6, 34, 37, 4, 3)
    : tall ? plate(-31, 55, 31, 110, 4, 3)
    : plate(-x + 3.6, storm ? 19 : 10, x - 3.6, h - (camera ? 14 : 11), 4, 3);
  const latch = plate(-10.4, 19.6, 10.4, 23.6, 1.55, 2);
  const holes = [inset(cover, -0.24)];
  const mat: Material = wide ? "phone-navy" : pager ? "plastic-char" : "plastic-black";
  const pieces: Piece[] = [];
  const lensX = storm ? 10 : 8.8;
  const cy = h - 7.7;
  const lens = circle(3.44, 18, lensX, cy);
  const flash = plate(-12.2, cy - 2, -8.2, cy + 2, 0.8, 2);
  if (camera) holes.push(lens, flash);
  pieces.push(
    body(mat, outline, back, back + 2.4, { back: 2, holes }, place(), {
      line: eased(outline, back, back + 2.4, { holes: [holes[0]] }),
    }),
    body(storm ? "player-key-shade" : mat, cover, back + 0.12, back + 2.4,
      { back: 0.6, holes: storm ? [latch] : [] }, place(), { plain: true, weight: 0.6 }),
  );
  if (storm) pieces.push(plateOn("plastic-black", inset(latch, 0.22), back - 0.22, back + 2.4, 0.4));
  if (camera) {
    pieces.push(
      body("player-key-shade", inset(lens, 0.13), back + 0.04, back + 2.4,
        { back: 0.35, holes: [circle(2.4, 16, lensX, cy)] }, place(), { weight: 0.55 }),
      stud("black-glass", 2.27, 1.85, 0.32, facing.back(lensX, cy, back + 2.4), { weight: 0.45 }, 16),
      sheet("lens-grey", circle(0.88, 12), facing.back(lensX, cy, back + 0.55), fine),
      body("player-white", inset(flash, 0.14), back + 0.18, back + 2.4, { back: 0.36 }, place(), { weight: 0.45 }),
    );
  }
  return pieces;
}

function sides({ kind, size: [w, , h] }: Handset): Piece[] {
  const x = w / 2;
  const parts: Piece[] = [];
  const key = (side: -1 | 1, y: number, length: number, name: string, z = 0) => {
    const at = side === 1 ? facing.right(x - 0.55, h - y, z) : facing.left(-x + 0.55, h - y, z);
    parts.push(pushed("player-key", roundRect(2.35, length, 0.83, 2), 1.15, 0.38, at, { weight: 0.45, press: press(name) }));
  };
  if (kind === "bar" || kind === "pearl") {
    const port = facing.left(-x, h - 30, 0);
    const slot = roundRect(3.3, 7.7, 0.68, 2);
    parts.push(
      sheet("hole", circle(1.78, 18), facing.left(-x, h - 19.2, 0), { weight: 0.45 }),
      body("player-black", inset(slot, -0.52), 0, 0.56, { front: 0.31, holes: [slot] }, port, { weight: 0.48 }),
      sheet("hole", slot, port, { lift: 0.02, ...fine }),
      bar("player-key-shade", 0.65, 5.85, 0.4, 0.18, facing.left(-x - 0.24, h - 30, 0), fine),
    );
    key(-1, 57, 10.5, "side");
    if (kind === "bar") {
      for (const y of [76, 81.3]) {
        parts.push(pushed("player-brass", roundRect(2.4, 4.7, 0.62, 2), 0.54, 0.26,
          facing.left(-x + 0.48, h - y, 0), { weight: 0.42 }));
      }
    } else {
      key(1, 27, 8, "volume-up");
      key(1, 35.6, 8, "volume-down");
      key(1, 68.5, 9.8, "camera");
    }
  }
  if (kind === "tour") key(1, 54, 10.2, "side");
  if (kind === "storm") {
    key(-1, 28, 8.3, "volume-up");
    key(-1, 37, 8.3, "volume-down");
    key(-1, 65, 9.5, "camera");
  }
  if (kind === "tall") {
    const slot = roundRect(23.7, 2.3, 0.42, 2);
    const port = facing.bottom(0, 1.9, 0);
    parts.push(
      body("player-key-shade", roundRect(25.6, 3.9, 0.65, 2), 0, 1.9, { front: 0.36, holes: [slot] }, port, { weight: 0.55 }),
      sheet("hole", slot, port, { lift: 0.04, weight: 0.48 }),
      bar("player-brass", 20.2, 0.4, 0.35, 0.14, facing.bottom(0, 0.65, 0), fine),
    );
  }
  return parts;
}

function wheel(row: Handset, face: number, holes: Point[][]): Piece[] {
  const wide = row.kind === "wide";
  const x = wide ? 39.6 : 34.9;
  const y = row.size[2] - (wide ? 13.8 : 22.8);
  const r = wide ? 5.1 : 5.55;
  const width = wide ? 3.55 : 3.1;
  const z = face - r + 1.25;
  holes.push(plate(x - width / 2 - 0.35, y - r - 0.55, x + width / 2 + 0.35, y + r + 0.55, 1.17, 2));
  const parts: Piece[] = [
    turned("plastic-black", [[r - 0.4, -width / 2], [r, -width / 2 + 0.45], [r, width / 2 - 0.45], [r - 0.4, width / 2]],
      place(x, y, z, 0, 0, -90), { weight: 0.65, press: press("wheel") }, 20, 10),
  ];
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.42;
    const rib = bar("plastic-graphite", width - 0.35, 0.57, 0.47, 0.21,
      place(x, y + r * Math.sin(a), z + r * Math.cos(a)), { ...fine, press: press("wheel") });
    rib.mesh.rotateX(-a);
    parts.push(rib);
  }
  if (!wide) parts.push(pushed("plastic-black", roundRect(3.4, 6.8, 1.1, 2), 1.15, 0.38,
    facing.right(38.35, row.size[2] - 38.5, face - 3.4), { weight: 0.45, press: press("back") }));
  return parts;
}

function receiver(row: Handset, face: number, holes: Point[][]): Piece[] {
  const { kind, size: [w, , h] } = row;
  const bar = kind === "bar";
  const pearl = kind === "pearl";
  const y = h - (bar ? 7.2 : 7.8);
  const length = pearl ? 13.2 : 15.1;
  const opening = plate(-length / 2, y - 1.3, length / 2, y + 1.3, 1.13, 3);
  const light = oval(w * 0.285, y, 0.82, 1.5, 12);
  holes.push(opening, inset(light, -0.14));
  const parts: Piece[] = [
    plateOn("player-key-shade", inset(opening, 0.15), face - 0.78, face - 0.33, 0.2),
    dots("hole", 0.155, grid(pearl ? 23 : 26, 3, 0.51, 0.46, { stagger: true }), place(0, y, face - 0.31), { ...fine, seg: 5 }),
    plateOn("pale-glass", light, face - 0.8, face - 0.09, 0.31),
  ];
  if (bar) {
    const trim = filleted([[-12.2, y + 1.8], [12.2, y + 1.8], [10, y - 3.8], [-10, y - 3.8]], 1.65, 25);
    parts.push(body("player-mirror", trim, face - 0.24, face + 0.32, { front: 0.29, holes: [opening] },
      place(), { weight: 0.55 }));
  }
  return parts;
}

function ball(row: Handset, keys: PhoneKey[], face: number): Piece[] {
  const cap = keys.find((key) => key.name === "navi");
  if (!cap?.pivot) return [];
  const [, y] = cap.pivot;
  const pearl = row.kind === "pearl";
  const button = { weight: 0.48, press: press("navi") };
  if (row.kind === "torch") {
    return [pushed("black-glass", roundRect(7.3, 7.3, 1.25, 2), 0.73, 0.34, place(0, y, face + 0.29), button)];
  }
  const r = pearl || row.kind === "bar" ? 3.3 : 2.94;
  return [
    stud("player-black", r + 0.58, 0.52, 0.24, place(0, y, face + 0.35), button, 16),
    turned(pearl ? "player-white" : "plastic-graphite",
      [[r, 0], [r * 0.98, 0.52], [r * 0.86, 1.12], [r * 0.63, 1.65], [r * 0.33, 1.98], [0.01, 2.1]],
      place(0, y, face + 0.73, 90), { ...button, plain: true }, 16, 10),
  ];
}

function front(row: Handset, outline: Point[], face: number, keys: PhoneKey[]): Piece[] {
  const { kind, size: [, , h], glass: [left, top, right, bottom] } = row;
  const wide = kind === "wide";
  const tall = kind === "tall";
  const pager = wide || tall;
  const storm = kind === "storm";
  const mat: Material = wide ? "phone-navy" : tall ? "plastic-char" : "plastic-gloss";
  const holes = keys.map(({ outline }) => inset(outline, -0.12));
  const window = plate(left, h - bottom, right, h - top, pager ? 0.95 : 0.56, 2);
  const parts = pager ? wheel(row, face, holes) : receiver(row, face, holes);
  const opening = inset(window, -0.16);
  if (pager) {
    const trim = wide ? plate(-36.4, 34.6, 31.6, 59.7, 1.6, 3)
      : plate(-32.2, 51.8, 32.2, 112.6, 2.1, 3);
    holes.push(inset(trim, -0.18));
    parts.push(body(tall ? "player-key" : "plastic-char", trim, face - 0.84, face + 0.16,
      { front: 0.44, holes: [opening] }, place(), { weight: 0.6, plain: true }));
  } else holes.push(opening);
  const faceplate = pager ? outline : inset(outline, 1.35);
  if (!pager) {
    const span = row.size[0] / 2 - 2.6;
    const seams = kind === "tour" ? [15.9, 59.4] : kind === "pearl" ? [] : kind === "bar" ? [57.55] : [13.3, bottom + 2.9];
    for (const depth of seams) {
      const seam = plate(-span, h - depth - 0.14, span, h - depth + 0.14, 0.12, 1);
      holes.push(seam);
      parts.push(sheet("hole", seam, place(0, 0, face - 0.86), { weight: 0.28 }));
    }
  }
  const screen = plateOn("black-glass", window, face - 0.83, face, 0.32, 0.55);
  const shell = body(mat, faceplate, face - 0.86, face,
    { front: 0.78, holes }, place(), { line: eased(faceplate, face - 0.86, face), plain: true });
  if (kind === "bar") parts.push(sheet("hole", circle(0.67, 12), place(26, h - 98.2, face), { weight: 0.4 }));
  if (kind === "pearl") {
    parts.push(plateOn("player-key", plate(-15.6, 7.9, 15.6, 15.3, 1.3, 2), face - 0.25, face + 0.22, 0.22));
  }
  return [shell, storm ? { ...screen, press: press("screen", 0.3) } : screen, ...parts, ...caps(row, keys, face), ...ball(row, keys, face)];
}

function slider(key: string, row: Handset, state: Parameters<Making>[1]): Doored {
  const outline = contour(row);
  const face = -0.89;
  const deck = inset(outline, 1.1);
  const keys = keycaps(row);
  const open = opens(state, "keyboard");
  const base: Piece[] = [
    ...rear(row, outline, -7.3),
    body("plastic-char", outline, -4.9, face - 0.86, { front: 0.62 }, place(), { plain: true }),
    body("plastic-black", deck, face - 0.86, face, { holes: keys.map((k) => inset(k.outline, -0.12)), front: 0.6 },
      place(), { plain: true, line: eased(deck, face - 0.86, face) }),
  ];
  const inside: Piece[] = [
    ...caps(row, keys, face),
    bar("player-key-shade", 42, 58, 0.42, 0.2, place(0, 70, face + 0.2), { weight: 0.45 }),
    bar("plastic-char", 12, 46, 0.36, 0.17, place(0, 68, face + 0.56), fine),
  ];
  for (const x of [-23.6, 23.6]) {
    inside.push(bar("player-mirror", 2.2, 64, 0.85, 0.4, place(x, 70, face + 0.4), { weight: 0.45 }));
  }
  base.push(...inside.map((p): Piece => open || p.is !== "solid" ? p : { ...p, ...fine }));
  const tracks = [-23.6, 23.6].map((x) => plate(x - 1.55, 9, x + 1.55, 76, 0.65, 2));
  const upper: Piece[] = [
    body("player-key", outline, 0.4, 5.61, { back: 1.05, front: 1.45 }, place(), { plain: true }),
    body("player-black", inset(outline, 1.42), 0.14, 0.4, { holes: tracks }, place(), fine),
    ...tracks.map((track) => sheet("hole", track, facing.back(0, 0, 0.4), { ...fine, lift: 0.01 })),
    ...front(row, outline, 6.47, navigation(row)),
  ];
  if (!open) return { pieces: [...base, ...upper] };
  const door = doorOf(key, "keyboard", state, { pieces: upper });
  return { pieces: base, doors: [{ ...door, pressed: state?.pressed ?? (state?.live ? [] : undefined) }] };
}

function handset(key: string, row: Handset): Making {
  return (_, state) => {
    if (row.kind === "torch") return slider(key, row, state);
    const { kind, size: [, d] } = row;
    const outline = contour(row);
    const pager = kind === "wide" || kind === "tall";
    const face = d / 2 - 0.89;
    const mat: Material = kind === "wide" ? "phone-navy" : pager ? "plastic-char" : "player-key-shade";
    const keys = keycaps(row);
    if (!pager) keys.push(...navigation(row));
    const rim = body(mat, outline, 2.4 - d / 2, face - 0.86,
      { back: 0.38, front: pager ? 0.45 : 1.28 }, place(), { plain: true });
    return { pieces: [...rear(row, outline, -d / 2), rim, ...front(row, outline, face, keys), ...sides(row)] };
  };
}

export const BLACKBERRY_GADGETS: Readonly<Record<string, Making>> = Object.fromEntries(
  Object.entries(HANDSETS).map(([key, row]) => [key, handset(key, row)]),
);
