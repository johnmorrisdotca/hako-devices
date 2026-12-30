import { inside } from "../bore.ts";
import { circle, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { batch, detail, part, pitch, socket } from "./sbc-parts.ts";

export type Face = ReturnType<typeof place>;
export const at = (face: Face, x: number, y: number, z = 0, turn = 0) =>
  face.clone().multiply(place(x, y, z, 0, 0, turn));

export const mouth = (face: Face, x: number, y: number, h: number, turn = 0) =>
  face.clone().multiply(place(x, y, h / 2, 90, turn));

function contacts(face: Face, count: number, span: number, y: number, z: number, length: number) {
  const step = span / count;
  const strip = roundRect(step * 0.55, length, 0);
  return batch("contact-gold", pitch((step - span) / 2, count, step).map(x =>
    sheet("contact-gold", strip, place(x, y, z, -90), { lift: 0.01 })), face);
}

export function microUsb(face: Face, x: number, y: number, turn = 0): Piece[] {
  const port = mouth(face, x, y, 2.7, turn);
  return [...socket(port, "micro-usb"), contacts(port, 5, 3.8, 0, -2.5, 2.6)];
}

export function usb(face: Face, x: number, y: number, turn: number, blue = false, single = false): Piece[] {
  const h = single ? 7 : 15;
  const depth = single ? 14 : 17;
  const port = mouth(face, x, y, h, turn);
  const levels = single ? [0] : [-4, 4];
  const slots = levels.map(v => roundRect(12.5, 5.6, 0.35, 1).map(([a, b]): Point => [a, b + v]));
  const pieces: Piece[] = [
    solid("pcb-shield", layer(roundRect(14.4, h, 0.48, 2), -depth, 0, slots, [0, 0.18]), port, {
      line: layer(roundRect(14.4, h, 0), -depth, 0, levels.map(v => [[-6, v - 2.8], [6, v - 2.8], [6, v + 2.8], [-6, v + 2.8]])),
    }),
  ];
  for (const [i, v] of levels.entries()) {
    const tongue = blue ? "usb-blue" : "plastic-black";
    pieces.push(
      sheet("hole", slots[i], port, { lift: -depth + 0.03, ...detail }),
      part(port, tongue, [0, v + 1.25, 11.7, 1.35], depth - 1.4, -depth, 0.24, detail),
      contacts(port, 4, 10, v + 0.575, -4.5, 4),
    );
  }
  const lid = port.clone().multiply(place(0, h / 2, 0, -90));
  for (const s of [-1, 1]) {
    const tab = at(lid, s * 3.4, 3.9);
    pieces.push(
      sheet("alu-dark", roundRect(2.6, 5.4, 0.42, 1), tab, { lift: 0.01, ...detail }),
      solid("steel", layer(roundRect(1.65, 4.6, 0.35, 1), -0.18, 0.09, [], [0, 0.06]), at(tab, 0, 0.22), detail),
    );
  }
  return pieces;
}

export function ethernet(face: Face, x: number, y: number, turn: number): Piece[] {
  const port = mouth(face, x, y, 13.5, turn);
  const pieces = socket(port, "ethernet");
  const lid = port.clone().multiply(place(0, 6.75, 0, -90));
  pieces.push(contacts(port, 8, 10, -4.97, -6, 5));
  for (const s of [-1, 1]) {
    pieces.push(
      part(port, s < 0 ? "rainbow-green" : "usb-amber", [s * 5.2, 5.2, 2.1, 1.4], 0.18, 0, 0.2, detail),
      sheet("alu-dark", roundRect(0.3, 9, 0), at(lid, s * 7.4, 6.5), { lift: 0.01, ...detail }),
    );
  }
  return pieces;
}

type Slot = "hdmi" | "mini" | "micro" | "usb-c" | "sata" | "power" | "battery" | "sd" | "micro-sd" | "m2";
const sizes = {
  hdmi: [15, 6, 11.5, 13.8, 4.5],
  mini: [11.5, 4.6, 8, 10, 3.2],
  micro: [6.7, 3.1, 7, 5.7, 2.1],
  "usb-c": [9.4, 3.5, 7.8, 8.5, 2.6],
  sata: [17, 6, 12, 14, 3.8],
  power: [8, 6, 7, 6.6, 4.7],
  battery: [10, 3.5, 4, 8.6, 2.3],
  sd: [26, 3.2, 20, 24.4, 2.5],
  "micro-sd": [14, 1.8, 13.5, 11.5, 1.25],
  m2: [23, 3.2, 6.8, 21.6, 1.1],
};

export function slot(face: Face, kind: Slot, x: number, y: number, turn = 0, upright = false): Piece[] {
  const [w, h, length, gap, high] = sizes[kind];
  const depth = upright ? Math.min(length, 8) : length;
  const port = upright ? at(face, x, y, depth, turn) : mouth(face, x, y, h, turn);
  const card = kind === "sd" || kind === "micro-sd";
  const hdmi = kind === "hdmi" || kind === "mini" || kind === "micro";
  const mat = kind === "power" || kind === "battery" ? "plastic-white" :
    kind === "sata" || kind === "m2" ? "plastic-char" : "pcb-shield";
  const a = gap / 2;
  const b = high / 2;
  const opening: Point[] = hdmi ? [
    [-a + 0.9, -b], [a - 0.9, -b], [a, -b + 0.9], [a, b - 0.25], [a - 0.25, b],
    [-a + 0.25, b], [-a, b - 0.25], [-a, -b + 0.9],
  ] : roundRect(gap, high, kind === "usb-c" ? 1.23 : 0.18, 2);
  const floor = sheet("hole", opening, port, { lift: -depth + 0.02, ...detail });
  inside(floor.mesh);
  const pieces: Piece[] = [
    solid(mat, layer(roundRect(w, h, kind === "usb-c" ? 1.65 : 0.4, 2), -depth, 0, [opening], [0, 0.13]), port, {
      line: layer(roundRect(w, h, 0), -depth, 0, [hdmi ? opening : roundRect(gap, high, 0)]),
    }),
    floor,
  ];
  if (card) {
    pieces.push(contacts(port, kind === "sd" ? 9 : 8, gap - 2, -b, -depth + 1.8, 3));
  } else if (kind === "power" || kind === "battery") {
    for (const u of [-1.25, 1.25]) pieces.push(part(port, "gold", [u, 0, 0.65, 0.65], depth - 1, -depth, 0.1, detail));
  } else if (kind === "sata") {
    const tongue: Point[] = [[-5.6, -0.45], [5.6, -0.45], [5.6, 1.35], [4.7, 1.35], [4.7, 0.45], [-5.6, 0.45]];
    pieces.push(solid("plastic-grey", layer(tongue, -depth, -1.3, [], [0, 0.1]), port, detail),
      contacts(port, 7, 9, 0.45, -4.8, 5));
  } else if (kind === "m2") {
    pieces.push(part(port, "plastic-black", [3.6, 0, 1.3, 1.1], depth, -depth, 0.1, detail),
      contacts(at(port, -3.6, 0), 15, 11.8, -b, -2, 3), contacts(at(port, 7.7, 0), 8, 6, -b, -2, 3));
  } else {
    const t = high * 0.24;
    pieces.push(part(port, "plastic-black", [0, 0, gap - 1.2, t], depth - 0.9, -depth, 0.15, detail),
      contacts(port, hdmi ? 10 : 12, gap - 1.6, t / 2, -2.6, 3));
  }
  if (hdmi || card) {
    const lid = port.clone().multiply(place(0, h / 2, 0, -90));
    for (const s of [-1, 1]) {
      pieces.push(sheet("alu-dark", roundRect(0.55, depth * 0.42, 0.19, 1), at(lid, s * (w / 2 - 2), depth * 0.4), { lift: 0.01, ...detail }));
    }
  }
  return pieces;
}

export function ribbon(face: Face, x: number, y: number, width: number, turn: number): Piece[] {
  const port = mouth(face, x, y, 3, turn);
  const teeth = Math.round(width / 1.2);
  return [
    ...socket(port, "ribbon", width),
    contacts(port, teeth, width - 2, -0.32, -2.6, 3),
  ];
}

export function jack(face: Face, kind: "audio" | "dc" | "video", x: number, y: number, turn: number): Piece[] {
  const video = kind === "video";
  const audio = kind === "audio";
  const r = audio ? 1.85 : video ? 3.35 : 2.85;
  const h = audio ? 6.4 : 9;
  const collar = video ? 10 : 2.2;
  const depth = video ? 21 : 13;
  const port = mouth(face, x, y, h, turn);
  const opening = circle(r, 16);
  const pieces: Piece[] = [
    solid(video ? "pcb-video" : "plastic-black", layer(roundRect(audio ? 7.2 : 10.5, h, 0.6, 2), -depth, -collar, [opening], [0.3, 0.3]), port, {
      line: layer(roundRect(audio ? 7.2 : 10.5, h, 0), -depth, -collar),
    }),
    solid(video ? "steel" : "plastic-gloss", layer(circle(r + 0.95, 16), -collar, 0, [opening], [0, 0.23]), port, {
      line: layer(circle(r + 0.95, 8), -collar, 0, [circle(r, 8)]),
    }),
    sheet("hole", opening, port, { lift: 0.05 - depth, ...detail }),
  ];
  if (!audio) pieces.push(solid("gold", layer(circle(0.75, 8), 0.1 - depth, -2, [], [0, 0.18]), port, detail));
  return pieces;
}
