import type { QnapRow } from "../../qnap-rows.ts";
import type { Vec3 } from "../kit.ts";
import { circle, type Point, sheet, solid, surface } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { type Cutouts, type Face, fine, offset, shallow, shift } from "./qnap-parts.ts";

// Cut the circular slots back to the straight edges of the fan frame.
function clip(points: Point[], limit: number): Point[] {
  for (const axis of [0, 1] as const) {
    for (const sign of [-1, 1]) {
      const edge = sign * limit;
      const next: Point[] = [];
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        const b = points[(i + 1) % points.length];
        const inside = sign * (a[axis] - edge) < 0;
        if (inside) next.push(a);
        if (inside !== (sign * (b[axis] - edge) < 0)) {
          const t = (edge - a[axis]) / (b[axis] - a[axis]);
          next.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
        }
      }
      points = next;
    }
  }
  return points;
}

function guard(row: QnapRow, radius: number, small: boolean): Point[][] {
  const compact = row.size[0] === 105 || row.size[0] === 102;
  const twin = row.size[0] === 235;
  const large = row.variant === "champagne" && row.size[0] === 170;
  const square = row.kind === "ribs" || row.size[0] === 264.3;
  const count = small ? 2 : compact ? 3 : twin || square || row.variant === "xt" ? 4 : 5;
  const start = small ? 0.51 : compact ? 0.46 : twin ? 0.45 : square ? 0.39 : 0.42;
  const gap = compact ? 0.065 : small || twin || square ? 0.05 : 0.032;
  const pitch = (0.99 - start) / count;
  const spokes = twin ? [38, 128, 218, 308] : compact ? [51, 141, 231, 321] :
    small ? [12, 102, 192, 282] : square ? [0, 45, 105, 135, 195, 225, 285, 315] :
    large ? [27, 69, 119, 161, 207, 249, 299, 341] : [15, 60, 105, 150, 195, 240, 285, 330];
  const slots: Point[][] = [];
  for (let i = 0; i < count; i++) {
    const inner = start + i * pitch;
    const outer = inner + pitch - gap;
    for (const [j, from] of spokes.entries()) {
      const to = spokes[j + 1] ?? spokes[0] + 360;
      const steps = Math.ceil((to - from) / (row.variant === "xt" ? 30 : 18));
      const arc = (r: number): Point[] => {
        const trim = Math.asin((twin || compact ? 0.068 : gap * 0.66) / r);
        const twist = large ? (r - start) * 0.72 : twin ? (r - start) * 0.15 : compact ? 0 : (r - start) * 0.35;
        return Array.from({ length: steps + 1 }, (_, k): Point => {
          const t = k / steps;
          const angle = (from + (to - from) * t) * Math.PI / 180 + twist + trim * (1 - 2 * t);
          return [radius * r * Math.cos(angle), radius * r * Math.sin(angle)];
        });
      };
      const slot = [...arc(outer), ...arc(inner).reverse()];
      const cut = twin ? slot : clip(slot, radius * (small ? 0.825 : compact || square ? 0.918 : 0.935));
      if (cut.length >= 3) slots.push(cut);
    }
  }
  return slots;
}

function rings(row: QnapRow, radius: number, small: boolean): Point[][] {
  if (row.variant || row.kind === "ribs") return guard(row, radius, small);
  const hybrid = row.kind === "hybrid";
  const compact = row.kind === "rounded" && row.size[0] === 105;
  const twin = row.kind === "wide" && row.size[0] === 264.3;
  const swirl = !hybrid && !compact && !small && !twin;
  const count = hybrid ? 7 : compact ? 3 : small ? 2 : twin ? 4 : 5;
  const start = hybrid ? 0.33 : small ? 0.51 : compact ? 0.45 : 0.4;
  const pitch = (0.99 - start) / count;
  const gap = hybrid ? 0.028 : compact ? 0.076 : small ? 0.05 : 0.034;
  const spokes = hybrid ? [0, 60, 90, 150, 180, 240, 270, 330] : swirl ? [0, 45, 90, 135, 180, 225, 270, 315] :
    compact ? [48, 138, 228, 318] : [15, 105, 195, 285];
  const slots: Point[][] = [];
  for (let i = 0; i < count; i++) {
    const inner = start + i * pitch;
    const outer = inner + pitch - gap;
    for (let j = 0; j < spokes.length; j++) {
      const from = spokes[j];
      const to = spokes[j + 1] ?? spokes[0] + 360;
      const steps = Math.ceil((to - from) / 22.5);
      const arc = (r: number): Point[] => {
        const trim = Math.asin(gap * 0.65 / r);
        const twist = swirl ? (r - 0.4) * 0.56 : twin || small ? (r - 0.5) * 0.38 : 0;
        return Array.from({ length: steps + 1 }, (_, k): Point => {
          const t = k / steps;
          const angle = (from + (to - from) * t) * Math.PI / 180 + twist + trim * (1 - 2 * t);
          return [radius * r * Math.cos(angle), radius * r * Math.sin(angle)];
        });
      };
      const slot = clip([...arc(outer), ...arc(inner).reverse()], radius * (compact ? 0.91 : 0.935));
      if (slot.length >= 3) slots.push(slot);
    }
  }
  return slots;
}

function honeycomb(r: number): Point[][] {
  const cells: Point[][] = [];
  const pitch = r / 2.7;
  for (let i = -2; i <= 2; i++) {
    for (let j = -2; j <= 2; j++) {
      if (Math.abs(i + j) > 2) continue;
      const x = (i + j / 2) * pitch;
      const y = j * pitch * Math.sqrt(3) / 2;
      cells.push(circle(pitch * 0.52, 6).map(([u, v]) => [x - v, y + u]));
    }
  }
  return cells;
}

function slats(s: Face, short: boolean, blue: boolean): Point[][] {
  const slots: Point[][] = [];
  const rows = short ? 7 : 11;
  for (let i = 0; i < rows; i++) {
    const y = short ? 162 + i * 19.7 : 84 + i * 20.2;
    const end = i === 0 || i === rows - 1;
    const middle = short ? i >= 2 && i <= 4 : i >= 4 && i <= 7;
    const left = short ? (end ? 468 : 446) : (end || i === rows - 2 ? 429 : 391);
    const right = short ? (end ? 553 : 571) : (end || i === rows - 2 ? 579 : 603);
    const half = end && i === rows - 1 ? 4 : 5.8;
    const shiftY = short ? 0 : s.y(84) - s.y(97);
    const delta = short ? 0 : s.x(497) - s.x(491);
    const make = (a: number, b: number) => {
      const r = short ? 0.4 : s.high(half) * 0.92;
      const p = plate(s.x(a), s.y(y + half), s.x(b), s.y(y - half), r, 2);
      return blue ? offset(p, -delta, -shiftY) : p;
    };
    slots.push(make(left, middle ? (short ? 478 : 454) : (short ? 507 : 497)),
      make(middle ? (short ? 544 : 555) : (short ? 516 : 511), right));
  }
  return slots;
}

export function fans(row: QnapRow, s: Face, c: Cutouts) {
  row.fans.forEach(([px, py, r], i) => {
    const [x, y, radius] = [s.x(px), s.y(py), s.wide(r)];
    const supply = row.kind === "wide" && i === row.fans.length - 1;
    const slots = supply ? honeycomb(radius) : rings(row, radius, row.kind === "wide" && i === 0 && row.variant !== "xt");
    if (row.kind === "slim") c.holes.push(...slats(s, row.size[0] < 70, row.finish === "blue"));
    else for (const slot of slots.map((p) => offset(p, x, y))) {
      c.holes.push(slot);
      if (row.kind === "wide") shallow.add(slot);
    }

    const at = s.at([px, py]);
    const hub = radius * (supply ? 0.22 : 0.34);
    c.pieces.push(
      sheet("hole", circle(radius * 1.04, 20), shift(at, 0, 0, -12), fine),
      sheet("nas-rim", circle(hub, 14), shift(at, 0, 0, -4), fine),
    );
    for (let blade = 0; blade < 7; blade++) {
      const rows = (row.variant || row.kind === "ribs" ? [0, 1] : [0, 0.5, 1]).map((t) => [0, 0.5, 1].map((u): Vec3 => {
        const angle = blade * 2 * Math.PI / 7 + 0.52 * t + 0.38 * u;
        const length = hub + (radius * 0.98 - hub) * u;
        return [length * Math.cos(angle), length * Math.sin(angle), -4.5 - 5 * t];
      }));
      c.pieces.push(solid("nas-tray", surface(rows), at, fine));
    }
    if (!supply && row.kind !== "slim") {
      c.pieces.push(sheet("hole", circle(radius * 0.98, 24), shift(at, 0, 0, -12.1), { only: "drawing", weight: 0.65 }));
    }
  });
}
