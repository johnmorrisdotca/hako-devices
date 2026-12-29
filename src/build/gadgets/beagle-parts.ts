import { circle, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { at, type Face, mouth } from "./sbc-connectors.ts";
import { batch, detail, part, pitch, silk } from "./sbc-parts.ts";

export function switchKey(face: Face, x: number, y: number, name: string, white = true): Piece[] {
  const frame = at(face, x, y);
  const ring = circle(1.84, 10);
  return [
    part(frame, "plastic-black", [0, 0, 6, 6], 1.7, 0, 0.45, detail),
    solid("steel", layer(roundRect(5.7, 5.7, 0.45, 1), 1.7, 2.35, [ring], [0, 0.16]), frame, {
      line: layer(roundRect(5.7, 5.7, 0), 2.35, 2.35),
    }),
    sheet("hole", ring, frame, { lift: 1.72, ...detail }),
    solid(white ? "plastic-white" : "plastic-black", layer(circle(1.57, 12), 1.77, 3.45, [], [0, 0.28]), frame, {
      press: { names: [name], travel: 0.25 }, line: layer(circle(1.57, 8), 1.77, 3.45),
    }),
    batch("alu", [-2.2, 2.2].flatMap(u => [-2.2, 2.2].map(v =>
      solid("alu", layer(circle(0.42, 6), 2.35, 2.52), place(u, v)))), frame),
  ];
}

export function pinRow(face: Face, x: number, y: number, count: number, turn: number): Piece[] {
  const base = at(face, x, y, 0, turn);
  const pins = pitch(-(count - 1) * 1.27, count, 2.54).flatMap(u => [-1.27, 1.27].map(v =>
    solid("steel", layer(roundRect(0.64, 0.64, 0), 2.35, 8.45, [], [0, 0.13]), place(u, v))));
  return [part(base, "plastic-black", [0, 0, count * 2.54, 5.08], 2.35), batch("steel", pins, base)];
}

export function female(face: Face, x: number, y: number, count: number, turn: number): Piece[] {
  const base = at(face, x, y, 0, turn);
  const w = count * 2.54;
  const gaps = pitch(-(count - 1) * 1.27, count, 2.54).flatMap(u =>
    [-1.27, 1.27].map(v => plate(u - 0.72, v - 0.72, u + 0.72, v + 0.72)));
  const outer = roundRect(w, 5.08, 0.38, 2);
  return [
    solid("plastic-black", layer(outer, 0, 8.5, gaps, [0, 0.24]), base, {
      line: layer(roundRect(w, 5.08, 0), 0, 8.5),
    }),
    batch("hole", gaps.map(gap => sheet("hole", gap, place(), { lift: 0.12 })), base),
    batch("contact-gold", gaps.map(gap => sheet("contact-gold", [
      gap[0], gap[1], [gap[1][0], gap[1][1] + 0.22], [gap[0][0], gap[0][1] + 0.22],
    ], place(), { lift: 1.3 })), base),
  ];
}

export function miniUsb(face: Face, x: number, y: number, turn: number): Piece[] {
  const port = mouth(face, x, y, 4.2, turn);
  const opening: Point[] = [[-3.4, -1.4], [3.4, -1.4], [3.4, 0.2], [2.6, 1.4], [-2.6, 1.4], [-3.4, 0.2]];
  return [
    solid("steel", layer(roundRect(8.4, 4.2, 0.48, 2), -8.7, 0, [opening], [0.2, 0.2]), port, {
      line: layer(roundRect(8.4, 4.2, 0), -8.7, 0, [opening]),
    }),
    sheet("hole", opening, port, { lift: -8.65, ...detail }),
    part(port, "usb-amber", [0, -0.45, 5.5, 0.95], 7.9, -8.7, 0.22, detail),
    batch("contact-gold", pitch(-1.6, 5, 0.8).map(u =>
      sheet("contact-gold", roundRect(0.38, 4, 0), place(u, 0.03, -3.1, -90), { lift: 0.01 })), port),
  ];
}

export function videoJack(face: Face, x: number, y: number, turn: number): Piece[] {
  const port = mouth(face, x, y, 12.3, turn);
  const opening = circle(4.6, 16);
  return [
    solid("steel", layer(roundRect(14.5, 12.3, 0.65, 2), -15, 0, [opening], [0.28, 0.28]), port, {
      line: layer(roundRect(14.5, 12.3, 0), -15, 0),
    }),
    solid("plastic-black", layer(circle(4.55, 16), -15, -0.65, [circle(3.85, 16)]), port, detail),
    solid("plastic-char", layer(circle(3.85, 16), -15, -5.8,
      [-1.7, 1.7].flatMap(u => [-1.45, 1.45].map(v => circle(0.58, 6, u, v)))), port, detail),
    part(port, "plastic-black", [0, -3.45, 2.5, 1.1], 5.2, -5.8, 0.24, detail),
    sheet("hole", opening, port, { lift: -14.9, ...detail }),
  ];
}

export function serial(face: Face, x: number, y: number): Piece[] {
  const port = mouth(face, x, y, 12.5, 90);
  const opening: Point[] = [[-7, -3.8], [7, -3.8], [8.2, 3.8], [-8.2, 3.8]];
  const pins = [-1.4, 1.4].flatMap((v, i) => pitch(i ? -5.5 : -4.125, i ? 5 : 4, 2.75)
    .map(u => solid("gold", layer(circle(0.46, 6), -6.9, -0.65), place(u, v))));
  return [
    part(port, "plastic-black", [0, 0, 29, 12.5], 6, -13, 0.65),
    solid("steel", layer(roundRect(30, 12.5, 0.65, 2), -7, -6, [opening], [0.18, 0.18]), port, {
      line: layer(roundRect(30, 12.5, 0), -7, -6),
    }),
    solid("steel", layer([[-8, -4.6], [8, -4.6], [9.2, 4.6], [-9.2, 4.6]], -6, 0, [opening], [0, 0.24]), port, {
      line: layer([[-8, -4.6], [8, -4.6], [9.2, 4.6], [-9.2, 4.6]], -6, 0, [opening]),
    }),
    sheet("hole", opening, port, { lift: -6.95, ...detail }), batch("gold", pins, port),
    ...[-12, 12].flatMap(u => [
      solid("alu", layer(circle(2.55, 6), -6, -2.5, [circle(1.25, 8)], [0, 0.18]), at(port, u, 0), detail),
      sheet("hole", circle(1.25, 8), at(port, u, 0), { lift: -5.98, ...detail }),
    ]),
  ];
}

export function cardReader(face: Face, x: number, y: number): Piece[] {
  const port = mouth(face, x, y, 3.2, -90);
  const lid = port.clone().multiply(place(0, 1.6, 0, -90));
  const opening = roundRect(24.5, 2.45, 0.24, 1);
  const window = plate(-8, 9, 7, 16.4, 0.4, 1);
  return [
    solid("plastic-char", layer(roundRect(26.5, 3.2, 0.35, 1), -20, 0, [opening], [0.12, 0.12]), port, {
      line: layer(roundRect(26.5, 3.2, 0), -20, 0, [roundRect(24.5, 2.45, 0)]),
    }),
    sheet("hole", opening, port, { lift: -19.95, ...detail }),
    solid("steel", layer(plate(-13.25, 0, 13.25, 18.5, 0.5, 2), 0, 0.32, [window], [0, 0.12]), lid, {
      line: layer(plate(-13.25, 0, 13.25, 18.5), 0, 0.32, [plate(-8, 9, 7, 16.4)]),
    }),
    sheet("hole", window, lid, { lift: 0.015, ...detail }),
    batch("contact-gold", pitch(-7, 9, 1.62).map(u =>
      solid("contact-gold", layer(roundRect(0.8, 7, 0), 0.03, 0.19), place(u, 12.6))), lid),
    silk(face, "SD/MMC", x + 10, y - 14.2, 0.92),
  ];
}
