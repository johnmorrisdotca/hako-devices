import { Vector3 } from "three";
import { EARPHONE_WIRES, SLEEVE_LENGTH } from "../../socket-places.ts";
import { lathe } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, type Gadget, type Piece, place, solid, turned, wire } from "../solid.ts";
import { layWire } from "../wire.ts";

// Apart from the plug's diameter and reach, the dimensions are estimates.
const fine = { plain: true, weight: 0.5 };
const trailing = { ...fine, trails: true };

function bud(x: number): Piece[] {
  const pieces: Piece[] = [
    turned("plastic-black", [
      [3.4, 0], [5.1, 0.5], [6.6, 1.8], [7.5, 3.7], [7.8, 6], [7.5, 8.1],
      [6.4, 10], [4.7, 11.3], [3.4, 11.7], [3.1, 12], [3.1, 15.6], [2.9, 15.8],
    ], place(x), fine, 20, 12),
    turned("case-black", [
      [2.3, 0], [2.5, 0.3], [2.5, 4.2], [2.1, 6.7], [1.5, 9.5], [1.2, 10],
    ], place(x, 5, -5, -90), fine, 12, 8),
    solid("rubber", lathe([
      [3.1, 12], [4.5, 12.1], [5.7, 13], [6.2, 14.5], [6, 16], [5.3, 17.2],
      [4.2, 17.9], [3.2, 18], [2.8, 17.8], [2.6, 17.4], [2.6, 15.8], [3.1, 15.6], [3.1, 12],
    ], 20), place(x), fine),
    wire("wire-black", [
      [x, 5, -14.8], [x, 3.5, -19], [x * 0.8, 0.8, -25], [x * 0.23, 1.2, -33], [x * 0.08, 2, -38],
    ], 0.7, { trails: true }, 14, 6),
  ];
  // The two layers of the grille sit just above the dark floor of the sound tube.
  for (let i = -4; i <= 4; i++) {
    const offset = i * 0.55;
    const half = Math.sqrt(2.6 ** 2 - offset ** 2);
    pieces.push(
      wire("steel", [[x - half, 15.88, offset], [x + half, 15.88, offset]], 0.08, { only: "mesh" }, 1, 5),
      wire("steel", [[x + offset, 16, -half], [x + offset, 16, half]], 0.08, { only: "mesh" }, 1, 5),
    );
  }
  return pieces;
}

export function wiredEarphones(lay?: Lay): Gadget {
  const { length, thick } = EARPHONE_WIRES["wired-earphones"];
  const plug = lay?.plug ?? place(59, 3.2, -18);
  const point = (z: number) => new Vector3(0, 0, z).applyMatrix4(plug).toArray();
  const to = point(-SLEEVE_LENGTH);
  const at = point(0);
  const dx = at[0] - to[0];
  const dz = at[2] - to[2];
  const lead = layWire({
    from: [0, 2, -49], out: [0, -1], to, into: dx || dz ? [dx, dz] : [0, -1],
    coil: lay?.coil ?? [0, -107], length, thick,
  });
  const axis = plug.clone().multiply(place(0, 0, 0, 90));
  return { frameWire: !lay, pieces: [
    ...bud(-18), ...bud(18),
    bar("rubber", 6, 4, 12, 1.5, place(0, 2, -43), trailing, 1),
    cable("wire-black", lead, thick),
    turned("rubber", [
      [1.25, -SLEEVE_LENGTH], [1.5, -20.7], [2, -15], [2.8, -14.5], [3.2, -14], [3.2, -1.2], [2.9, -0.9],
    ], axis, trailing, 14, 8),
    turned("steel", [[2.8, -0.9], [3, -0.7], [3, -0.2], [2.8, 0]], axis, trailing, 14, 8),
    turned("gold", [[1.75, 0], [1.75, 5.9], [1.65, 6]], axis, trailing, 16, 8),
    turned("plastic-black", [[1.65, 6], [1.68, 6.65]], axis, trailing, 16, 8),
    turned("gold", [[1.65, 6.65], [1.75, 6.75], [1.75, 9.55], [1.65, 9.65]], axis, trailing, 16, 8),
    turned("plastic-black", [[1.68, 9.65], [1.65, 10.3]], axis, trailing, 16, 8),
    turned("gold", [
      [1.65, 10.3], [1.75, 10.4], [1.75, 11.5], [1.35, 12], [1.35, 12.3],
      [1.73, 12.8], [1.7, 13.3], [1.2, 14.2], [0.65, 14.5],
    ], axis, trailing, 16, 8),
  ] };
}
