// The moving parts of a clock in its mesh: each hand, digit and pendulum is a node of its own about the point it turns on, with what it shows written beside it (src/clock.ts, `setClock`).
import * as THREE from "three";
import type { ClockPart } from "../clock.ts";
import type { Box, Vec3 } from "./kit.ts";
import type { Solid } from "./solid.ts";

/** The moving part a solid belongs to: solids of one name are one node, about the origin of `frame`, whose +Z is the axis a hand turns round. */
export interface ClockMove {
  name: string;
  frame: THREE.Matrix4;
  part: (axis: Vec3) => ClockPart;
}

/** Puts a solid into its moving part's node, made the first time it is named. */
export function clockSolid(m: Box, { mat, mesh, at }: Solid, { name, frame, part }: ClockMove): void {
  const pivot = new THREE.Vector3().setFromMatrixPosition(frame).toArray() as Vec3;
  if (!m.nodes.has(name)) {
    const axis = m.turned(new THREE.Vector3(0, 0, 1).transformDirection(frame).toArray() as Vec3).map((each) => Math.round(each * 1e6) / 1e6) as unknown as Vec3;
    m.node(name, pivot, { extras: { clock: part(axis) } });
  }
  m.add(mat, mesh, [0, 0, 0], [0, 0, 0], { node: name, frame: new THREE.Matrix4().makeTranslation(-pivot[0], -pivot[1], -pivot[2]).multiply(at) });
}
