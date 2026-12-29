// Builds the mesh of a well-known machine from its description: one body, marks on its face, and the shapes that are not a block.
import * as THREE from "three";
import { type Box, box, cyl, type Material, plate, rbox, roundedSquare, torus, tube, type Vec3 } from "../kit.ts";
import type { DeviceState } from "../../moving.ts";
import { printed } from "../gadgets/printed.ts";
import { facing } from "../solid.ts";
import { placePad } from "./pad.ts";
import { bandPoints, type MachineSpec, type Mark, type MarkKind } from "./spec.ts";

const MATERIAL: Readonly<Record<MarkKind, Material>> = { screen: "black-glass", lcd: "pale-glass", dark: "plastic-gloss", panel: "plastic-black", slot: "hole", key: "key", light: "led-red" };

/** One mark, and the marks of its block, each at the middle of where it goes. */
export function eachMark(mark: Mark, each: (x: number, y: number) => void) {
  const cols = mark.cols ?? 1;
  const rows = mark.rows ?? 1;
  const gap = mark.gap ?? 0;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x = mark.x + (c - (cols - 1) / 2) * (mark.w + gap);
      const span = cols * (mark.w + gap) - gap;
      const along = span > 0 ? (x - mark.x) / (span / 2) : 0;
      const smile = (mark.bow ?? 0) * (1 - Math.min(1, along * along));
      const y = mark.y + ((rows - 1) / 2 - r) * (mark.h + gap) * (mark.face === "top" ? -1 : 1) - smile;
      each(x, y);
    }
  }
}

/** A rounded front, extruded by the thickness, centred on its own middle. */
function phoneShell(w: number, h: number, d: number, r: number): THREE.BufferGeometry {
  const bevel = Math.min(0.8, d / 6);
  const shape = roundedSquare(w, h, Math.min(r, w / 2 - 0.5, h / 2 - 0.5), 6);
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.4, d - 2 * bevel),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.45,
    bevelSegments: 2,
    curveSegments: 6,
  });
  g.computeBoundingBox();
  const box3 = g.boundingBox;
  if (box3) g.translate(-(box3.min.x + box3.max.x) / 2, -(box3.min.y + box3.max.y) / 2, -(box3.min.z + box3.max.z) / 2);
  g.deleteAttribute("uv");
  g.computeVertexNormals();
  return g;
}

function faceMarks(m: Box, marks: readonly Mark[], yOf: (y: number) => number, thick: number) {
  const thin = 0.45;
  for (const mark of marks) {
    if (mark.face !== "front" && mark.face !== "back") continue;
    const sign = mark.face === "front" ? 1 : -1;
    eachMark(mark, (x, y) => {
      const at: Vec3 = [x, yOf(y), sign * (thick / 2 + (mark.out ?? 0))];
      const tone = mark.material ?? MATERIAL[mark.kind];
      const pill = mark.kind === "key" && !mark.round && mark.h > 2 && mark.w > mark.h * 1.3;
      if (mark.round && mark.w >= 12) m.add(tone, torus(mark.w / 2 - 1.2, 0.9, 28, 8), at);
      else if (mark.round) m.add(tone, cyl(mark.w / 2, thin, 20), at, [90, 0, 0]);
      else if (pill && (tone === "alu" || tone === "brushed-silver" || tone === "shell-silver")) m.add(tone, plate(mark.w, mark.h, 0.55, 0.12, 0.2), at);
      else if (pill) m.add(tone, cyl(mark.h / 2, thin, 16), at, [90, 0, 0], { scale: [mark.w / mark.h, 1, 1] });
      else m.add(tone, box(mark.w, mark.h, thin), at);
    });
  }
}

/** Two halves on a hinge, the lid leaning back. Mark heights are from the open, flat photograph. */
function flipPhone(m: Box, spec: MachineSpec, state?: DeviceState) {
  const [size, , h] = spec.size;
  const w = spec.halves ?? size;
  const hinge = spec.hinge ?? h * 0.55;
  const lean = spec.lean ?? 20;
  const gap = 1.4;
  const lowerH = hinge - gap;
  const lidH = h - hinge - gap;
  const lowerT = spec.half ?? spec.size[1] * 0.5;
  const lidT = spec.lidThick ?? lowerT;
  const radius = Math.min(spec.corner, w / 2 - 0.4);
  m.add(spec.body, phoneShell(w, lowerH, lowerT, radius), [0, lowerH / 2, 0]);
  const [lipW, lipD, lipR] = spec.lip ?? [w * 0.94, 2.4, radius];
  if (spec.chin) m.add(spec.body, phoneShell(lipW, spec.chin, lowerT + lipD, Math.min(lipR, spec.chin / 2 - 0.3)), [0, spec.chin / 2, 0.5]);
  m.add(spec.body, cyl(2.4, w * 0.72, 18), [0, hinge, 1.4], [0, 0, 90]);
  if (spec.antenna) m.add("rubber", cyl(1.1, spec.antenna, 10), [w / 2 + 0.8, hinge - 1, -1]);
  const lidMarks = spec.marks.filter((mark) => mark.y - mark.h / 2 >= hinge - 1);
  faceMarks(m, spec.marks.filter((mark) => !lidMarks.includes(mark)), (y) => y, lowerT);
  if (spec.pad) placePad(m, spec.pad, lowerT / 2, state);
  const frame = new THREE.Matrix4().makeTranslation(0, hinge, -1.6).multiply(new THREE.Matrix4().makeRotationX((-lean * Math.PI) / 180));
  m.within(frame, () => {
    m.add(spec.body, phoneShell(w, lidH, lidT, radius), [0, lidH / 2, 0]);
    faceMarks(m, lidMarks, (y) => y - hinge, lidT);
  });
  return m;
}

/** A cover outline: round at the top, and a smile along the bottom (the middle hangs lower than the sides). Points sit around the middle. */
export function smileOutline(w: number, h: number, dip: number): [number, number][] {
  const r = Math.min(10, w / 4);
  const hw = w / 2;
  const hh = h / 2;
  const pts: [number, number][] = [[-hw, -hh + dip], [-hw, hh - r]];
  for (let k = 0; k <= 5; k++) {
    const a = Math.PI - (Math.PI / 2) * (k / 5);
    pts.push([-hw + r + r * Math.cos(a), hh - r + r * Math.sin(a)]);
  }
  for (let k = 0; k <= 5; k++) {
    const a = Math.PI / 2 - (Math.PI / 2) * (k / 5);
    pts.push([hw - r + r * Math.cos(a), hh - r + r * Math.sin(a)]);
  }
  pts.push([hw, -hh + dip]);
  for (let i = 1; i < 16; i++) {
    const x = hw - (i / 16) * w;
    const u = x / hw;
    pts.push([x, -hh + dip * u * u]);
  }
  return pts;
}

/** The silver cover: the smile outline, extruded a little and centred. */
function smileCover(w: number, h: number, d: number, dip: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  smileOutline(w, h, dip).forEach(([x, y], i) => {
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  });
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 4 });
  g.computeBoundingBox();
  const box3 = g.boundingBox;
  if (box3) g.translate(-(box3.min.x + box3.max.x) / 2, -(box3.min.y + box3.max.y) / 2, -(box3.min.z + box3.max.z) / 2);
  g.deleteAttribute("uv");
  g.computeVertexNormals();
  return g;
}

/** A shell that is narrower at the middle and round at the ends. */
function candyShell(w: number, h: number, d: number, pinch: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  const steps = 40;
  const ys: number[] = [];
  for (let i = 0; i <= steps; i++) ys.push(-h / 2 + (h * i) / steps);
  const half = (y: number) => {
    const u = (y + h / 2) / h;
    const side = w / 2 - pinch * Math.sin(Math.PI * u);
    const end = Math.min(u, 1 - u) * h;
    const r = 12;
    if (end < r) return side - r + Math.sqrt(Math.max(0.4, r * r - (r - end) * (r - end)));
    return side;
  };
  const right = ys.map((y) => [half(y), y] as const);
  const left = [...right].reverse().map(([x, y]) => [-x, y] as const);
  for (const [i, [x, y]] of [...right, ...left].entries()) {
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  const bevel = Math.min(0.8, d / 6);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.4, d - 2 * bevel),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.45,
    bevelSegments: 2,
    curveSegments: 4,
  });
  g.computeBoundingBox();
  const box3 = g.boundingBox;
  if (box3) g.translate(-(box3.min.x + box3.max.x) / 2, -(box3.min.y + box3.max.y) / 2, -(box3.min.z + box3.max.z) / 2);
  g.deleteAttribute("uv");
  g.computeVertexNormals();
  return g;
}

/** One rounded shell, marks on the front, and a stub antenna when the phone has one. The DynaTAC keeps its own shape. */
function shellPhone(m: Box, spec: MachineSpec, state?: DeviceState) {
  const [w, d, h] = spec.size;
  const r = Math.min(spec.corner, w / 2 - 0.6);
  m.add(spec.body, spec.waist ? candyShell(w, h, d, spec.waist) : phoneShell(w, h, d, r), [0, h / 2, 0]);
  if (spec.chin) m.add("alu-dark", phoneShell(w * 0.96, spec.chin, d + 1.2, 3), [0, spec.chin / 2, 0.7]);
  if (spec.antenna) m.add(spec.body, cyl(2.2, spec.antenna + 4, 12), [w * 0.32, h + spec.antenna / 2 - 2, 0]);
  const thin = 0.45;
  for (const mark of spec.marks) {
    if (mark.face !== "front") continue;
    eachMark(mark, (x, y) => {
      const tone = mark.material ?? MATERIAL[mark.kind];
      if (Math.abs(x) > w / 2) {
        const side = x < 0 ? -1 : 1;
        m.add(tone, box(1.6, mark.h, Math.min(6, d * 0.45)), [side * (w / 2 + 0.5), y, 0]);
        return;
      }
      const at: Vec3 = [x, y, d / 2 + (mark.out ?? 0)];
      if ((mark.bow ?? 0) > 0 && !mark.cols && mark.h < 2 && mark.w > 20) {
        // a bar that smiles, in one smooth band
        const line = Array.from({ length: 25 }, (_, i) => i / 24 - 0.5).map((t) => new THREE.Vector2(t * mark.w, -(mark.bow ?? 0) * (1 - (2 * t) ** 2)));
        const [over, under] = [1, -1].map((side) => line.map((p) => new THREE.Vector2(p.x, p.y + (side * mark.h) / 2)));
        const band = new THREE.ExtrudeGeometry(new THREE.Shape([...over, ...under.reverse()]), { depth: 0.35, bevelEnabled: false });
        m.add(tone, band, [mark.x, mark.y, d / 2 + (mark.out ?? 0) - 0.175]);
        return;
      }
      const cover = mark.kind === "panel" && mark.h > 36;
      const tall = mark.kind === "key" && !mark.round && mark.h > mark.w * 1.3;
      const pill = mark.kind === "key" && !mark.round && mark.w > mark.h * 1.4;
      const cap = mark.kind === "key" && !mark.round && !pill && !tall && mark.h > 2;
      if (cover && tone === "shell-silver") m.add(tone, smileCover(mark.w, mark.h, 1.6, 6), [x, y, d / 2 + (mark.out ?? 0)]);
      else if (cover) m.add(tone, phoneShell(mark.w, mark.h, 1.6, 8), [x, y, d / 2 + (mark.out ?? 0)]);
      else if (mark.round) m.add(tone, cyl(mark.w / 2, thin, 20), at, [90, 0, 0]);
      else if (tall) m.add(tone, cyl(mark.w / 2, thin, 16), at, [90, 0, 0], { scale: [1, 1, mark.h / mark.w] });
      else if (pill) m.add(tone, cyl(mark.h / 2, thin, 28), at, [90, 0, 0], { scale: [mark.w / mark.h, 1, 1] });
      else if (cap) m.add(tone, plate(mark.w, mark.h, 0.5, 0.12, 0.2), at);
      else m.add(tone, box(mark.w, mark.h, thin), at);
    });
  }
  if (spec.word) {
    const [word, high, right, ink] = spec.word;
    for (const letter of printed(ink, word, high, facing.top(right, h, 0), { heavy: true })) m.add(ink, letter.mesh.applyMatrix4(letter.at), [0, 0, 0]);
  }
  if (spec.pad) placePad(m, spec.pad, d / 2, state);
  return m;
}

export function machine(m: Box, spec: MachineSpec, state?: DeviceState) {
  const [w, d, h] = spec.size;
  if (spec.shape === "flip") return flipPhone(m, spec, state);
  if (spec.shape === "shell") return shellPhone(m, spec, state);
  if (spec.shape === "headphones") {
    for (const side of [-1, 1]) {
      m.add(spec.body, rbox(34, 110, d, spec.corner, 4), [side * (w / 2 - 17), 55, 0]);
      m.add("plastic-char", rbox(8, 92, d - 12, 12, 3), [side * (w / 2 - 38), 55, 0]);
    }
    m.add("plastic-char", tube(bandPoints("headphones", w, d, h), 6, 32, 8));
    return m;
  }
  if (spec.shape === "headset") {
    m.add(spec.body, rbox(w, h, d / 2, spec.corner, 4), [0, h / 2, d / 4]);
    m.add("black-glass", rbox(w - 10, h - 10, 2, spec.corner - 4, 3), [0, h / 2, d / 2 - 0.9]);
    m.add("plastic-grey", tube(bandPoints("headset", w, d, h), 6, 32, 8));
    return m;
  }
  if (spec.shape === "can") {
    const r = Math.min(w, d) / 2;
    m.add(spec.body, cyl(r, h * 0.78, 32), [0, h * 0.42, 0]);
    m.add(spec.body, box(r, 4, 4), [r * 0.4, h * 0.86, 0]);
    m.add(spec.body, cyl(4, 10, 16), [r * 0.85, h * 0.86, 0]);
  } else if (spec.shape === "dynatac") {
    // A dark battery along the rear, a light back of three panels, and a cream shell that steps back under the keypad.
    m.add("plastic-graphite", rbox(w - 4, h - 8, 22, 3, 2), [0, h / 2, -8]);
    m.add(spec.body, rbox(w - 2, h - 6, 6, 2, 2), [0, h / 2, -d / 2 + 2.6]);
    m.add(spec.body, rbox(w, 92, 22, 4, 2), [0, 148, 4]);
    m.add(spec.body, rbox(w - 1, 78, 16, 3, 2), [0, 62, 0]);
    m.add(spec.body, rbox(w - 2, 36, 24, 4, 2), [0, 20, 6]);
    m.add("plastic-black", rbox(56, 100, 8, 2, 2), [0, 136, 16]);
    m.add("plastic-black", cyl(14, 16, 28), [0, 174, 22], [90, 0, 0]);
    m.add("plastic-black", rbox(54, 82, 6, 2, 2), [0, 66, 10]);
  } else m.add(spec.body, rbox(w, h, d, Math.min(spec.corner, Math.min(w, d, h) / 2 - 0.1), 4), [0, h / 2, 0]);
  if (spec.antenna) {
    const len = spec.antenna;
    const x = spec.shape === "dynatac" ? 0 : -w * 0.22;
    const z = spec.shape === "dynatac" ? -3 : 0;
    m.add("rubber", cyl(7.2, 14, 16, 4.6), [x, h + 5, z]);
    m.add("rubber", cyl(4.6, len - 22, 20, 2.3), [x, h + 12 + (len - 22) / 2, z]);
    m.add("rubber", cyl(2.3, 10, 12, 1.6), [x, h + len - 8, z]);
  }
  const thin = 0.5;
  for (const mark of spec.marks) {
    eachMark(mark, (x, y) => {
      const onTop = mark.face === "top";
      const out = mark.out ?? 0;
      const depth = spec.shape === "dynatac" && mark.kind === "key" ? 2.4 : thin;
      const z = mark.face === "back" ? -d / 2 + depth / 2 - 0.05 - out : d / 2 - depth / 2 + 0.05 + out;
      const at: [number, number, number] = onTop ? [x, h - depth / 2 + 0.05 + out, y] : [x, y, z];
      const tone = mark.material ?? MATERIAL[mark.kind];
      if (mark.round) m.add(tone, cyl(mark.w / 2, depth, 24), at, onTop ? [0, 0, 0] : [90, 0, 0]);
      else if (onTop) m.add(tone, box(mark.w, depth, mark.h), at);
      else m.add(tone, box(mark.w, mark.h, depth), at);
    });
  }
  if (spec.word) {
    const [word, high, right, ink] = spec.word;
    for (const letter of printed(ink, word, high, facing.top(right, h, 0), { heavy: true })) m.add(ink, letter.mesh.applyMatrix4(letter.at), [0, 0, 0]);
  }
  if (spec.pad) placePad(m, spec.pad, d / 2, state);
  return m;
}
