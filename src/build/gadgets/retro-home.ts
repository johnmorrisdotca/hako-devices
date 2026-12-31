// A console television of about 1950 with a round picture tube, a flat pocket television of the early 1980s and a drawing toy with two knobs. Our own designs of ordinary kinds, for no maker in
// particular. Sizes are in millimetres: x across from the middle, y up from the floor or the table, z towards the reader.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { cut, type Frame, glass, grain, on, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { turning } from "../moving-nodes.ts";
import { port } from "../ports.ts";
import { bar, circle, dots, facing, grid, lit, type Piece, place, type Point, pushed, rod, roundRect, sheet, solid, stood, stud, turned, wire } from "../solid.ts";
import { printed } from "./printed.ts";
import { chip, hoop, louvres, lying, quiet } from "./projector-parts.ts";

/** A picture's face that bulges by `rise` in its middle. */
function domed(w: number, h: number, rise: number): THREE.BufferGeometry {
  const face = new THREE.PlaneGeometry(w, h, 20, 20);
  const p = face.getAttribute("position");
  for (let i = 0; i < p.count; i++) p.setZ(i, rise * (1 - 0.5 * ((p.getX(i) / w) * 2) ** 2 - 0.5 * ((p.getY(i) / h) * 2) ** 2));
  face.computeVertexNormals();
  return face;
}
const flat = (list: readonly THREE.BufferGeometry[]) => mergeGeometries(list.map((g) => { const one = g.index ? g.toNonIndexed() : g; one.deleteAttribute("uv"); return one; }));
/** A turned knob that goes round, with ribs about its skirt and a pointer. */
const knob = (name: string, r: number, high: number, at: Frame, mat: Material, cap: Material, mark: Material): Piece[] =>
  turning(name, at, [
    lying(mat, [[r, 0], [r, high * 0.35], [r * 0.82, high * 0.5], [r * 0.76, high * 0.92], [r * 0.68, high], [0.1, high]], at, { weight: 0.9 }, 28, 18), stud(cap, r * 0.52, 0.6, 0.2, on(at, 0, 0, high), { weight: 0.4 }, 18),
    solid(mat, flat(upTo(16).map((k) => new THREE.BoxGeometry(r * 0.09, r * 0.07, high * 0.4).translate(0, r * 0.79, high * 0.7).rotateZ((k * Math.PI) / 8))), at, { only: "mesh" }), sheet(mark, roundRect(r * 0.08, r * 0.2, 0.2, 1), on(at, 0, r * 0.88, high * 0.42), { weight: 0.3, tint: true, lift: 0.3 }),
  ]);

export const roundTube: Making = () => {
  const [w, h, d, foot] = [660, 800, 470, 74];
  const front = d / 2;
  const mid = foot + h / 2;
  const tube = place(0, 620, front);
  const cloth = place(0, 220, front);
  const [cw, ch] = [500, 218];
  return {
    pieces: quiet([
      // four turned feet and the cabinet, with its darker plinth and overhanging top
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => turned("tv-wood-edge", [[13, 0], [16, 4], [20, 40], [26, foot - 6], [26, foot]], place(i * 278, 0, k * 182), { weight: 1 }, 18, 14))),
      pushed("tv-wood", roundRect(w, h, 16, 4), d - 60, 4, place(0, mid, -front), { weight: 2.2 }), bar("tv-wood-edge", w + 14, 30, d + 6, 6, place(0, foot + 14, 0), { weight: 1.4 }), bar("tv-wood", w + 24, 22, d + 14, 8, place(0, foot + h - 4, 2), { weight: 1.6 }),
      grain("tv-wood-grain", w - 16, d - 20, 60, facing.top(0, foot + h + 7, 2), { seed: 41, thick: 2 }), ...[-1, 1].map((i) => grain("tv-wood-grain", h - 80, d - 60, 60, (i < 0 ? facing.left(-w / 2, mid, -8) : facing.right(w / 2, mid, -8)).multiply(place(0, 0, 0, 0, 0, 90)), { seed: 43 + i, thick: 2 })),
      // the front frame with its openings for the tube and the cloth
      cut("tv-wood", roundRect(w, h - 8, 16, 4), [circle(228, 60, 0, 620 - mid), roundRect(cw, ch, 14, 4).map(([x, y]): Point => [x, y + 220 - mid])], 62, place(0, mid, front - 62), { weight: 1.4 }),
      ...[-1, 1].map((i) => grain("tv-wood-grain", h - 60, 56, 22, place(i * 290, mid, front + 0.1, 0, 0, 90), { seed: 47 + i, thick: 1.8 })),
      // the round tube: a dished mask, its gilt ring, the picture and the glass before it
      hoop("tv-gilt", [[226, -4], [238, -4], [238, 5], [232, 9], [226, 6], [226, -4]], tube, { weight: 1.2 }, 72, 40), hoop("tv-mask", [[206, -22], [228, 0], [228, -2], [206, -24], [206, -22]], tube, { weight: 0.9 }, 72, 40), lit(412, 412, on(tube, 0, 0, -44), { kind: "panel", radius: 204, face: domed(412, 412, 26) }), glass(227, 13, on(tube, 0, 0, -4)),
      // the cloth over the speaker, woven, behind five upright slats
      sheet("tv-cloth", roundRect(cw, ch, 14, 4), on(cloth, 0, 0, -13), { weight: 0.6 }), solid("tv-cloth-thread", flat([...upTo(70).map((k) => new THREE.PlaneGeometry(1.4, ch - 6).translate(-cw / 2 + 8 + 7.02 * k, 0, 0)), ...upTo(33).map((k) => new THREE.PlaneGeometry(cw - 6, 1.1).translate(0, -ch / 2 + 6 + 7 * k, 0.2))]), on(cloth, 0, 0, -12.6), { only: "mesh" }),
      ...[-2, -1, 0, 1, 2].map((k) => chip("tv-wood", roundRect(15, ch + 4, 1, 1), 12, 3, on(cloth, k * 84, 0, -11), { weight: 0.9 })),
      // the strip of controls between them: two large knobs, two small ones, a gilt plate
      chip("tv-gilt", roundRect(420, 46, 22, 5), 3, 1, place(0, 356, front), { weight: 0.9 }), chip("tv-wood-edge", roundRect(408, 36, 17, 5), 1, 0.3, place(0, 356, front + 3), { weight: 0.6 }),
      ...knob("knob-volume", 25, 26, place(-150, 356, front + 4), "tv-knob", "tv-gilt", "dial-cream"), ...knob("knob-channel", 25, 26, place(150, 356, front + 4), "tv-knob", "tv-gilt", "dial-cream"), ...knob("knob-contrast", 13, 18, place(-46, 356, front + 4), "tv-knob", "tv-gilt", "dial-cream"), ...knob("knob-brightness", 13, 18, place(46, 356, front + 4), "tv-knob", "tv-gilt", "dial-cream"),
      ...([["VOLUME", -98], ["CHANNEL", 98], ["PICTURE", 0]] as const).flatMap(([word, x]) => printed("dial-cream", word, 5, place(x, 356, front + 4.1), { only: "mesh" })),
      // the aerial on its weighted foot
      ...((y: number) => [turned("tv-knob", [[60, 0], [62, 4], [54, 14], [30, 24], [18, 34], [0.1, 36]], place(0, y, -80), { weight: 1.1 }, 30, 20), ...[-1, 1].flatMap((i) => { const at = place(i * 9, y + 32, -80, 0, 0, i * -36); return [solid("tv-gilt", new THREE.SphereGeometry(9, 12, 8).toNonIndexed(), at, { weight: 0.6 }), ...[[3.4, 0, 150], [2.6, 150, 280], [1.8, 280, 400]].map(([r, from, to]) => rod("clock-chrome", r!, to! - from!, at.clone().multiply(place(0, (from! + to!) / 2, 0)), { weight: 0.7 }, 8)), solid("clock-chrome", new THREE.SphereGeometry(4, 8, 6).toNonIndexed(), at.clone().multiply(place(0, 402, 0)), { weight: 0.5 })]; }), wire("plastic-char", [[0, y + 6, -140], [0, y + 6, -200], [-30, y + 3, -238], [-34, y - 40, -246], [-34, y - 90, -243]], 2.4, { weight: 0.5 }, 24, 6)])(foot + h + 7),
      // the pressed back with its holes, the hump over the tube's neck and the cord
      chip("clock-walnut", roundRect(w - 60, h - 70, 10, 3), 6, 1, facing.back(0, mid, -front), { weight: 1 }), lying("clock-walnut", [[120, 0], [116, 18], [74, 46], [0.1, 46]], facing.back(0, 620, -front - 6), { weight: 1 }, 40, 24), dots("hole", 7, grid(15, 5, 32, 30), facing.back(0, 320, -front - 6.2), { seg: 6 }), wire("plastic-char", [[180, 150, -front - 5], [190, 120, -front - 26], [200, 40, -front - 30], [210, 5, -front - 34], [150, 5, -front - 46]], 4, { weight: 0.7 }, 16, 6),
    ], 1, 0.6),
  };
};

export const pocketTube: Making = () => {
  const [w, h, d] = [88, 198, 30];
  const front = place(0, h / 2, d / 2);
  const screen = on(front, 0, 44, 0);
  const scale = on(front, 0, -2, 0);
  const wheel = (name: string, y: number) => { const at = facing.right(w / 2 - 6, y, 2); return turning(name, at, [solid("plastic-black", new THREE.CylinderGeometry(9, 9, 5, 32).toNonIndexed(), at, { weight: 0.6 })]); };
  return {
    pieces: [
      // a flat metal case, its black face, the deep hood round the small tube
      pushed("pocket-silver", roundRect(w, h, 7, 5), d, 2.4, place(0, h / 2, -d / 2), { weight: 2 }, 3), chip("plastic-black", roundRect(w - 8, 96, 4, 4), 1.2, 0.4, on(front, 0, 44, 0), { weight: 0.8 }), cut("plastic-black", roundRect(72, 58, 5, 4), [roundRect(57, 43, 5, 4)], 5, on(screen, 0, 12, 1), { weight: 0.9 }), lit(58, 43.5, on(screen, 0, 12, 1.6), { kind: "panel", radius: 5, face: domed(58, 43.5, 2.2) }), sheet("clock-glass", roundRect(58, 44, 4, 4), on(screen, 0, 12, 5), { only: "mesh" }),
      // the scale of the stations with its red needle
      chip("dial-cream", roundRect(72, 15, 1.4, 2), 0.6, 0.2, on(screen, 0, -32, 1), { weight: 0.6 }), ...printed("dial-ink", "VHF  2   4   6   8   10   12", 2.6, on(screen, 0, -29, 1.7)), ...printed("dial-ink", "UHF  14   26   40   54   68", 2.6, on(screen, 0, -35.4, 1.7)), solid("dial-ink", flat(upTo(27).map((k) => new THREE.PlaneGeometry(0.3, k % 5 ? 1.4 : 2.4).translate(-32.5 + 2.5 * k, 0, 0))), on(screen, 0, -32.2, 1.75), { only: "mesh" }), sheet("dial-red", roundRect(0.7, 14, 0, 1), on(screen, 7, -32, 1.8), { weight: 0.4, tint: true, lift: 0.2 }),
      // the loudspeaker's holes, the switches, the names of things
      dots("hole", 1.3, grid(15, 11, 4.2, 4.2, { stagger: true, keep: (x, y) => Math.hypot(x, y) < 25 }), on(front, 0, -44, 0.1), { seg: 8 }), chip("plastic-black", roundRect(34, 7, 3, 3), 0.8, 0.3, on(scale, -18, -9, 0), { weight: 0.5 }), chip("pocket-silver", roundRect(10, 5.4, 1.4, 3), 2.6, 0.8, on(scale, -26, -9, 0.8), { weight: 0.6, press: { names: ["power"], travel: 1 } }), ...printed("dial-ink", "OFF   UHF   VHF", 2.2, on(scale, -18, -15.4, 0.1)), ...printed("dial-ink", "FLAT TELEVISION", 2.6, on(scale, 18, -9, 0.1)), sheet("led-red", circle(1.3, 12), on(scale, 36, -9, 0.1), { weight: 0.3, tint: true }),
      ...wheel("dial-volume", 74), ...wheel("dial-tuning", 122), ...printed("dial-ink", "VOL", 2.2, facing.right(w / 2 + 0.1, 60, 2)), ...printed("dial-ink", "TUNE", 2.2, facing.right(w / 2 + 0.1, 108, 2)),
      // the aerial pulled out at the back, the sockets and the wrist strap
      ...((at: Frame) => [solid("clock-chrome", new THREE.SphereGeometry(4, 16, 10).toNonIndexed(), at, { weight: 0.5 }), ...[[1.9, 0, 46], [1.5, 46, 88], [1.1, 88, 128]].map(([r, from, to]) => rod("clock-chrome", r!, to! - from!, at.clone().multiply(place(0, (from! + to!) / 2, 0)), { weight: 0.7 }, 12)), stud("clock-chrome", 2.2, 3, 0.6, at.clone().multiply(place(0, 131, 0, 90, 0, 0)), { weight: 0.5 }, 14)])(place(-34, h + 1, -8, 0, 0, 24)), ...port("audio", facing.left(-w / 2 - 0.1, 150, 0)), ...port("barrel", facing.left(-w / 2 - 0.1, 132, 0)), ...louvres("pocket-silver", 50, 24, 5, facing.back(0, 60, -d / 2), { out: 1 }),
    ],
  };
};

export const drawingToy: Making = () => {
  const [w, h, d] = [240, 200, 28];
  const face = place(0, h / 2, d / 2 - 2);
  // it stands up, its picture over the two knobs; a line is begun on the powder
  const screen = on(face, 0, 14, 0);
  const steps: Point[] = [[-70, -34], [-70, -10], [-52, -10], [-52, 8], [-34, 8], [-34, 26], [-16, 26], [-16, 8], [2, 8], [2, -10], [20, -10], [20, 30], [44, 30], [44, -22], [64, -22]];
  const line = steps.slice(1).map(([x, y], i) => { const [a, b] = steps[i]!; return new THREE.PlaneGeometry(Math.abs(x - a) + 0.9, Math.abs(y - b) + 0.9).translate((x + a) / 2, (y + b) / 2, 0); });
  return {
    pieces: [
      pushed("toy-blue", roundRect(w, h, 16, 6), d - 6, 5, place(0, h / 2, -d / 2), { weight: 2 }, 4), cut("toy-blue", roundRect(w - 10, h - 10, 13, 6), [roundRect(176, 126, 9, 5).map(([x, y]): Point => [x, y + 14])], 6, on(face, 0, 0, -4), { weight: 1.3 }), cut("toy-blue-dark", roundRect(184, 134, 12, 5), [roundRect(172, 122, 8, 5)], 1.4, on(screen, 0, 0, 2), { weight: 0.8 }),
      lit(176, 126, on(screen, 0, 0, -3.6), { kind: "panel", radius: 8 }), sheet("toy-powder", roundRect(176, 126, 9, 5), on(screen, 0, 0, -3), { only: "mesh" }), solid("toy-line", flat(line), on(screen, 0, 0, -2.6), { only: "mesh" }), sheet("clock-glass", roundRect(176, 126, 9, 5), on(screen, 0, 0, 1), { only: "mesh" }),
      ...knob("knob-left", 17, 15, on(face, -92, -76, 2), "toy-yellow", "toy-yellow", "toy-blue-dark"), ...knob("knob-right", 17, 15, on(face, 92, -76, 2), "toy-yellow", "toy-yellow", "toy-blue-dark"),
      ...printed("toy-yellow", "TURN AND DRAW", 9, on(face, 0, -72, 2.1), { weight: 0.18 }), ...printed("toy-yellow", "SHAKE TO CLEAR", 4, on(face, 0, -84, 2.1), { only: "mesh" }), 
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stood("rubber", circle(7, 16), 3, 0.8, facing.back(i * 96, h / 2 + k * 80, -d / 2).multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0.5 }))),
    ],
  };
};

export const RETRO_HOME: Readonly<Record<string, Making>> = { "round-tube-television": roundTube, "pocket-tube-television": pocketTube, "two-knob-drawing-toy": drawingToy };
