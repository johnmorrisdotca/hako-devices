import type { Material } from "../kit.ts";
import { roundButton } from "../buttons.ts";
import { atDepth, circle, inset, type Piece, place, type Point, type Press, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { facingOut } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { hdmiSocket, mainsSocket, netSocket, seam, usbSocket } from "./parts.ts";
import { actions, detail, directions } from "./playstation-controls.ts";
import { socketC } from "./usb-parts.ts";

type Frame = ReturnType<typeof place>;

/** A cut face over the darker bed of the openings. The local origin is on the outer face. */
export function face(mat: Material, outline: Point[], depth: number, holes: Point[][], at: Frame, edge = 0.5) {
  return solid(mat, layer(outline, -depth, 0, holes, [0, edge]), at, {
    plain: true, weight: 1.2, line: skin([atDepth(outline, -depth), atDepth(outline, 0)]),
  });
}

export const well = (x: number, y: number, w: number, h: number, r: number) =>
  plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2, r, 2);

export function glass(w: number, h: number, at: Frame, radius = 1) {
  const rim = roundRect(w, h, radius, 3);
  return [
    sheet("hole", rim, at, { ...detail, lift: -0.35 }),
    sheet("screen-glass", inset(rim, 0.55), at, { weight: 0.8, lift: -0.12 }),
  ];
}

const sockets = {
  usb: { w: 15, h: 7.4, parts: usbSocket },
  c: { w: 11, h: 5.6, parts: socketC },
  hdmi: { w: 16, h: 7.2, parts: hdmiSocket },
  net: { w: 17, h: 14.5, parts: netSocket },
  power: { w: 20, h: 12.5, parts: mainsSocket },
};

export function port(kind: keyof typeof sockets, at: Frame): Piece[] {
  const { w, h, parts } = sockets[kind];
  const opening = roundRect(w, h, kind === "c" ? 2.5 : 0.8, 1);
  const bed = at.clone().multiply(place(0, 0, -1.6));
  return [
    face("console-night", inset(opening, -1), 1.6, [opening], at, 0.35),
    ...parts(bed),
  ];
}

export function cap(name: string, at: Frame, w: number, h: number, mat: Material, travel = 0.5) {
  const outline = roundRect(w, h, Math.min(1.8, h / 2 - 0.1), 2);
  return pushed(mat, outline, 1.35, 0.4, at, {
    weight: 0.5, plain: true, press: { names: [name], travel },
  }, 1);
}

export function slider(name: string, at: Frame, mat: Material): Piece[] {
  const axis = at.clone().multiply(place(0, 0, 0, 0, 90));
  const key = cap(name, at, 4.5, 9, mat, 1.2);
  const front = at.clone().multiply(place(0, 0, 1.4));
  return [
    sheet("hole", roundRect(6, 14, 2, 2), at, detail),
    facingOut(key, axis),
    ...[-1.8, 0, 1.8].map((y) => facingOut(seam([[-1.5, y], [1.5, y]], 0.3, front, { ...detail, press: key.press }), axis)),
  ];
}

export function pad(at: Frame, left: boolean, size: number, mat: Material, ink: Material): Piece[] {
  const keys = left ? directions(at, size / 10) : actions(at, size * 0.66, size * 0.32, ink);
  return keys.map((piece) => {
    if (piece.is !== "solid" || !piece.press) return piece;
    if (piece.mat === "plastic-gloss") {
      if (left) return { ...piece, mat };
      return { ...piece, mat, mesh: roundButton(size * 0.32, 1.8, { edge: 0.8, dome: 0.3, seg: 14 }) };
    }
    return { ...piece, mat: ink, ...detail };
  });
}

export function thumb(at: Frame, r: number, mat: Material, name: string, tall = false): Piece[] {
  const side = name[0];
  const press: Press = tall
    ? { names: [`${side}-up`, `${side}-down`, `${side}-left`, `${side}-right`, name], travel: 2.7, click: 1.1, tilt: Math.asin(2.7 / 13) }
    : { names: [name], travel: 0.6 };
  const profile: Point[] = tall
    ? [[r, 0], [r * 0.92, 2], [r * 0.46, 3], [r * 0.46, 10], [r * 0.94, 11], [r, 12], [r, 14], [r * 0.9, 15], [r * 0.7, 15], [0.2, 14]]
    : [[r - 0.3, 0], [r, 0.6], [r, 1.8], [r - 0.45, 2.4], [r - 1, 2.6], [0.2, 2.6]];
  const turn = at.clone().multiply(place(0, 0, 0, 90));
  const top = turned(mat, profile, turn, { weight: 0.7, plain: true }, 20, 12);
  const pieces: Piece[] = [{ ...facingOut(top, at), press }];
  if (!tall) {
    const front = at.clone().multiply(place(0, 0, 2.62));
    for (let i = -3; i <= 3; i++) {
      const y = i * r / 4;
      const x = Math.sqrt((r - 1) ** 2 - y * y);
      pieces.push(seam([[-x, y], [x, y]], 0.18, front, { mat: "console-slate", ...detail, press }));
    }
  }
  return pieces;
}

export function holes(at: Frame, r: number, gap: number): Piece[] {
  return [[-gap, 0], [gap, 0], [0, gap], [0, -gap]].map(([x, y]) =>
    sheet("hole", circle(r, 10, x, y), at, detail));
}
