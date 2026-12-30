import type { DeviceState } from "../../moving.ts";
import { port as socketPort } from "../ports.ts";
import { type Door, doorOf, type Making, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { bar, circle, facing, type Piece, place, type Point, pushed, rod, roundRect, sheet, solid, turned } from "../solid.ts";
import { wireGeometry } from "../wire.ts";
import { letter } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { mainsSocket, pinJack, slats } from "./parts.ts";
import { crossScrew } from "./pocket-parts.ts";
import { dSub } from "./usb-parts.ts";

const shell = "plastic-platinum";
const trim = "plastic-light-grey";
const dark = "plastic-char";
const fine = { only: "mesh" } as const;
const plain = { plain: true, weight: 0.65 };
const signs = [-1, 1];
type Frame = ReturnType<typeof place>;
type Part = (name: string, pieces: Piece[], on?: Door) => Door;

export function panel(mat: Material, w: number, h: number, depth: number, at: Frame, holes: Point[][], edge = 1) {
  const face = roundRect(w, h, 1.8, 2);
  return solid(mat, layer(face, -depth, 0, holes, [0.4, edge]), at, { weight: 1.1 });
}

function slots(count: number, pitch: number, length: number, gap: number, cx = 0, cy = 0) {
  return Array.from({ length: count }, (_, i) => {
    const x = cx + (i - (count - 1) / 2) * pitch;
    return plate(x - gap / 2, cy - length / 2, x + gap / 2, cy + length / 2, 0.4, 1);
  });
}

function grille(mat: Material, at: Frame, count: number, pitch: number, length: number, gap: number) {
  const width = count * pitch + 4;
  const face = panel(mat, width, length + 6, 2.5, at, slots(count, pitch, length, gap), 0.5);
  // The drawing can show the slots without tracing both edges of each inner wall.
  face.line = layer(roundRect(width, length + 6, 1.8, 1), -2.5, 0);
  return [
    face,
    slats(dark, count, pitch, gap, length, 0, at, { only: "drawing", weight: 0, plain: true }),
    sheet(dark, roundRect(width - 2, length + 3, 1, 1), at, { ...fine, lift: -2.45 }),
  ];
}

function key(at: Frame, word: string, w: number, h: number, mat: Material = shell, travel = 0.8) {
  const press = { names: [word.toLowerCase().replace(" ", "-")], travel };
  const size = Math.min(2.5, (w - 1.2) / word.length, h - 1.6);
  const ink = mat === dark ? "plastic-white" : "case-ink";
  return [
    pushed(mat, roundRect(w, h, Math.min(1.4, h / 2 - 0.2), 2), 2, 0.5, at, { ...plain, press }, 1),
    letter(ink, word, size, size * 0.14, at.clone().multiply(place(0, 0, 2)), { ...fine, press }),
  ];
}

export function light(at: Frame, w: number, mat: Material = "led-power") {
  return pushed(mat, roundRect(w, 2.4, 0.7, 1), 0.8, 0.3, at, { ...plain, tint: true }, 1);
}

export function rear(p: Piece[], x: number, y: number, z: number, port: "serial" | "round" | "power", mat: Material, earthed = false) {
  const at = facing.back(x, y, z);
  const wide = port === "serial" ? 110 : 76;
  const opening = roundRect(wide - 10, 23, 2, 2);
  p.push(panel(mat, wide, 32, 9, at, [opening]), sheet(dark, opening, at, { lift: -8.9 }));
  const base = at.clone().multiply(place(0, 0, -8.8));
  if (port === "serial") p.push(...dSub(base.clone().multiply(place(-19)), false));
  else {
    const socket = base.clone().multiply(place(-17));
    p.push(sheet("steel", circle(6.8, 16), socket), ...socketPort("mini-din-8", socket.clone().multiply(place(0, 0, 0.12))));
  }
  const supply = base.clone().multiply(place(wide / 2 - 20));
  p.push(...(port === "power" ? pinJack("plastic-grey", 5, 1.5, supply) : earthed ? socketPort("mains-c14", supply.clone().multiply(place(0, 0, 0.2))) : mainsSocket(supply)));
  for (const s of signs) p.push(...crossScrew(at.clone().multiply(place(s * (wide / 2 - 5), 13))));
}

export function feet(p: Piece[], x: number, z: number, h = 5) {
  for (const s of signs) for (const t of signs) {
    p.push(bar(dark, 23, h, 15, 1.4, place(s * x, h / 2, t * z), fine, 1));
  }
}

function printHead(p: Piece[], width: number, y: number, z: number, x = 0) {
  p.push(
    bar(dark, width, 12, 42, 1, place(x, y - 6, z), fine, 1),
    rod("steel", 3.5, width, place(x, y, z + 14, 0, 0, 90), plain),
    bar("plastic-grey", 51, 22, 31, 1, place(x - width * 0.29, y + 4, z), plain, 1),
    bar("alu-dark", 24, 15, 17, 1, place(x - width * 0.29, y + 6, z - 19), fine, 1),
    bar(dark, width - 8, 5, 9, 0.7, place(x, y + 4, z - 16), fine, 1),
  );
}

function impact(p: Piece[], part: Part, w: number, d: number, h: number, kind: "first" | "second" | "wide") {
  const first = kind === "first";
  const wide = kind === "wide";
  const mat = first ? "plastic-beige" : shell;
  const front = d / 2;
  const left = -w / 2;
  const right = w / 2 - (wide ? 19 : 22);
  const a = left + (wide ? 65 : 32);
  const b = right - (first ? 48 : wide ? 23 : 44);
  const span = b - a;
  const mid = (a + b) / 2;
  const base = first ? 62 : wide ? 48 : 61;
  const axle = first ? -60 : wide ? -37 : -52;
  const roll = first ? 16 : 19;
  const deck = first ? 88 : wide ? 82 : 78;
  const back = -front + 9;
  feet(p, right - 24, front - 24);
  p.push(
    pushed(mat, plate(left, 5, right, base, 2, 2), d - (wide ? 12 : 9), 1.5, place(0, 0, back), {}, 2),
    bar(trim, right - left - 3, 2, d - 15, 0.7, place((left + right) / 2, base + 1, 3), plain, 1),
    bar(dark, span, deck - base - 2, d - 34, 1, place(mid, (deck + base + 2) / 2, 0), fine, 1),
  );
  rear(p, left + 91, 32, -front, first ? "serial" : "round", mat);
  if (wide) {
    p.push(...grille(trim, place(-9, 17, front), 93, 5.8, 11, 3.1));
  }
  for (const [x0, x1] of [[left, a - 1], [b + 1, right]]) {
    const control = wide ? x0 === left : x1 === right;
    const lip = first ? h - 3 : wide ? 118 : 86;
    const top = control ? lip - 3 : lip;
    const shoulder = control ? -front + 72 : -axle + 8;
    const outline = filleted([
      [-front, base + 2, 1.6], [front - 9, base + 2, 1.6],
      [front - 9, h - 3, 2],
      ...(first && !control ? [] : [[shoulder, h - 3, 2] as const, [shoulder, top, 1.5] as const]),
      [-front, top, 1.8],
    ], 2);
    p.push(pushed(mat, outline, x1 - x0, 1.4, facing.right(x0, 0, 0), {}, 2));
    if (control) {
      const x = (x0 + x1) / 2;
      const words = first ? ["SELECT", "LINE", "FORM"] : ["SELECT", "LINE", "FORM", "QUALITY"];
      const holes = words.map((_, i) => plate(-9, 18 - i * 12, first ? 9 : 17, 25 - i * 12, 1, 1));
      const at = facing.top(x, top + 2.5, front - 40);
      p.push(panel(mat, x1 - x0 - 4, 60, 2.5, at, holes), sheet(dark, roundRect(x1 - x0 - 7, 56, 1, 1), at, { ...fine, lift: -2.4 }));
      words.forEach((word, i) => {
        const y = 21.5 - i * 12;
        p.push(...key(at.clone().multiply(place(first ? 0 : 4, y, -0.8)), word, first ? 16 : 23, 5.4, first ? trim : shell));
        if (!first) p.push(light(at.clone().multiply(place(-14, y, 0.1)), 7, i === 0 ? "led-blue" : "plastic-blue-grey"));
      });
      if (first) p.push(light(at.clone().multiply(place(0, -17, 0.1)), 8));
    }
  }
  const knob = facing.right(right, h - roll - 4, axle);
  p.push(
    turned(first ? dark : mat, [[0, 0], [roll - 4, 0], [roll - 4, 3], [roll, 4], [roll, w / 2 - right - 1], [roll - 1, w / 2 - right], [0, w / 2 - right]], knob.clone().multiply(place(0, 0, 0, 90)), plain, 20, 12),
    rod(dark, roll, span, place(mid, h - roll - 4, axle, 0, 0, 90), plain, 24),
    rod("steel", 3, span, place(mid, h - 2 * roll - 7, axle + roll + 7, 0, 0, 90), fine),
  );
  printHead(p, span - 14, deck - 9, axle + 49, mid);
  const feed = first ? -99 : axle - roll - 5;
  const length = feed + front;
  const ribs = wide ? 36 : first ? 15 : 31;
  const pitch = (span - 10) / ribs;
  p.push(
    bar(trim, span, 8, length - 2, 1, place(mid, h - 11.5, feed - length / 2 + 1), plain, 1),
    ...grille(mat, facing.top(mid, h - 5, feed - length / 2 + 1), ribs, pitch, length - 12, first ? 0.9 : 1.6),
  );
  if (wide) {
    for (const x of [a + 36, mid + 24, b - 39]) {
      p.push(bar(dark, 35, 31, 51, 1.4, place(x, h - 19, axle), plain, 1),
        bar("plastic-blue", 9, 13, 16, 0.8, place(x - 16, h - 8, axle - 19), plain, 1));
      for (const dx of [-9, 0, 9]) p.push(rod("plastic-grey", 21, 3, place(x + dx, h - 21, axle, 0, 0, 90), fine, 16));
    }
  }
  const end = first ? 99 : wide ? front - 7 : 98;
  const start = first ? -96 : wide ? -3 : -43;
  const rise = first ? 0 : wide ? 12 : 31;
  const angle = Math.atan2(rise, end - start);
  const spanZ = Math.hypot(end - start, rise);
  const face = place(mid, h - rise / 2, (end + start) / 2, -90 + angle * 180 / Math.PI);
  const window = first ? 112 : wide ? 70 : 54;
  const cut = plate(-span / 2 + 16, spanZ / 2 - window - 8, span / 2 - 16, spanZ / 2 - 8, 3, 2);
  const hood: Piece[] = [
    panel(mat, span - 2, spanZ, 5, face, [cut]),
    solid("clear-shell", layer(cut, -3, -0.6, [], [0.4, 0.4]), face, plain),
  ];
  if (kind === "second") {
    const arc = (radius: number) => Array.from({ length: 13 }, (_, i): Point => {
      const t = Math.PI * i / 12;
      return [radius * Math.cos(t), radius * Math.sin(t)];
    });
    hood.push(pushed("clear-shell", [...arc(22), ...arc(20).reverse()], span - 4, 0.4,
      facing.right(a + 2, h - roll - 4, axle), plain, 1));
  }
  const floor = h - rise - 7;
  const frontY = first ? 88 : floor - 20;
  if (!first) {
    hood.push(pushed(mat, plate(-span / 2 + 1, floor - 19, span / 2 - 1, floor + 2, 1.5, 2), 5, 1, place(mid, 0, end - 5), plain, 2));
    for (const x of [a + 1, b - 5]) {
      hood.push(pushed(mat, filleted([[-end, floor - 19, 1], [-start, floor - 19, 1], [-start, h - 3, 1], [-end, floor + 2, 1]], 1), 4, 0.7, facing.right(x, 0, 0), plain, 1));
    }
  }
  part("cover", hood);
  const gap = front - end;
  const ledge = first ? frontY - 2.5 : frontY;
  p.push(bar(mat, span, ledge - base - 2, gap - 1, 1.5, place(mid, (ledge + base + 2) / 2, (front + end + 1) / 2), plain, 1));
  if (first) {
    p.push(...grille(mat, facing.top(mid, frontY, (front + end) / 2), 13, (span - 10) / 13, gap - 7, 1.1));
  }
}

function laser(p: Piece[], part: Part) {
  const mat = "plastic-beige";
  const left = -134;
  const right = 157;
  const front = 205.75;
  const top = 292.1;
  feet(p, 96, 171, 8);
  p.push(
    bar(mat, 254, 81, 400, 1.8, place(11, 48.5, 3.25), {}, 1),
    ...grille(mat, place(11, 48, front, 0, 0, 90), 9, 7.6, 176, 2),
    bar(dark, 265, 8, 395, 1, place(11, 93, -3), plain, 1),
    bar(mat, 291, 62, 405.5, 1.7, place(11.5, 158, 0), {}, 1),
    bar(mat, 251, 28, 405.5, 1.3, place(11.5, 113, 0), plain, 1),
    bar(dark, 287, 25, 278, 1, place(11.5, 113, 0), fine, 1),
  );
  for (const x of [left + 10, right - 10]) {
    for (const z of [-171.375, 171.375]) {
      p.push(bar(mat, 20, 28, 62.75, 1.3, place(x, 113, z), plain, 1));
    }
  }
  rear(p, 54, 48, -front, "serial", mat, true);
  const fascia = facing.front(11.5, 144, front);
  p.push(panel(mat, 290, 89, 3, fascia, [
    plate(-119, -23, -92, 12, 2, 2), plate(-6, -7, 22, -1, 1, 1),
  ]));
  p.push(
    ...key(facing.front(-94, 138, front - 1), "TEST", 19, 20, trim, 1),
    bar(dark, 27, 5, 2, 0.6, place(19, 140, front - 2), plain, 1),
  );
  for (const x of [-106, -94, -82]) p.push(light(facing.front(x, 171, front), 6, x === -106 ? "led-power" : trim));
  const cover: Piece[] = [
    pushed(mat, filleted([[-front, 190, 1.8], [front, 190, 1.8], [front, top, 1.8], [-124, top, 1.8], [-front, 235, 1.8]], 2), right - left, 1.8, facing.right(left, 0, 0), {}, 2),
    bar(trim, 258, 5, 350, 1.2, place(11, 188, 0), fine, 1),
    rod("steel", 9, 226, place(11, 186, 117, 0, 0, 90), fine),
  ];
  part("lid", cover);
  p.push(bar(dark, 249, 7, 340, 1, place(11, 182, 0), fine, 1),
    bar("plastic-grey", 235, 17, 111, 1, place(11, 181, 0), fine, 1));
  for (const s of signs) {
    const x = s === -1 ? left : right;
    const reach = 234.95 - Math.abs(x);
    const pitch = s * 14;
    const at = place(x, 115, 0, 0, 0, pitch);
    const tray: Piece[] = [
      bar(dark, reach / Math.cos(14 * Math.PI / 180), 6, 275, 1.5, at.clone().multiply(place(s * reach / (2 * Math.cos(14 * Math.PI / 180)), 0)), plain, 1),
      bar("plastic-grey", 22, 13, 271, 1.3, place(x - s * 5, 106, 0), plain, 1),
    ];
    for (const z of [-131, 131]) {
      tray.push(bar(trim, reach - 3, 6, 5, 1.2, at.clone().multiply(place(s * reach / 2, 6, z)), fine, 1));
    }
    if (s < 0) part("tray", tray);
    else p.push(...tray);
  }
}

function laserII(p: Piece[], part: Part) {
  const front = 237.5;
  const left = -256.55;
  const right = 136;
  const mid = (left + right) / 2;
  const wide = right - left;
  feet(p, 105, 196, 6);
  p.push(
    bar(trim, wide - 48, 29, 463, 1.5, place(mid + 22, 20.5, 3), plain, 1),
    ...grille(trim, facing.front(mid + 22, 21, front), 60, 5.5, 21, 1.2),
    bar(shell, wide - 29, 35, 464, 1.6, place(mid + 14.5, 52.5, 3.5), {}, 1),
    bar(shell, wide - 29, 9, 464, 1.2, place(mid + 14.5, 96.5, 3.5), plain, 1),
    bar(shell, wide - 149, 22, 464, 1, place(mid - 45.5, 81, 3.5), plain, 1),
    bar(dark, 3, 22, 344, 0.7, place(17.5, 81, 0), fine, 1),
    bar(trim, wide - 34, 3, 458, 1, place(mid + 14.5, 102.5, 3), plain, 1),
    bar(dark, wide - 71, 6, 386, 1, place(mid + 23, 106, 0), fine, 1),
    rod("steel", 12, 299, place(-145, 119, 0, 90), fine),
  );
  for (const z of [-200.25, 203.75]) {
    p.push(bar(shell, 120, 22, z < 0 ? 56.5 : 63.5, 1, place(76, 81, z), plain, 1));
  }
  rear(p, 43, 68, -front, "serial", shell, true);
  for (let i = 0; i < 4; i++) {
    p.push(light(facing.front(70 + 16 * i, 92, front - 2), 11, i === 0 ? "led-power" : trim));
  }
  const nose: Point[] = Array.from({ length: 17 }, (_, i) => {
    const angle = Math.PI * i / 16;
    return [left + 58 - 58 * Math.sin(angle), 163 + 58 * Math.cos(angle)];
  });
  const hood: Piece[] = [
    pushed(shell, [[-198.55, 105], [-198.55, 221], ...nose.slice(1, -1)], 475, 1.8, place(0, 0, -front), {}, 1),
    bar(shell, 129, 108, 475, 1.8, place(71.5, 159, 0), {}, 1),
    bar(shell, 48, 109, 475, 1.8, place(-174.5, 159.5, 0), {}, 1),
    bar(shell, 156, 72, 475, 1.5, place(-72, 141, 0), plain, 1),
  ];
  for (const z of [-193.5, 193.5]) {
    hood.push(bar(shell, 156, 41, 88, 1.8, place(-72, 194.5, z), plain, 1));
  }
  const well = plate(-150, -149, 6, 149, 2, 2);
  const top = facing.top(0, 221, 0);
  const cuts = [well, ...slots(12, 8, 55, 2.1, 69, 195), ...slots(12, 8, 55, 2.1, 69, -195)];
  hood.push(
    solid(shell, layer(plate(-198.55, -front, right, front, 2, 2), -5, 0, cuts, [0, 1]), top),
    bar(trim, 155, 7, 297, 1, place(-72, 193, 0, 0, 0, 14), plain, 1),
    bar(dark, 7, 26, 294, 1, place(-147, 202, 0), plain, 1),
  );
  for (const z of [-195, 195]) hood.push(bar(dark, 99, 3, 58, 0.7, place(69, 214.5, z), fine, 1));
  part("lid", hood);
  const end = 256.55;
  const tray: Piece[] = [
    bar(trim, 235, 19, 338, 1.6, place(end - 117.5, 81, 0), {}, 1),
    bar("plastic-grey", 89, 6, 334, 1, place(end - 44.5, 93.5, 0), plain, 1),
    panel(shell, 49, 333, 3, facing.top(160, 97, 0), signs.map(s => plate(-6, s * 82 - 26, 6, s * 82 + 26, 1.8, 2))),
  ];
  for (const z of [-82, 82]) tray.push(bar(dark, 12, 3, 51, 1, place(160, 92.5, z), plain, 1));
  part("tray", tray);
}

function portable(p: Piece[], part: Part) {
  const mat = "plastic-stone-grey";
  const half = 154.95;
  const front = 110.5;
  const back = -front + 9;
  feet(p, 136, 91, 3);
  p.push(
    pushed(mat, plate(-half, 3, half, 25, 1.8, 2), front - back, 1.5, place(0, 0, back), {}, 2),
    bar(dark, 307, 1.5, 209, 0.5, place(0, 25.75, 4), plain, 1),
    bar(mat, 309.9, 21.8, 27, 1.5, place(0, 37.4, -97), {}, 1),
    bar(dark, 224, 12, 9, 1, place(0, 32.5, -79), plain, 1),
    rod("steel", 2.3, 220, place(0, 45, -79, 0, 0, 90), plain),
  );
  rear(p, 79, 22, -front, "power", mat);
  const keys = ["POWER", "ON LINE", "LF", "FF", "FWD", "REV"];
  const xs = [-81, -34, -11, 12, 35, 58];
  const base = facing.top(0, 45, 82);
  const cuts = xs.map(x => plate(x - 10, -3.7, x + 10, 3.7, 2.6, 2));
  p.push(
    bar(mat, 309.9, 15, 56, 1.5, place(0, 34, 82.5), {}, 1),
    panel(mat, 309.9, 56, 3.5, base, cuts),
    sheet(dark, roundRect(196, 10, 2, 2), base, { ...fine, lift: -3.4 }),
  );
  keys.forEach((word, i) => {
    p.push(...key(base.clone().multiply(place(xs[i], 0, -0.9)), word, 18.7, 5.8, dark, 0.55));
  });
  for (const x of [-65, -54, -45]) p.push(light(base.clone().multiply(place(x, 0)), 2.5, x === -65 ? "led-power" : trim));
  for (const s of signs) {
    p.push(
      bar(mat, 42, 21.8, 16, 1.3, place(s * 133.95, 37.4, -75), plain, 1),
      bar(mat, 23, 14.5, 121, 1.3, place(s * 143.45, 33.75, -6.5), plain, 1),
    );
  }
  printHead(p, 245, 25, -25);
  part("cover", [
    pushed(mat, filleted([[-54, 41, 1], [83, 41, 1], [83, 48.3, 1.4], [-54, 48.3, 1.4]], 2), 309.9, 1.4, facing.right(-half, 0, 0), {}, 2),
    bar(mat, 224, 7.3, 15, 1.1, place(0, 44.65, -75), plain, 1),
    bar(trim, 247, 1.5, 95, 0.6, place(0, 40.3, -6), fine, 1),
  ]);
}

function upright(p: Piece[], part: Part, first: boolean, extended: boolean) {
  const half = first ? 168.25 : 172.7;
  const front = first ? 71.1 : 100.35;
  const back = first ? -42 : -51;
  const high = first ? 180 : 145;
  const lip = first ? 103 : 39;
  const fascia = first ? 58 : 96;
  const head = first ? 150 : 114;
  const width = 2 * half;
  const mat = first ? "plastic-beige" : shell;
  const inner = first ? 239 : 249;
  const edge = first ? 10 : 17;
  const seat = first ? 52 : 91;
  const base = plate(-half + 8, -seat, half - 8, -back, [edge, 2, 2, edge], 5);
  if (first) feet(p, 139, 30);
  else p.push(bar(mat, 326, 7, 134, 1.5, place(0, 3.5, 24), plain, 1));
  p.push(
    pushed(mat, base, first ? lip - 13 : 11, 1.4, facing.top(0, first ? 5 : 19, 0), {}, 1),
    bar(trim, inner, 11, 28, 1.4, place(0, lip - 5, seat - 16), plain, 1),
    rod(dark, 7, inner, place(0, lip, seat - 9, 0, 0, 90), plain, 16),
    bar(dark, inner, 16, 34, 1, place(0, lip - 1, seat - 23), plain, 1),
    bar(mat, width - 3, high - lip - 4, fascia - back - 50, 1.7, place(0, (high + lip - 4) / 2, (back + fascia - 50) / 2), {}, 1),
    bar(mat, width - 1, 19, 24, 1.5, place(0, high - 13.5, fascia - 12), plain, 1),
  );
  for (const s of signs) {
    p.push(bar(mat, half - inner / 2, lip - 1, fascia - back - 1, 1.8,
      place(s * (half + inner / 2) / 2, (lip + 1) / 2, (back + fascia - 1) / 2), plain, 1));
  }
  rear(p, -79, first ? 28 : 23, back - 9, "power", mat);
  if (!first) {
    p.push(...grille(mat, facing.back(74, 61, back - 2.5), 20, 5, 38, 1.7));
    for (const s of signs) p.push(bar(mat, 14, 19, 21, 1.7, place(s * 124, 27, 81), plain, 1));
  }
  printHead(p, inner, lip + 22, fascia - 33);
  const top = facing.top(0, high, (fascia + back) / 2);
  const keys = first ? ["POWER", "SELECT", "FEED"] : ["POWER"];
  const cuts = keys.map((_, i) => plate(1 + i * 29, -28, 22 + i * 29, -19, 1.4, 2));
  p.push(
    panel(mat, width, fascia - back, 4, top, cuts),
    sheet(dark, roundRect(keys.length * 29, 13, 1, 1), top.clone().multiply(place(keys.length * 14.5, -23)), { ...fine, lift: -3.9 }),
    light(facing.front(-14, high - 12, fascia), 3),
    light(facing.front(12, high - 12, fascia), 10, "plastic-blue-grey"),
  );
  for (const [i, word] of keys.entries()) p.push(...key(top.clone().multiply(place(11.5 + i * 29, -23.5, -1.1)), word, 19, 7.5));
  const shape = first
    ? filleted([[-58, 110, 1.5], [-44, 110, 1], [-44, 155, 1], [-62, 155, 1.5], [-64, 147, 3], [-64, 130, 12]], 3)
    : filleted([[-front, 44, 1.8], [-84, 44, 1.2], [-84, head, 1.2], [-75, high - 24, 1.8], [-fascia, high - 24, 1.8], [-front, head, 1.8]], 2);
  const cover: Piece[] = [
    pushed(mat, shape, width, 1.6, facing.right(-half, 0, 0), {}, 2),
    bar(trim, inner, 4, 9, 1, place(0, lip + 11, fascia - 16), fine, 1),
  ];
  part("cover", cover);
  const feedAt = place(0, first ? 191 : 135, first ? -48 : -83.7, -22);
  const feedH = first ? 91 : 89;
  if (!first) {
    p.push(bar(trim, 232, 12, 20, 1.5, place(0, 94, -58), plain, 1));
  }
  p.push(pushed(mat, roundRect(236, feedH, 2, 2), 4, 1, feedAt, plain, 1));
  for (let x = -96; x <= 96; x += first ? 12 : 32) {
    p.push(bar(trim, 0.9, feedH - 12, 1.2, 0.4, feedAt.clone().multiply(place(x, 0, 4.4)), fine, 1));
  }
  for (const side of signs) {
    p.push(bar(trim, 12, feedH - 8, 15, 1.3, feedAt.clone().multiply(place(side * 116, 0, 6)), plain, 1));
  }
  if (first) {
    p.push(solid("steel", wireGeometry([[-73, 230, -64], [-73, 316.5, -70], [73, 316.5, -70], [73, 230, -64]], 1, 6), place(), plain));
    const tray = part("tray", [
      bar(mat, 291, 86, 7, 1.5, place(0, 53, 67.6), {}, 1),
      ...signs.map(s => bar(trim, 4, 77, 13, 1.2, place(s * 87, 52, 58), plain, 1)),
    ]);
    part("extension", [bar(trim, 82, 75, 4, 1.1, place(0, 53, 61.5), plain, 1)], tray);
  } else {
    p.push(bar(mat, 72, 60, 5, 1.5, place(0, 146, -81, -22), plain, 1));
    const tray = part("tray", [
      bar(mat, 229, 6, 124, 1.6, place(0, 10, 26), {}, 1),
      bar(trim, 79, 10, 12, 1.8, place(0, 10, 93), plain, 1),
    ]);
    part("extension", [bar(mat, 82, 4, 119, 1.1, place(0, 15, 28), plain, 1)], tray);
    if (extended) p.push(bar(trim, 86, 3, 9, 1, place(0, 18, 91), plain, 1));
  }
}

export type Printer = (pieces: Piece[], part: Part) => void;
const rows: Record<string, Printer> = {
  imagewriter: (p, part) => impact(p, part, 411.5, 299.7, 121.9, "first"),
  "imagewriter-ii": (p, part) => impact(p, part, 431.8, 304.8, 127, "second"),
  "imagewriter-lq": (p, part) => impact(p, part, 589.3, 381, 130, "wide"),
  laserwriter: laser,
  "laserwriter-plus": laser,
  "laserwriter-iisc": laserII,
  "laserwriter-iint": laserII,
  "laserwriter-iintx": laserII,
  "laserwriter-iif": laserII,
  "laserwriter-iig": laserII,
  stylewriter: (p, part) => upright(p, part, true, false),
  "stylewriter-ii": (p, part) => upright(p, part, false, false),
  "stylewriter-1200": (p, part) => upright(p, part, false, true),
  "color-stylewriter-1500": (p, part) => upright(p, part, false, true),
  "portable-stylewriter": portable,
};

export function printer(key: string, draw: Printer, state?: DeviceState) {
  const pieces: Piece[] = [];
  const doors: Door[] = [];
  draw(pieces, (name, moving, on) => {
    const parent = on && doors.includes(on) ? on : undefined;
    const door = { ...doorOf(key, name, state, { pieces: moving }), on: parent };
    if (opens(state, name) || parent) doors.push(door);
    else pieces.push(...moving);
    return door;
  });
  return { pieces, doors };
}

export const PRINTERS: Record<string, Making> = Object.fromEntries(
  Object.entries(rows).map(([key, draw]): [string, Making] => [key, (_lay, state) => printer(key, draw, state)]),
);
