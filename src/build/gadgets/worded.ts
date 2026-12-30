// Words placed by their spot on a face, as read off a photograph: the device's own surface is found under each point of a word, and a word on a part that opens moves with it.
import * as THREE from "three";
import type { Door, Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import { facing, type Solid } from "../solid.ts";
import { written } from "./calculator-letters.ts";
import { apart, lettered } from "./ink.ts";
import { DEVICE_WORDS, type Ink, type Spot } from "./device-words.ts";
import { printed } from "./printed.ts";

const INKS: Readonly<Record<Ink, Material>> = {
  white: "console-white", silver: "console-silver", lightgrey: "pad-ash", grey: "plastic-grey", dark: "plastic-char",
  red: "print-red", orange: "console-orange", yellow: "console-yellow", green: "console-green", blue: "console-blue", gold: "console-gold",
};

const solidsOf = (pieces: Doored["pieces"]) => pieces.filter((piece): piece is Solid => piece.is === "solid" && !piece.trails && piece.only !== "drawing");

export function worded(made: Doored, spots: readonly Spot[]): Doored {
  const skin = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const meshes = [made.pieces, ...(made.doors ?? []).map((door) => door.pieces)].flatMap((pieces, part) =>
    solidsOf(pieces).map((piece) => {
      const mesh = new THREE.Mesh(piece.mesh.clone().applyMatrix4(piece.at), skin);
      mesh.userData.part = part;
      return mesh;
    }));
  const box = meshes.reduce((all, mesh) => all.expandByObject(mesh), new THREE.Box3());
  const size = box.getSize(new THREE.Vector3());
  const ray = new THREE.Raycaster();
  const added = new Map<number, Solid[]>();
  const set = spots.map(([seen, word, u, v, wide, high, ink, turn = 0, fine]) => {
    const face = seen !== "screen" ? seen : size.x * size.y > size.x * size.z ? "front" : "top";
    const across = face === "left" || face === "right" ? size.z : size.x;
    const down = face === "top" || face === "bottom" ? size.z : size.y;
    // upright lettering runs down the face, so its two sizes are measured the other way
    const [along, tall] = turn % 180 ? [down, across] : [across, down];
    // no height: the letters are as high as the word's width makes them
    const xs = written(word, 1).flat().map(([px]) => px);
    const cap = high ? high * tall : (wide * along) / Math.max(0.6, Math.max(...xs) - Math.min(...xs));
    return { seen, word, u, v, ink, turn, fine, face, across, x: u * across, y: v * down, long: wide * along, high: cap, down: turn % 180 !== 0 };
  });
  apart(set);
  for (const { word, ink, turn, fine, face, across, x: a, y: b, high: cap, long } of set) {
    const down = face === "top" || face === "bottom" ? size.z : size.y;
    const [u, v] = [a / across, b / down];
    const x = face === "back" ? box.max.x - u * across : face === "left" ? box.min.x : face === "right" ? box.max.x : box.min.x + u * across;
    const y = face === "top" ? box.max.y : face === "bottom" ? box.min.y : box.max.y - v * down;
    const z = face === "front" ? box.max.z : face === "back" ? box.min.z
      : face === "right" ? box.max.z - u * across : face === "left" ? box.min.z + u * across : face === "top" ? box.min.z + v * down : box.max.z - v * down;
    const flat = facing[face](x, y, z).multiply(new THREE.Matrix4().makeRotationZ(THREE.MathUtils.degToRad(turn)));
    const out = new THREE.Vector3(0, 0, 1).transformDirection(flat);
    // how far the surface lies under the face's plane, at a point of the word's own frame
    const under = (px: number, py: number) => {
      ray.set(new THREE.Vector3(px, py, 0).applyMatrix4(flat).addScaledVector(out, 1), out.clone().negate());
      return ray.intersectObjects(meshes, false)[0];
    };
    const middle = under(0, 0);
    if (!middle) continue;
    const depth = 1 - middle.distance;
    const solids = printed(INKS[ink], word, cap, flat.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, depth + Math.min(0.12, cap * 0.03))), {
      wide: word.length > 1 ? long : undefined,
      weight: 0.15,
      only: fine ? "mesh" : undefined,
      on: (px, py) => {
        const hit = under(px, py);
        const step = hit ? 1 - hit.distance - depth : 0;
        return Math.abs(step) > cap ? 0 : step;
      },
    });
    const part = middle.object.userData.part as number;
    added.set(part, [...(added.get(part) ?? []), ...solids]);
  }
  return {
    ...made,
    pieces: [...made.pieces, ...(added.get(0) ?? [])],
    doors: made.doors?.map((door, i): Door => ({ ...door, pieces: [...door.pieces, ...(added.get(i + 1) ?? [])] })),
  };
}

/** A builder whose device also carries the words read for it. */
export function withWords<T extends (...args: never[]) => Doored>(key: string, make: T): T {
  const spots = DEVICE_WORDS[key];
  return ((...args: Parameters<T>) => lettered(key, () => (spots ? worded(make(...args), spots) : make(...args)))) as T;
}
