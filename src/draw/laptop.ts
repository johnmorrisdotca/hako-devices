// The drawing of a laptop (build/laptop.ts), from the same numbers: the base, every key as its side and its top, the pad, the open lid and a picture on it. No mark.
import * as THREE from "three";
import { type Box, type Material, roundedSquare, type Vec3 } from "../build/kit.ts";
import { type LaptopSpec, laptopPlan, linkHeight } from "../build/laptop.ts";
import { stickAt } from "../build/laptop-features.ts";
import { outlinePoints } from "../build/laptop-outline.ts";
import { type Drawing, type SolidStyle, X } from "./drawing.ts";
import { homePicture } from "./pictures.ts";

const LINE = "#8fa1b8";
const SILVER: SolidStyle = { top: "url(#top)", front: "url(#metal)", side: "#1b2433" };
const DARK: SolidStyle = { top: "#141c2a", front: "#111a2a", side: "#0b111c" };
const PALE: SolidStyle = { top: "#46536a", front: "#3a475c", side: "#2c3648" };
const SHELLS: Partial<Record<Material, SolidStyle>> = {
  "shell-graphite": DARK,
  "shell-space-grey": DARK,
  "shell-slate": DARK,
  "plastic-black": DARK,
  "matte-black": DARK,
  "matt-black": DARK,
  "shell-dark-blue": { top: "#1b2433", front: "#141c2a", side: "#0f1622" },
  "plastic-white": PALE,
  "deck-white": PALE,
};
/** A cap's side and top; anything not listed is a black key. */
const CAPS: Partial<Record<Material, readonly [string, string]>> = {
  "plastic-white": ["#3a475c", "#6a7a92"],
  "shell-silver": ["#2c3648", "#56657c"],
  "key-blue": ["#2a3a63", "#44598c"],
};

/** A traced outline pushed `height` along `up` from `foot`: the walls that face the viewer, then whichever of its two faces does. */
function stood(d: Drawing, foot: readonly THREE.Vector3[], height: number, fills: { wall?: string; face?: string; back?: string; up?: THREE.Vector3 }, layer: number) {
  const up = fills.up ?? new THREE.Vector3(0, 1, 0);
  const head = foot.map((p) => p.clone().addScaledVector(up, height));
  const middle = foot.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(foot.length);
  const walls: Vec3[][] = [];
  const edges: [Vec3, Vec3][] = [];
  const far = fills.back !== undefined && d.facing(middle.clone().addScaledVector(up, height).toArray(), up.toArray());
  for (let i = 0; i < foot.length; i++) {
    const j = (i + 1) % foot.length;
    const along = foot[j].clone().sub(foot[i]);
    if (along.lengthSq() < 0.01) continue;
    const out = along.clone().cross(up);
    if (out.dot(foot[i].clone().sub(middle)) < 0) out.negate();
    if (!d.facing(foot[i].clone().add(foot[j]).multiplyScalar(0.5).toArray(), out.toArray())) continue;
    walls.push([foot[i], foot[j], head[j], head[i]].map((p) => p.toArray()));
    // the edge away from the face that shows
    const [a, b] = fills.back === undefined || far ? [foot[i], foot[j]] : [head[i], head[j]];
    edges.push([a.toArray(), b.toArray()]);
  }
  d.shapes(walls, { fill: fills.wall, stroke: fills.wall, sw: 0.6 }, layer);
  d.lines(edges, { stroke: LINE, sw: 2 }, layer + 0.05);
  const face = fills.back === undefined || far ? head : foot;
  d.flat(
    face.map((p) => p.toArray()),
    up.clone().multiplyScalar(face === head ? 1 : -1).toArray(),
    { fill: face === head ? (fills.back ?? fills.face) : fills.face, stroke: LINE, sw: 1.6 },
    layer + 0.1,
  );
}

export function laptopDrawing(d: Drawing, model: Box, s: LaptopSpec, pressed: readonly string[] = []) {
  const { w, d: depth, low, lid, base, keys, board, axis, L, sw, sh, sz, frame, rise, travel, pad } = laptopPlan(s);
  const shell = SHELLS[s.shell] ?? SILVER;
  if (s.outline) {
    const plan = outlinePoints(s.outline.base, w, depth, 10, 3);
    stood(d, plan.map(([x, z]) => new THREE.Vector3(x, 0, z - depth / 2)), base, { wall: shell.front, face: shell.top }, 0);
  } else if (s.taper === undefined) d.rounded(0, 0, w, depth, s.radius, 0, base, shell, 4);
  else {
    const plan = roundedSquare(w, depth, s.radius, 4).getPoints(4);
    const top = plan.map((p): Vec3 => [p.x, base, p.y]);
    d.hullOf([...top, ...plan.map((p): Vec3 => [p.x, low(p.y), p.y])], { fill: shell.front, stroke: LINE, sw: 2 }, 0);
    d.flat(top, [0, 1, 0], { fill: shell.top, stroke: LINE, sw: 1.2 }, 0.5);
  }
  const up: Vec3 = [0, 0, -1];
  const rim = s.rim ?? 2;
  if (s.deck) d.rect([0, base + 0.05, 0], X, up, w - 2 * rim, depth - 2 * rim, { fill: PALE.top, stroke: LINE, sw: 0.5 }, 0.8, s.radius - 1.5);
  if (s.keys.well === "tray") d.rect([0, base + 0.1, board.z], X, up, board.w + 4, board.d + 4, { fill: "#05080e", stroke: LINE, sw: 0.6 }, 1, 3);
  if (s.keys.well === "recess") d.rect([0, base + 0.1, board.z], X, up, board.w + 6, board.d + 6, { stroke: LINE, sw: 0.6 }, 1, 4);
  const sides: Vec3[][] = [];
  const tops: Vec3[][] = [];
  const own: { cap: Material; side: Vec3[]; top: Vec3[] }[] = [];
  for (const key of keys) {
    const special = s.keys.over?.[key.name];
    const y = base + 0.2 + (special?.rise ?? rise) - (pressed.includes(key.name) ? travel : 0);
    const at = (inset: number, height: number): Vec3[] => [
      [key.x - key.w / 2 + inset, height, key.z - key.d / 2 + inset],
      [key.x + key.w / 2 - inset, height, key.z - key.d / 2 + inset],
      [key.x + key.w / 2 - inset, height, key.z + key.d / 2 - inset],
      [key.x - key.w / 2 + inset, height, key.z + key.d / 2 - inset],
    ];
    if (key.outline) d.flat(key.outline.map(([x, z]): Vec3 => [key.x + x, y, key.z + z]), [0, 1, 0], { fill: PALE.top, stroke: LINE, sw: 0.6 }, 2.02);
    else if (key.strip && !key.blank) d.flat(at(0, base + 0.3), [0, 1, 0], { fill: "#05080e", stroke: LINE, sw: 0.4 }, 2);
    else if (special?.cap) own.push({ cap: special.cap, side: [...at(0, base + 0.2), ...at(0.5, y)], top: at(0.5, y) });
    else {
      sides.push([...at(0, base + 0.2), ...at(0.5, y)]);
      tops.push(at(0.5, y));
    }
  }
  const [side, top] = CAPS[s.keys.cap ?? "key"] ?? ["#0f1622", "#232e40"];
  d.shapes(sides, { fill: side, stroke: LINE, sw: 0.45 }, 2, true);
  d.shapes(tops, { fill: top, stroke: LINE, sw: 0.35 }, 2.01);
  for (const key of own) {
    const [under, over] = CAPS[key.cap] ?? [side, top];
    d.shapes([key.side], { fill: under, stroke: LINE, sw: 0.45 }, 2, true);
    d.shapes([key.top], { fill: over, stroke: LINE, sw: 0.35 }, 2.02);
  }
  const nub = s.stick && stickAt(keys);
  if (nub) d.circle([nub[0], base + 0.4 + rise + 2, nub[1]], X, up, 3.9, { fill: "#d5333c", stroke: LINE, sw: 0.4 }, 2.03);
  if (s.stick)
    for (const key of keys) if (key.below && key.name !== "click-middle") d.rect([key.x, base + 0.4 + rise, key.z + key.d / 2], X, up, key.w - 2, 1.4, { fill: "#d5333c" }, 2.04);
  // a hairline slot or seam is too fine for the line drawing
  for (const plate of (s.plates ?? []).filter((each) => each.h > 0.2 || Math.min(each.w, each.d) >= 2)) d.rect([plate.x, base + plate.h, -depth / 2 + plate.z], X, up, plate.w, plate.d, { fill: "#05080e", stroke: LINE, sw: 0.5 }, 1.5, plate.r ?? 1.5);
  if (s.hinges) for (const x of [-w / 2 + s.hinges.inset, w / 2 - s.hinges.inset]) d.rect([x, base + 5.2, -depth / 2 + 3], X, up, s.hinges.w, 8, { fill: "#56657c", stroke: LINE, sw: 0.7 }, 3.5, 2);
  if (pad) d.rect([pad.x, base + 0.1, pad.z], X, up, pad.w, pad.d, { stroke: LINE, sw: 1 }, 1, 6);
  for (const g of s.grilles ?? []) d.rect([g.x, base + 0.2, -depth / 2 + g.z], X, up, g.w, g.d, { fill: "#141c2a", stroke: LINE, sw: 0.4 }, 1.2, g.oval ? Math.min(g.w, g.d) / 2 : 2);
  if (s.button) d.circle([s.button[0], base + 1.4, -depth / 2 + s.button[1]], X, up, s.button[2], { fill: "#56657c", stroke: LINE, sw: 0.5 }, 2.03);
  if (s.ball) {
    const at: Vec3 = [0, base + 1.9, -depth / 2 + s.ball.z];
    d.circle(at, X, up, s.ball.r * 1.38, { fill: "#141c2a", stroke: LINE, sw: 0.6 }, 2.03);
    d.circle([0, base + 3, at[2]], X, up, s.ball.r, { fill: "#56657c", stroke: LINE, sw: 0.6 }, 2.04);
  }
  if (s.fulcrum)
    for (let i = 0; i < s.fulcrum.n; i++) d.rect([0, base + linkHeight(s.fulcrum, i), -depth / 2 + s.fulcrum.pitch * (i + 0.5)], X, up, w, s.fulcrum.pitch - 0.9, { fill: shell.top, stroke: LINE, sw: 0.7 }, 2.5 + i * 0.01, 1);
  if (s.barrels) for (const [from, to] of s.barrels.parts) d.rect([(from + to) / 2, base + (s.barrels.lift ?? 0.6) + s.barrels.r, -depth / 2 + axis], X, up, to - from - 1, s.barrels.r * 1.6, { fill: "#2c3648", stroke: LINE, sw: 0.7 }, 3.5, 3);
  // the lid: its back and its edge, then the picture on its inside
  if (s.outline) {
    const to = model.lidFrame ?? frame;
    const plan = outlinePoints(s.outline.lid, s.lidWidth ?? w, L, 10, 3);
    stood(d, plan.map(([x, z]) => new THREE.Vector3(x, -0.5, z).applyMatrix4(to)), lid + 0.5, { wall: "#1b2433", face: "#0b111c", back: "url(#top)", up: new THREE.Vector3(0, 1, 0).transformDirection(to) }, 3);
  } else d.placed(frame, [-w / 2, w / 2], [-0.5, lid], [0, L], { fills: { bottom: "#0b111c", top: "url(#top)", side: "#1b2433" }, sw: 2, layer: 3 });
  const pt = (x: number, y: number, z: number): Vec3 => new THREE.Vector3(x, y, z).applyMatrix4(model.lidFrame ?? frame).toArray();
  const inward: Vec3 = new THREE.Vector3(0, -1, 0).transformDirection(frame).toArray();
  const y = -0.7;
  d.flat([pt(-sw / 2, y, sz - sh / 2), pt(sw / 2, y, sz - sh / 2), pt(sw / 2, y, sz + sh / 2), pt(-sw / 2, y, sz + sh / 2)], inward, { fill: "url(#glass)", stroke: LINE, sw: 0.8 }, 4);
  homePicture(d, (u, v) => pt(-sw / 2 + u * sw, y - 0.1, sz + sh / 2 - v * sh), inward, 5);
  if (s.notch) {
    const high = sz + sh / 2;
    d.flat([pt(-s.notch / 2, y - 0.2, high), pt(s.notch / 2, y - 0.2, high), pt(s.notch / 2, y - 0.2, high - 6), pt(-s.notch / 2, y - 0.2, high - 6)], inward, { fill: "#05080e", stroke: LINE, sw: 0.5 }, 6);
  }
  return d;
}
