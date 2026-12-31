// Parts that move by themselves: a clock's hand or digit, a reel, a drum. Each is a node of its own about the point it turns on, with what it does written beside it as `extras`: `clock` for `setClock`
// (src/clock.ts) and `turn` for `turnPart` (src/turning.ts).
import * as THREE from "three";
import type { Box, Vec3 } from "./kit.ts";
import type { Solid } from "./solid.ts";

/** The moving part a solid belongs to: solids of one name are one node, about the origin of `frame`, whose +Z is the axis it turns round. */
export interface MovingNode {
  name: string;
  frame: THREE.Matrix4;
  extras: (axis: Vec3) => Readonly<Record<string, unknown>>;
}

/** Puts a solid into its moving part's node, made the first time it is named. */
export function movingSolid(m: Box, { mat, mesh, at }: Solid, { name, frame, extras }: MovingNode): void {
  const pivot = new THREE.Vector3().setFromMatrixPosition(frame).toArray() as Vec3;
  if (!m.nodes.has(name)) {
    const axis = m.turned(new THREE.Vector3(0, 0, 1).transformDirection(frame).toArray() as Vec3).map((each) => Math.round(each * 1e6) / 1e6) as unknown as Vec3;
    m.node(name, pivot, { extras: extras(axis) });
  }
  m.add(mat, mesh, [0, 0, 0], [0, 0, 0], { node: name, frame: new THREE.Matrix4().makeTranslation(-pivot[0], -pivot[1], -pivot[2]).multiply(at) });
}

/** Solids that turn as one about the origin of `frame`, round its +Z: a wheel, a reel, a drum. */
export const turning = (name: string, frame: THREE.Matrix4, pieces: readonly Solid[]): Solid[] => {
  const node: MovingNode = { name, frame, extras: (axis) => ({ turn: { name, axis } }) };
  return pieces.map((piece) => ({ ...piece, node }));
};
