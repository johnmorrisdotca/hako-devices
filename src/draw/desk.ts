// The drawings of the machines described as data (build/desk.ts): the same pieces as the mesh, each drawn over the one before it, so a spec lists its pieces from the back to the front.
import { COVER, type DeskSpec, eachOfMark, facePoint, faceAxes, type Mark, type MarkKind, type Piece, type Ring } from "../build/desk.ts";
import type { Material, Vec3 } from "../build/kit.ts";
import { MATERIALS } from "../build/materials.ts";
import { HOLE } from "./common.ts";
import { type Drawing, type ShapeStyle, type SolidStyle } from "./drawing.ts";
import { inset, reliefLoops } from "../build/shell.ts";
import { drawCaps } from "./keys.ts";
import { homePicture } from "./pictures.ts";

const LINE = "#8fa1b8";
/** How a material's solid looks in a drawing: its top, its front and its side. Anything not listed is a dark solid. */
const LOOK: Partial<Record<Material, SolidStyle>> = {
  alu: { top: "url(#top)", front: "url(#metal)", side: "#1b2433" },
  "shell-silver": { top: "url(#top)", front: "url(#metal)", side: "#1b2433" },
  steel: { top: "url(#metal)", front: "url(#metal)", side: "#1b2433" },
  "alu-dark": { top: "#232e40", front: "#1b2433", side: "#141c2a" },
  clear: { top: "none", front: "none", side: "none" },
  "shell-space-grey": { top: "#232e40", front: "#1b2433", side: "#141c2a" },
  "plastic-white": { top: "#2c3a50", front: "#243042", side: "#1b2433" },
  "plastic-beige": { top: "#39382f", front: "#2e2d26", side: "#23231d" },
  "plastic-tan": { top: "#39382f", front: "#2e2d26", side: "#23231d" },
  "plastic-stone": { top: "#3a3933", front: "#2f2e29", side: "#24231f" },
  cream: { top: "#3b3a33", front: "#302f29", side: "#24241f" },
  "steel-taupe": { top: "#3a3834", front: "#2f2d2a", side: "#242220" },
  "line-blue": { top: "#1478a8", front: "#0f5f86", side: "#0b4662" },
  putty: { top: "#33322c", front: "#292823", side: "#1f1f1b" },
  "plastic-platinum": { top: "#383a38", front: "#2d2f2e", side: "#222424" },
  "plastic-light-grey": { top: "#383a3c", front: "#2d2f32", side: "#222427" },
  "plastic-stone-grey": { top: "#383a3c", front: "#2d2f32", side: "#222427" },
  "stone-shade": { top: "#383a3c", front: "#2d2f32", side: "#222427" },
  "plastic-dove-grey": { top: "#383a3c", front: "#2d2f32", side: "#222427" },
  "button-magenta": { top: "#8a2a55", front: "#6d1f43", side: "#521731" },
  "plastic-bondi": { top: "#1d4f59", front: "#173f48", side: "#113139" },
  "plastic-blue": { top: "#274a78", front: "#1f3d64", side: "#18304f" },
  "bezel-slate": { top: "#274a78", front: "#1f3d64", side: "#18304f" },
  "plastic-graphite": { top: "#1b2433", front: "#141c2a", side: "#0f1622" },
};
const lookOf = (mat: Material): SolidStyle => LOOK[mat] ?? { top: "#141c2a", front: "#111a2a", side: "#0b111c" };

const MARK_STYLE: Readonly<Record<Exclude<MarkKind, "light" | "louvre" | "perf">, ShapeStyle>> = {
  screen: { fill: "#0d1a2e", stroke: LINE, sw: 1 },
  lcd: { fill: "#26364c", stroke: LINE, sw: 1 },
  dark: HOLE,
  panel: { fill: "#111a2a", stroke: LINE, sw: 1 },
  slot: { fill: "#05080e" },
  key: { fill: "#232e40", stroke: LINE, sw: 0.7 },
  metal: { fill: "url(#metal)", stroke: LINE, sw: 0.7 },
  shell: { fill: "#1b2433", stroke: LINE, sw: 0.7 },
};


function ringPoints(ring: Ring, corner = 2): Vec3[] {
  const pts: Vec3[] = [];
  const hw = ring.w / 2;
  const hh = ring.h / 2;
  const r = Math.min(ring.r, hw - 0.01, hh - 0.01);
  const rb = Math.min(ring.rb ?? ring.r, hw - 0.01, hh - 0.01);
  for (const [cx, cy, a0, radius] of [
    [hw - r, hh - r, 0, r],
    [-hw + r, hh - r, 90, r],
    [-hw + rb, -hh + rb, 180, rb],
    [hw - rb, -hh + rb, 270, rb],
  ])
    for (let k = 0; k <= corner; k++) {
      const a = ((a0 + (90 * k) / corner) * Math.PI) / 180;
      pts.push([cx + radius * Math.cos(a), ring.y + cy + radius * Math.sin(a), ring.z]);
    }
  return pts;
}

/** The rectangle of a mark on its face, its corners rounded by `r`. */
function markPoints(mark: Mark, x: number, y: number, lift: number): Vec3[] {
  const { w, h } = mark;
  const r = mark.round ? w / 2 : Math.min(mark.r ?? 0, Math.min(w, h) / 2);
  if (r <= 0) return [facePoint(mark.face, mark.at, x - w / 2, y - h / 2, lift), facePoint(mark.face, mark.at, x + w / 2, y - h / 2, lift), facePoint(mark.face, mark.at, x + w / 2, y + h / 2, lift), facePoint(mark.face, mark.at, x - w / 2, y + h / 2, lift)];
  const pts: Vec3[] = [];
  const steps = mark.round ? 3 : 2;
  for (const [cx, cy, a0] of [
    [x + w / 2 - r, y + h / 2 - r, 0],
    [x - w / 2 + r, y + h / 2 - r, 90],
    [x - w / 2 + r, y - h / 2 + r, 180],
    [x + w / 2 - r, y - h / 2 + r, 270],
  ])
    for (let k = 0; k <= steps; k++) {
      const a = ((a0 + (90 * k) / steps) * Math.PI) / 180;
      pts.push(facePoint(mark.face, mark.at, cx + r * Math.cos(a), cy + r * Math.sin(a), lift));
    }
  return pts;
}

function drawMark(d: Drawing, mark: Mark, layer: number) {
  const { n } = faceAxes(mark.face);
  if (mark.kind === "light") {
    d.light(facePoint(mark.face, mark.at, mark.x, mark.y, 0.2), mark.mat === "led-red" || mark.mat === "led-ruby" ? "#ff6b6b" : mark.mat === "led-green" ? "#3ee07a" : "#f4f7ff", Math.max(1, mark.w / 2), layer + 0.2, n);
    return;
  }
  if (mark.kind === "louvre" || mark.kind === "perf") {
    const { x, y, w, h } = mark;
    d.flat(markPoints({ ...mark, r: 0 }, x, y, 0.1), n, mark.kind === "perf" ? { fill: "#141c2a", stroke: LINE, sw: 0.8 } : { fill: "#0b111c", stroke: LINE, sw: 1 }, layer);
    const lines = mark.kind === "perf" ? Math.min(mark.holes?.[1] ?? 8, 14) : Math.min(mark.slats ?? 8, 24);
    const rows: [Vec3, Vec3][] = [];
    for (let s = 0; s < lines; s++) {
      const yy = y + h / 2 - ((s + 0.5) * h) / lines;
      rows.push([facePoint(mark.face, mark.at, x - w / 2 + 1, yy, 0.2), facePoint(mark.face, mark.at, x + w / 2 - 1, yy, 0.2)]);
    }
    d.lines(rows, mark.kind === "perf" ? { stroke: "#05080e", sw: 1, dash: "0 2.4" } : { stroke: LINE, sw: 0.5 }, layer + 0.1, n);
    return;
  }
  const cols = mark.cols ?? 1;
  const rows = mark.rows ?? 1;
  if (!mark.round && rows === 1 && (mark.ribs || cols > 10) && mark.h > mark.w * 2) {
    // ribs: one thin line each
    const shown = mark.lines ?? cols;
    const pitch = ((mark.w + (mark.gap ?? 0)) * cols) / shown;
    const lines: [Vec3, Vec3][] = [];
    for (let c = 0; c < shown; c++) {
      const x = mark.x + (c - (shown - 1) / 2) * pitch;
      lines.push([facePoint(mark.face, mark.at, x, mark.y - mark.h / 2, 0.1), facePoint(mark.face, mark.at, x, mark.y + mark.h / 2, 0.1)]);
    }
    d.lines(lines, { stroke: "#05080e", sw: 0.7 }, layer, n);
    return;
  }
  if (!mark.round && cols === 1 && rows > 2) {
    // grooves: one thin line each
    const shown = mark.lines ?? rows;
    const pitchY = ((mark.h + (mark.gapY ?? mark.gap ?? 0)) * rows) / shown;
    const lines: [Vec3, Vec3][] = [];
    for (let row = 0; row < shown; row++) {
      const y = mark.y + ((shown - 1) / 2 - row) * pitchY;
      lines.push([facePoint(mark.face, mark.at, mark.x - mark.w / 2, y, 0.1), facePoint(mark.face, mark.at, mark.x + mark.w / 2, y, 0.1)]);
    }
    d.lines(lines, { stroke: "#05080e", sw: 0.7 }, layer, n);
    return;
  }
  if (cols * rows > 10 || (mark.round && cols * rows > 3)) {
    // a field of small marks: one dotted line a row, which costs far fewer bytes
    const pitch = mark.w + (mark.gap ?? 0);
    const pitchY = mark.h + (mark.gapY ?? mark.gap ?? 0);
    const a = d.at(facePoint(mark.face, mark.at, mark.x, mark.y, 0.1));
    const b = d.at(facePoint(mark.face, mark.at, mark.x + pitch, mark.y, 0.1));
    const px = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const lines: [Vec3, Vec3][] = [];
    for (let row = 0; row < rows; row++) {
      const y = mark.y + ((rows - 1) / 2 - row) * pitchY;
      const half = ((cols - 1) * pitch) / 2;
      lines.push([facePoint(mark.face, mark.at, mark.x - half, y, 0.1), facePoint(mark.face, mark.at, mark.x + half, y, 0.1)]);
    }
    d.lines(lines, { stroke: "#05080e", sw: Math.max(0.8, px * (mark.w / pitch)), dash: `0 ${Math.round(px * 10) / 10}` }, layer, n);
    return;
  }
  if (mark.line) {
    eachOfMark(mark, (x, y) => void d.flat(markPoints(mark, x, y, 0.1), n, { stroke: mark.tint && mark.mat ? MATERIALS[mark.mat].color : "#05080e", sw: 0.8 }, layer));
    return;
  }
  // too thin to carry a line of its own
  const style: ShapeStyle = mark.tint && mark.mat ? { fill: MATERIALS[mark.mat].color } : Math.min(mark.w, mark.h) < 4 ? { fill: MARK_STYLE[mark.kind].fill } : MARK_STYLE[mark.kind];
  eachOfMark(mark, (x, y) => void d.flat(markPoints(mark, x, y, 0.1), n, style, layer));
}

/** A side outline that is a curve: the faces towards the viewer in runs of one fill, a line at each sharp bend and where the curve turns out of sight, and the two ends. */
function drawCurvedSide(d: Drawing, piece: Extract<Piece, { is: "side" }>, look: SolidStyle, layer: number) {
  const x = piece.x ?? 0;
  const half = piece.w / 2;
  const pts = piece.points;
  const n = pts.length;
  const point = (i: number, side: number): Vec3 => [x + side * half, pts[i % n][1], pts[i % n][0]];
  let area = 0;
  for (let i = 0; i < n; i++) area += pts[i][0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * pts[i][1];
  const turn = area > 0 ? 1 : -1;
  const normalOf = (i: number): Vec3 => [0, -(pts[(i + 1) % n][0] - pts[i][0]) * turn, (pts[(i + 1) % n][1] - pts[i][1]) * turn];
  const seen = pts.map((_, i) => {
    const a = point(i, 0);
    const b = point(i + 1, 0);
    const normal = normalOf(i);
    if ((piece.tray && normal[1] > Math.abs(normal[2])) || !d.facing([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], normal)) return null;
    return Math.abs(normal[1]) > Math.abs(normal[2]) ? look.top : look.front;
  });
  for (let i = 0; i < n; i++) {
    if (!seen[i] || seen[(i - 1 + n) % n] === seen[i]) continue;
    let j = i;
    while (seen[(j + 1) % n] === seen[i] && (j + 1) % n !== i) j++;
    const run: number[] = [];
    for (let k = i; k <= j + 1; k++) run.push(k);
    d.shapes([[...run.map((k) => point(k, -1)), ...run.reverse().map((k) => point(k, 1))]], { fill: seen[i] ?? undefined }, layer);
  }
  const edges: [Vec3, Vec3][] = [];
  for (let i = 0; i < n; i++) {
    const before = (i - 1 + n) % n;
    const a = normalOf(before);
    const b = normalOf(i);
    const bend = (a[1] * b[1] + a[2] * b[2]) / (Math.hypot(a[1], a[2]) * Math.hypot(b[1], b[2]));
    const edge = !seen[before] !== !seen[i];
    if (edge || (seen[i] && bend < 0.82)) edges.push([point(i, -1), point(i, 1)]);
  }
  // a thin plate is a part of a face, not a body: a lighter line
  const sw = piece.fine ? 0.7 : piece.tray || piece.w < 3 ? 1 : 1.6;
  d.lines(edges, { stroke: LINE, sw }, layer + 0.02);
  d.flat(pts.map((_, i) => point(i, 1)), [1, 0, 0], { fill: look.side, stroke: LINE, sw }, layer + 0.05);
  d.flat(pts.map((_, i) => point(i, -1)), [-1, 0, 0], { fill: look.side, stroke: LINE, sw }, layer + 0.05);
}

/** A body drawn from above: the runs of its wall that look at the viewer, its top out to the wall, and the line where the top starts to fall to it. */
function drawRelief(d: Drawing, piece: Extract<Piece, { is: "relief" }>, look: SolidStyle, layer: number) {
  const loops = reliefLoops(piece.plan, piece.top, piece.round, piece.rings);
  const rim = loops[loops.length - 1].map((p) => [p.x, p.y, p.z] as Vec3);
  const shoulder = loops[loops.length - 5].map((p) => [p.x, p.y, p.z] as Vec3);
  const n = rim.length;
  let area = 0;
  for (let i = 0; i < n; i++) area += rim[i][0] * rim[(i + 1) % n][2] - rim[(i + 1) % n][0] * rim[i][2];
  const turn = area > 0 ? 1 : -1;
  const seen = rim.map((a, i) => {
    const b = rim[(i + 1) % n];
    return d.facing([(a[0] + b[0]) / 2, (a[1] + piece.y0) / 2, (a[2] + b[2]) / 2], [(b[2] - a[2]) * turn, 0, -(b[0] - a[0]) * turn]);
  });
  for (let i = 0; i < n; i++) {
    if (!seen[i] || seen[(i - 1 + n) % n]) continue;
    const run: Vec3[] = [rim[i]];
    let j = i;
    while (seen[j % n] && j < i + n) run.push(rim[++j % n]);
    d.shapes([[...run, ...run.reverse().map((p) => [p[0], piece.y0, p[2]] as Vec3)]], { fill: look.front, stroke: LINE, sw: 1.6 }, layer);
  }
  d.shapes([rim], { fill: look.top, stroke: LINE, sw: 1.6 }, layer + 0.02);
  d.shapes([shoulder], { fill: look.top, stroke: LINE, sw: 0.7 }, layer + 0.04);
}

/** A hand-held body: its underside, its rim and its top, each as the outline at that height, the top and the underside in from the rim by the rounded edge. */
function drawPad(d: Drawing, piece: Extract<Piece, { is: "pad" }>, look: SolidStyle, layer: number) {
  // the two inner lines are soft: every other corner is enough for them
  const inner = inset(piece.plan, piece.inset).filter((_, i) => i % 2 === 0);
  const sw = piece.fine ? 0.7 : 1.6;
  d.shapes([inner.map(([x, z]) => [x, piece.bottom(x, z, piece.inset), z] as Vec3)], { fill: look.side, stroke: LINE, sw }, layer);
  d.shapes([piece.plan.map(([x, z]) => [x, piece.top(x, z, 0), z] as Vec3)], { fill: look.front, stroke: LINE, sw }, layer + 0.02);
  d.shapes([inner.map(([x, z]) => [x, piece.top(x, z, piece.inset), z] as Vec3)], { fill: look.top, stroke: LINE, sw: 0.7 }, layer + 0.04);
}

/** An upright solid with any outline: the runs of its wall that look at the viewer, and its top. */
function drawPlate(d: Drawing, piece: Extract<Piece, { is: "plate" }>, look: SolidStyle, layer: number) {
  const { every = 1 } = piece;
  const plan = every > 1 ? piece.plan.filter((_, i) => i % every === 0) : piece.plan;
  const n = plan.length;
  let area = 0;
  for (let i = 0; i < n; i++) area += plan[i][0] * plan[(i + 1) % n][1] - plan[(i + 1) % n][0] * plan[i][1];
  const turn = area > 0 ? 1 : -1;
  const point = (i: number, y: number): Vec3 => [plan[i % n][0], y, plan[i % n][1]];
  const seen = plan.map((a, i) => {
    const b = plan[(i + 1) % n];
    return d.facing([(a[0] + b[0]) / 2, (piece.y0 + piece.y1) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) * turn, 0, -(b[0] - a[0]) * turn]);
  });
  const sw = piece.fine ? 0.7 : 1.6;
  for (let i = 0; i < n; i++) {
    // a plate thinner than its own line has no wall to show
    if (piece.y1 - piece.y0 < 1 || !seen[i] || seen[(i - 1 + n) % n]) continue;
    const run: number[] = [i];
    let j = i;
    while (seen[j % n] && j < i + n) run.push(++j);
    d.shapes([[...run.map((k) => point(k, piece.y0)), ...run.reverse().map((k) => point(k, piece.y1))]], { fill: look.front, stroke: LINE, sw }, layer);
  }
  d.flat(plan.map((_, i) => point(i, piece.y1)), [0, 1, 0], { fill: look.top, stroke: LINE, sw: piece.fine ? 0.7 : 1 }, layer + 0.02);
}

/** A body with flat sides: each side between two rings, and both ends, as a face of its own, toned by the way it looks. */
function drawFaces(d: Drawing, rings: readonly Ring[], look: SolidStyle, layer: number) {
  const turn = d.placement().elements;
  const middle = (points: Vec3[]) => points.reduce((sum, p) => sum.map((v, i) => v + p[i] / points.length) as Vec3, [0, 0, 0] as Vec3);
  const corners = rings.map((ring) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]): Vec3 => [(x * ring.w) / 2, ring.y + (y * ring.h) / 2, ring.z]));
  const face = (points: Vec3[], inside: Vec3, edged = true) => {
    const [u, v] = [1, 2].map((i) => points[i].map((n, axis) => n - points[0][axis]));
    const out = middle(points).map((n, axis) => n - inside[axis]);
    const across: Vec3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const normal = across[0] * out[0] + across[1] * out[1] + across[2] * out[2] < 0 ? (across.map((n) => -n) as Vec3) : across;
    const [x, y, z] = [0, 1, 2].map((row) => Math.abs(turn[row] * normal[0] + turn[row + 4] * normal[1] + turn[row + 8] * normal[2]));
    d.flat(points, normal, { fill: y > x && y > z ? look.top : x > z ? look.side : look.front, ...(edged ? { stroke: LINE, sw: 1.2 } : {}) }, layer);
  };
  for (let i = 0; i + 1 < rings.length; i++) {
    const inside = middle([...corners[i], ...corners[i + 1]]);
    // two rings close together are a softened edge: its faces are filled and have no line of their own
    const edged = Math.abs(rings[i + 1].z - rings[i].z) > 6;
    for (let k = 0; k < 4; k++) face([corners[i][k], corners[i][(k + 1) % 4], corners[i + 1][(k + 1) % 4], corners[i + 1][k]], inside, edged);
    if (i === 0) face(corners[0], inside);
    if (i === rings.length - 2) face(corners[i + 1], inside);
  }
}

function drawPiece(d: Drawing, piece: Piece, layer: number, pressed?: readonly string[]) {
  if (piece.is === "block") {
    const { x = 0, z = 0, w, d: depth, r = 0, y0, y1, mat } = piece;
    const style = { ...lookOf(mat), layer, ...(piece.fine ? { sw: 0.7 } : {}) };
    if (r > 0) d.rounded(x, z, w, depth, Math.min(r, Math.min(w, depth) / 2 - 0.01), y0, y1, style, 3);
    else d.box(x - w / 2, x + w / 2, y0, y1, z - depth / 2, z + depth / 2, style);
  } else if (piece.is === "loft") {
    const look = lookOf(piece.mat);
    if (piece.faces) return void drawFaces(d, piece.rings, look, layer);
    const loops = piece.rings.map((ring) => ringPoints(ring));
    if (piece.plain) return void d.hullOf(loops.flat(), { fill: look.front, stroke: LINE, sw: 0.7 }, layer);
    d.hullOf(loops.flat(), { fill: look.side, stroke: LINE, sw: piece.fine ? 0.7 : 1.6 }, layer);
    const first = piece.rings[0];
    const last = piece.rings[piece.rings.length - 1];
    const front = first.z > last.z ? first : last;
    const back = first.z > last.z ? last : first;
    // the top, from the front ring to the back one, then the face looking at the viewer
    const span = (ring: Ring) => [
      [-ring.w / 2 + Math.min(ring.r, ring.w / 2), ring.y + ring.h / 2, ring.z],
      [ring.w / 2 - Math.min(ring.r, ring.w / 2), ring.y + ring.h / 2, ring.z],
    ] as Vec3[];
    const [fa, fb] = span(front);
    const [ba, bb] = span(back);
    const normalUp: Vec3 = [0, front.z - back.z, -(front.y + front.h / 2 - back.y - back.h / 2)];
    d.flat([fa, fb, bb, ba], normalUp, { fill: look.top }, layer + 0.05);
    d.flat(ringPoints(front), [0, 0, 1], { fill: look.front, stroke: LINE, sw: piece.fine ? 0.7 : 1.2 }, layer + 0.1);
  } else if (piece.is === "relief") drawRelief(d, piece, lookOf(piece.mat), layer);
  else if (piece.is === "pad") drawPad(d, piece, lookOf(piece.mat), layer);
  else if (piece.is === "plate") drawPlate(d, piece, lookOf(piece.mat), layer);
  else if (piece.is === "keys") drawCaps(d, piece.layout, piece.cap, layer, pressed);
  else if (piece.is === "signs") d.strokes(piece.marks.flatMap((sign) => sign.lines.map((line) => line.map(([x, z]) => [x, typeof sign.y === "number" ? sign.y : sign.y(x, z), z] as Vec3))), { stroke: LINE, sw: 0.6 }, layer);
  else if (piece.is === "side" && piece.smooth) drawCurvedSide(d, piece, lookOf(piece.mat), layer);
  else if (piece.is === "side") {
    const look = lookOf(piece.mat);
    const x = piece.x ?? 0;
    const half = piece.w / 2;
    const n = piece.points.length;
    const point = (i: number, side: number): Vec3 => [x + side * half, piece.points[i][1], piece.points[i][0]];
    // which way the outline goes round decides which way each strip looks
    let area = 0;
    for (let i = 0; i < n; i++) area += piece.points[i][0] * piece.points[(i + 1) % n][1] - piece.points[(i + 1) % n][0] * piece.points[i][1];
    const turn = area > 0 ? 1 : -1;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const dz = piece.points[j][0] - piece.points[i][0];
      const dy = piece.points[j][1] - piece.points[i][1];
      const normal: Vec3 = [0, -dz * turn, dy * turn];
      const fill = Math.abs(normal[1]) > Math.abs(normal[2]) ? look.top : look.front;
      d.flat([point(i, -1), point(i, 1), point(j, 1), point(j, -1)], normal, { fill, stroke: LINE, sw: 0.8 }, layer);
    }
    const right = piece.points.map((_, i) => point(i, 1));
    d.flat(right, [1, 0, 0], { fill: look.side, stroke: LINE, sw: 1.4 }, layer + 0.05);
    d.flat(piece.points.map((_, i) => point(i, -1)), [-1, 0, 0], { fill: look.side, stroke: LINE, sw: 1.4 }, layer + 0.05);
  } else if (piece.is === "turned") {
    const look = lookOf(piece.mat);
    const x = piece.x ?? 0;
    const z = piece.z ?? 0;
    const ring = (r: number, y: number, seg = piece.sides ?? 20): Vec3[] => Array.from({ length: seg }, (_, k) => [x + r * Math.cos((k * 2 * Math.PI) / seg), y, z + r * Math.sin((k * 2 * Math.PI) / seg)] as Vec3);
    if (piece.hollow) {
      // a well: the half of its wall that looks at the viewer, and the floor as far as the near rim lets it be seen
      const seg = piece.sides ?? 20;
      const [r, y0, y1] = [Math.max(...piece.points.map((p) => p[0])), Math.min(...piece.points.map((p) => p[1])), Math.max(...piece.points.map((p) => p[1]))];
      const on = (k: number, y: number): Vec3 => [x + r * Math.cos((k * 2 * Math.PI) / seg), y, z + r * Math.sin((k * 2 * Math.PI) / seg)];
      const far = Array.from({ length: seg }, (_, k) => d.facing(on(k + 0.5, y0), [-Math.cos(((k + 0.5) * 2 * Math.PI) / seg), 0, -Math.sin(((k + 0.5) * 2 * Math.PI) / seg)]));
      const from = far.findIndex((f, k) => f && !far[(k + seg - 1) % seg]);
      const count = far.filter(Boolean).length;
      const arc = (y: number, start: number, n: number): Vec3[] => Array.from({ length: n + 1 }, (_, i) => on(start + i, y));
      if (from < 0) return;
      d.flat([...arc(y1, from, count), ...arc(y0, from, count).reverse()], [0, 1, 0], { fill: look.side, stroke: LINE, sw: 0.7 }, layer);
      d.flat([...arc(y0, from, count), ...arc(y1, from + count, seg - count)], [0, 1, 0], { fill: look.front, stroke: LINE, sw: 0.7 }, layer + 0.05);
      return;
    }
    d.hullOf(piece.points.flatMap(([r, y]) => (r > 0.01 ? ring(r, y) : [[x, y, z] as Vec3])), { fill: look.front, stroke: LINE, sw: piece.fine ? 0.7 : 1.6 }, layer);
    for (const y of piece.rims ?? []) {
      const at = piece.points.reduce((best, p) => (Math.abs(p[1] - y) < Math.abs(best[1] - y) ? p : best));
      d.flat(ring(at[0], y).reverse(), [0, 1, 0], { fill: look.top, stroke: LINE, sw: piece.fine ? 0.7 : 1 }, layer + 0.05);
    }
  } else if (piece.is === "wrap") {
    // it lies on the back: the drawing looks at the front
  } else if (piece.is === "band") {
    const ring = (r: number, y: number): Vec3[] => Array.from({ length: 16 }, (_, k) => [r * Math.cos((k * Math.PI) / 8), y, r * Math.sin((k * Math.PI) / 8)] as Vec3);
    d.hullOf([...ring(piece.r0, piece.y0), ...ring(piece.r1, piece.y1)], { fill: "#0b111c", stroke: LINE, sw: 1.2 }, layer);
  } else if (piece.is === "tube") {
    const look = lookOf(piece.mat);
    const a = d.at(piece.points[0]);
    const b = d.at([piece.points[0][0] + 1, piece.points[0][1], piece.points[0][2]]);
    const px = Math.max(1.4, 2 * piece.r * Math.hypot(a[0] - b[0], a[1] - b[1]));
    const points = [...piece.points] as Vec3[];
    d.line(points, { stroke: LINE, sw: piece.drawn ?? Math.max(2.6, px + 1) }, layer);
    d.line(points, { stroke: look.front === "url(#metal)" ? "#3a475c" : "#1b2433", sw: piece.drawn ? piece.drawn * 0.5 : Math.max(2.6, px) }, layer + 0.05);
  } else if (piece.is === "wire") d.cord([...piece.points] as Vec3[], piece.r, "#1b2433", layer, piece.coil);
  else if (piece.is === "screen") {
    const [cx, cy, z] = piece.at;
    const { w, h } = piece;
    homePicture(d, (u, v) => [cx - w / 2 + u * w, cy + h / 2 - v * h, z + 0.05], [0, 0, 1], layer);
  } else drawMark(d, piece, layer);
}

/** One machine's drawing from its pieces. */
export function deskDrawing(d: Drawing, spec: DeskSpec, pressed?: readonly string[]) {
  if (spec.packed) d.packed = true;
  const trail = spec.trail ?? [];
  const draw = (piece: Piece, layer: number) => {
    if (piece.only === "mesh") return;
    if (piece.frame) d.within(piece.frame, () => drawPiece(d, piece, layer, pressed));
    else drawPiece(d, piece, layer, pressed);
  };
  for (const [at, piece] of [...trail, ...spec.pieces].entries()) draw(piece, (at - trail.length) * 0.2);
  // a part that moves is painted after everything it can cover: the device, and what lies in a place under it (build/assemble.ts)
  d.over(COVER, () => {
    for (const [at, piece] of (spec.parts ?? []).flatMap((part) => part.pieces).entries()) draw(piece, at * 0.2);
  });
  return d;
}

