import { type Organiser, stylusSeat } from "../../palm-moving.ts";
import { filleted } from "../forms.ts";
import { circle, facing, inset, type Piece, place, type Point, sheet, softNormals, solid } from "../solid.ts";
import { spot } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { contacts, detail } from "./organiser-parts.ts";
import { display, palmKeys, zireKeys } from "./palm-controls.ts";
import { body, crossScrew, eased } from "./pocket-parts.ts";

function outline(m: Organiser): Point[] {
  const w = m.half;
  const h = m.height;
  if (m.shape === "round") {
    return filleted([
      [-5, 0, 7], [5, 0, 7], [19, 2.6, 19], [31, 10, 19], [39.5, 21, 18],
      [39.5, 38, 20], [38.3, 67, 45], [39.5, h, 3],
      [-39.5, h, 3], [-38.3, 67, 45], [-39.5, 38, 20],
      [-39.5, 21, 18], [-31, 10, 19], [-19, 2.6, 19],
    ], 3);
  }
  const slim = m.shape === "slim";
  const bend = slim ? 6.4 : 4.8;
  const waist = slim ? 2.1 : 0.8;
  return filleted([
    [-6, 0, 12], [6, 0, 12], [22, bend * 0.3, 23], [w, bend, 3.5], [w, bend + 6, 5],
    [w - waist, 53, 65], [w, h - 6, 5], [w, h - 0.9, 2.2], [w - 9, h, 5],
    [-w + 9, h, 5], [-w, h - 0.9, 2.2], [-w, h - 6, 5],
    [-w + waist, 53, 65], [-w, bend + 6, 5], [-w, bend, 3.5], [-22, bend * 0.3, 23],
  ], 3);
}

/** The heel rolls towards the joint between the two shells. */
function heel(mesh: ReturnType<typeof eased>, m: Organiser): ReturnType<typeof eased> {
  const p = mesh.getAttribute("position");
  const join = -m.depth * 0.46;
  const span = m.shape === "round" ? 12 : 8;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    const z = p.getZ(i);
    const roll = Math.max(0, 1 - y / span) ** 2;
    p.setZ(i, z + (join - z) * roll * 0.42);
  }
  return softNormals(mesh, 0.8);
}

function front(m: Organiser, rim: Point[]): Piece[] {
  const round = m.shape === "round";
  const slim = m.shape === "slim";
  const h = m.height;
  const { pieces, wells } = round || slim ? palmKeys(m) : zireKeys(m);
  const half = m.screen / 2;
  const end = m.foot + m.screen + m.strip;
  const glass = plate(-half, m.foot, half, end, 0.9, 2);
  const frame = plate(-half - 1.4, m.foot - 1.4, half + 1.4, end + 1.4, 1.8, 3);
  const notch = slim ? 21.6 : 0;
  const low = h - (slim ? 4.45 : 5.8);
  const cut = filleted([
    [notch + 5.2, h], [notch + 5.2, low + 2.4, 1.1], [notch + 2.8, low, 1.6],
    [notch - 2.8, low, 1.6], [notch - 5.2, low + 2.4, 1.1], [notch - 5.2, h],
  ], 2);
  const shell = [...rim];
  if (round || slim) {
    const top = shell.findIndex(([x, y]) => y > h - 0.6 && x < notch + 5.2);
    shell.splice(top, 0, ...cut);
  }
  const face = round ? -0.55 : 0;
  const openings = [frame, ...wells];
  const mesh = eased(shell, -1.3, face, { front: round ? 0.65 : 0.95, steps: 3, holes: openings });
  const out: Piece[] = [
    solid(m.face, heel(mesh, m), place(), {
      weight: 0.85, line: eased(shell, -1.3, face, { holes: openings }), plain: true,
    }),
    ...wells.map((hole) => sheet("hole", hole, place(0, 0, -1.25), detail)),
    ...pieces,
    ...display(m),
  ];
  if (round) {
    const panel = filleted([
      [-6.8, 23.7, 0.7], [-6.8, 26.2, 0.5], [-18, 27.2, 7], [-28, 30.4, 7],
      [-31, 34, 4], [-31, 117.6, 1.5], [31, 117.6, 1.5], [31, 34, 4],
      [28, 30.4, 7], [18, 27.2, 7], [6.8, 26.2, 0.5], [6.8, 23.7, 0.7],
      [6.8, 5.5, 3], [-6.8, 5.5, 3],
    ], 3).reverse();
    const upper = panel.findIndex(([x, y]) => x < 0 && y > 117);
    panel.splice(upper, 0, ...cut.map(([x, y]): [number, number] => [x, Math.min(y, 117.6)]));
    out.push(body(m.face, panel, -0.55, 0, { holes: [frame, wells[4]], front: 0.45, steps: 2 }, place(), { weight: 0.55 }));
    for (const s of [-1, 1]) {
      const rail = filleted([[31.7, 35, 1], [35.8, 32, 2.4], [37.8, 38, 2], [37.8, 115, 2], [31.7, 117, 1]], 3);
      const side = s > 0 ? rail : rail.map(([x, y]): Point => [-x, y]).reverse();
      out.push(body(m.sides, side, -0.55, 0.45, {
        front: 0.8, steps: 2,
      }, place(), { weight: 0.5, plain: true }));
    }
  }
  out.push(body(slim || m.shape === "blue" ? "case-dusk" : m.face, inset(frame, 0.12), -1.3, -0.3, {
    front: 0.55, steps: 2, holes: [glass],
  }, place(), { weight: 0.45 }));
  return out;
}

function rear(m: Organiser, rim: Point[], battery: Point[]): Piece[] {
  const round = m.shape === "round";
  const [x, y] = stylusSeat(m);
  const back = -m.depth;
  const split = round ? -5.2 : -m.depth * 0.48;
  const socket = round ? 14 : 12;
  const edgeRim = rim.filter(([u, v]) => Math.abs(u) > socket || v >= 8);
  const base = round ? 1.8 : 0.8;
  const edge: Point[] = [
    [socket, base], ...edgeRim, [-socket, base],
    [-socket, 7.5], [-socket + 0.5, 8], [socket - 0.5, 8], [socket, 7.5],
  ];
  const channel = filleted([
    [x + 2.8, m.height - (round ? 0 : 0.8)], [x + 2.8, y + 2.6, 2.2], [x, y - 0.5, 2.2],
    [x - 2.8, y + 2.6, 2.2], [x - 2.8, m.height - (round ? 0 : 0.2)],
  ], 3);
  const start = edge.findIndex(([u, v]) => u < x + 2.8 && v > m.height - 3);
  const stop = edge.findIndex(([u, v]) => u < x - 2.8 && v > m.height - 3);
  edge.splice(start, stop - start, ...channel);
  const screws: Point[] = [[-21, 112], [21, 112], [-21, 9], [21, 9]];
  const holes = round ? [battery, ...screws.map(([u, v]) => circle(1.85, 12, u, v)), circle(0.85, 10, 19, 49)] : [];
  const casing = eased(edge, back, split - 0.28, {
    back: 1.5, steps: 3, holes, square: ([u, v]) => (u > x - 3 && v >= y - 1) || (Math.abs(u) <= socket && v <= 8),
  });
  const out: Piece[] = [
    solid(m.sides, heel(casing, m), place(), {
      line: eased(edge, back, split - 0.28), plain: true, weight: 0.85,
    }),
    solid("case-dusk", heel(eased(inset(rim, 0.35), split - 0.28, split), m), place(), detail),
    solid(m.sides, heel(eased(rim, split, -1.3, { front: 0.65, steps: 2 }), m), place(), { weight: 0.6, plain: true }),
    sheet("hole", plate(x - 2.8, y, x + 2.8, m.height, 1, 2), facing.back(0, 0, split - 0.28), detail),
    ...contacts(facing.bottom(0, 8, (back + split) / 2), 10, 1.8, 3.6),
  ];
  if (round) {
    for (const [u, v] of screws) {
      out.push(...crossScrew(facing.back(u, v, back + 1.9), 1.85));
    }
    out.push(
      sheet("hole", circle(0.85, 10), facing.back(19, 49, back + 2.2), detail),
      sheet("case-dusk", spot(0, 73, 47, 28, 2.2, 3), facing.back(0, 0, back), { weight: 0.35 }),
      ...[-1, 1].map((s) => sheet("hole", spot(s * 26.5, 101, 1.8, 6.5, 0.9, 3), facing.back(0, 0, back), detail)),
    );
  }
  return out;
}

export function casework(m: Organiser, battery: Point[]): Piece[] {
  const rim = outline(m);
  return [...rear(m, rim, battery), ...front(m, rim)];
}
