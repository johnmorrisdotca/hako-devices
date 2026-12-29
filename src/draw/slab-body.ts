// The drawing of a phone or tablet that is a row of numbers: what shows on its front, from the same row as its mesh.
import * as THREE from "three";
import { turnedOpen } from "../build/doors.ts";
import type { Box, Vec3 } from "../build/kit.ts";
import { placer, type SlabBody, SOCKET_SIZE } from "../build/slab-body.ts";
import { openingsOf } from "../moving.ts";
import type { Drawing } from "./drawing.ts";
import { homePicture, phonePicture } from "./pictures.ts";
import { roundedOn, slabOnStand } from "./tablets.ts";

/** The colour of the shell's edge in a drawing, by its material. */
const EDGE_COLOUR: Readonly<Record<string, string>> = { alu: "#5d6b80", "shell-silver": "#5d6b80", "shell-white": "#6b7688", "plastic-white": "#6b7688" };

/** The front of a white tablet in a line drawing. */
const PALE_FRONT = "#d9dde3";

export function drawSlabBody(d: Drawing, model: Box, body: SlabBody) {
  const portrait = !body.landscape;
  const shell = body.kickstand && body.shell === "shell-graphite" ? "#28292d" : EDGE_COLOUR[body.shell] ?? "#3e5f8a";
  const pale = body.paleDrawing ? PALE_FRONT : undefined;
  slabOnStand(d, model, { shell, face: pale, picture: body.landscape || body.wide ? homePicture : phonePicture });
  const { w, h, t, frame } = model.slabFacts as NonNullable<Box["slabFacts"]>;
  const [W, H] = portrait ? [w, h] : [h, w];
  const out: Vec3 = new THREE.Vector3(0, 0, 1).transformDirection(frame).toArray();
  const at = placer(body, W, H);
  const lift = (x: number, y: number): Vec3 => new THREE.Vector3(x, y, 0.3).applyMatrix4(frame).toArray();
  const pill = (cu: number, cv: number, pw: number, ph: number, r: number, layer: number, fill = "#05080e") => {
    const [cx, cy] = at(cu, cv);
    const [a, b] = portrait ? [pw, ph] : [ph, pw];
    const pts: Vec3[] = [];
    const round = Math.min(r, a / 2, b / 2);
    for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]] as const)
      for (let k = 0; k <= 3; k++) {
        const angle = ((a0 + 30 * k) * Math.PI) / 180;
        pts.push(lift(cx + sx * (a / 2 - round) + round * Math.cos(angle), cy + sy * (b / 2 - round) + round * Math.sin(angle)));
      }
    d.flat(pts, out, { fill, stroke: "#8fa1b8", sw: 0.6 }, layer);
  };
  const { home, wheel, notch, island, receiver, key, speakers } = body.front;
  if (body.kickstand) {
    const { camera } = body.front;
    const slope = body.kickstand.taper;
    for (const side of ["left", "right", "top"] as const) {
      const ox = side === "left" ? -1 : side === "right" ? 1 : 0;
      const oy = side === "top" ? 1 : 0;
      const across = new THREE.Vector3(-oy, ox, 0).transformDirection(frame).toArray();
      const depth = new THREE.Vector3(ox * slope, oy * slope, 1).transformDirection(frame).toArray();
      const inset = slope * (t / 2 - 0.55);
      for (const [kind, along, length] of body[side] ?? []) {
        const x = ox ? ox * (w / 2 - inset) : along - w / 2;
        const y = oy ? h - inset : h - along;
        const centre = new THREE.Vector3(x, y, -t / 2).applyMatrix4(frame).toArray();
        const [a, b] = SOCKET_SIZE[kind] ?? [length ?? 3.5, kind === "button" ? 3 : 2];
        const style = { fill: kind === "button" ? shell : "#070a10", stroke: "#8fa1b8", sw: 0.45 };
        if (kind === "jack") d.circle(centre, across, depth, a / 2, style, 3);
        else d.rect(centre, across, depth, a, b, style, 3, 0.45);
      }
    }
    if (body.kickstand.cameraBar) pill(w / 2, 9, 56, 5, 2.5, 5);
    for (const [x, y, radius] of [...(camera ? [camera] : []), ...(body.kickstand.sensors ?? [])]) {
      pill(x, y, 2 * radius, 2 * radius, radius, 6);
    }
    const motion = model.nodes.get("open-kickstand")?.extras?.open as { at: number } | undefined;
    if (motion?.at) {
      const panel = frame.clone().multiply(turnedOpen(openingsOf(body.key).kickstand, motion.at));
      const inset = (t - 2.05) * body.kickstand.taper + 0.25;
      const points = roundedOn(panel, w - 2 * inset, h / 2 - inset, body.r - inset, -t, inset);
      const normal = new THREE.Vector3(0, 0, 1).transformDirection(panel);
      const style = { fill: shell, stroke: "#8fa1b8", sw: 0.8 };
      d.flat(points, normal.toArray(), style, 0);
      d.flat(points, normal.negate().toArray(), style, 0);
    }
  }
  if (wheel) {
    pill(W / 2, wheel[0], wheel[1] * 2, wheel[1] * 2, wheel[1], 5, "#c9ced6");
    pill(W / 2, wheel[0], wheel[2] * 2, wheel[2] * 2, wheel[2], 6, "#aab1bc");
  }
  if (home) pill(W / 2, home[0], home[1] * 2, home[1] * 2, home[1], 5);
  if (key) pill(W / 2, key[0], key[1], key[2], key[3], 5, pale);
  for (const [x, y, pw, ph, r] of body.front.plates ?? []) pill(x + pw / 2, y + ph / 2, pw, ph, r, 5);
  for (const [sw, sh, y, x = W / 2] of speakers ?? []) pill(x, y, sw, sh, Math.min(sw, sh) / 2, 5);
  if (notch) pill(W / 2, body.screen[2] + notch[1] / 2 - 1, notch[0], notch[1] + 2, notch[2], 5);
  if (island) pill(W / 2, island[2], island[0], island[1], island[1] / 2, 5);
  if (receiver) pill(W / 2, receiver[2], receiver[0], receiver[1], receiver[1] / 2, 5);
  return d;
}
