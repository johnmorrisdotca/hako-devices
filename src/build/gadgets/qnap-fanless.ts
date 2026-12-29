import type { QnapRow } from "../../qnap-rows.ts";
import { filleted } from "../forms.ts";
import { atDepth, circle, facing, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { face, fine, label, panel, screw, shift, socket, cuts } from "./qnap-parts.ts";
import { rear } from "./qnap-rear.ts";

export function fanless(row: QnapRow) {
  const [w, d, h] = row.size;
  const half = w / 2;
  const s = face(row, false, facing.front(0, 0, d / 2));
  const back = face(row, true, facing.back(0, 0, -d / 2));
  const outline = filleted([
    [3, 2, 0.6], [half - 7, 2, 1.5], [half - 2, 13, 4], [half, 26, 4],
    [half, h - 27, 5], [half - 2, h - 14, 4], [half - 7, h, 1.5], [3, h, 0.6],
    [2, h - 2, 0.5], [-2, h - 2, 0.5], [-3, h, 0.6], [7 - half, h, 1.5],
    [2 - half, h - 14, 4], [-half, h - 27, 5], [-half, 26, 4], [2 - half, 13, 4],
    [7 - half, 2, 1.5], [-3, 2, 0.6], [-2, 4, 0.5], [2, 4, 0.5],
  ], 2);
  const profile: Point[] = [];
  for (const [i, p] of outline.entries()) {
    profile.push(p);
    const next = outline[(i + 1) % outline.length];
    if (Math.abs(next[0] - p[0]) < 12 || p[1] < h - 0.1) continue;
    const dir = Math.sign(next[0] - p[0]);
    for (let j = 1; j <= 4; j++) {
      const x = p[0] + dir * j * 3.3;
      profile.push([x, h], [x + dir * 0.4, h - 1.3], [x + dir * 1.2, h - 1.3], [x + dir * 1.6, h]);
    }
  }
  const start = -d / 2 + 3;
  const end = d / 2 - 3;
  const pieces: Piece[] = [
    solid("nas-cast", skin([atDepth(profile, start), atDepth(profile, end)], 40, [false, false]), place(), {
      line: skin([atDepth(outline, start), atDepth(outline, end)], 40, [false, false]),
    }),
  ];
  for (const z of [-1, 1]) {
    const stand = filleted([[-31, 0, 1.5], [31, 0, 1.5], [29, 50, 2], [26, 53, 1], [26, 6, 1], [-26, 6, 1], [-26, 53, 1], [-29, 50, 2]], 2);
    pieces.push(pushed("nas-rim", stand, 14, 0.8, facing.front(0, 0, z * (d / 2 - 12) - 7), { weight: 0.6 }, 1));
  }
  const c = cuts();
  const stripe = socket(c, s.frame, [0, h / 2], roundRect(1.65, h - 13, 0.55, 2), 1.5, "nas-rim", 0.3);
  c.pieces.push(sheet("silk", roundRect(0.95, h - 14, 0.4, 1), shift(stripe, 0, 0, -0.65), fine));
  const screws = [[433, 70], [577, 132], [577, 497], [433, 557]] as const;
  for (const p of screws) screw(c, s, p, false, 3.9, "slot", "nas-cast");
  for (const [i, p] of row.lights.entries()) {
    const led = socket(c, s.frame, [s.x(p[0]), s.y(p[1])], roundRect(2.5, 1.35, 0.4, 1), 1, "nas-rim", 0.22, 0, fine);
    c.pieces.push(sheet(i === 4 ? "led-amber" : "led-disk", roundRect(2, 1, 0.34, 1), shift(led, 0, 0, -0.42), fine),
      label(shift(led, i < 4 ? 4 : 6), i < 4 ? String(i + 1) : i === 4 ? "LAN" : "STATUS", 1.6, "silk"));
  }
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      const y = sign > 0 ? 163 - i * 3.6 : 17 + i * 3.6;
      const size = 1.25 - i * 0.095;
      for (let j = -6; j <= 6; j++) {
        const x = (j + (i % 2) * 0.5) * 3.8;
        if (Math.abs(x) < 2.7 || screws.some(([u, v]) => Math.hypot(x - s.x(u), y - s.y(v)) < 6)) continue;
        if (sign < 0 && i >= 6 && x < 0 && x > -19) continue;
        c.pieces.push(sheet("nas-warm", circle(size, 4), shift(s.frame, x, y), fine));
      }
    }
  }
  pieces.push(...panel("nas-coal", outline, c.holes, 3, 0.85, s.frame), ...c.pieces, ...rear(row, back, outline, "nas-cast"));
  return { pieces };
}
