// The doors of the machines described as solids (build/solid.ts): each a part of its own that turns about its hinge, with the hinge written into the file beside it so that a view can move it.
import * as THREE from "three";
import { gadgetDrawing } from "../draw/solid.ts";
import type { Drawing } from "../draw/drawing.ts";
import { coverTravel, type DeviceState, type Opening, openingsOf, openingTravel, openOf } from "../moving.ts";
import { hiddenBy, shapesOf } from "../draw/hidden.ts";
import { COVER } from "./desk.ts";
import { Box } from "./kit.ts";
import type { Lay } from "./placing.ts";
import { type Gadget, gadgetMesh, moveAll, moving } from "./solid.ts";
import { type DoorInstance, placeInstances } from "./door-instances.ts";

/** What of a machine turns with one of its doors: its pieces and its places for print as they stand while it is shut. */
export interface Door extends Gadget {
  /** Named copies of a local shape, carried by this panel. */
  instances?: readonly DoorInstance[];
  name: string;
  opening: Opening;
  /** A part carried by another moving part, such as a crank on a sliding shaft. */
  on?: Door;
  /** The hinge is fixed to the carrier and follows its built pose. */
  hingeOnCarrier?: boolean;
  /** Keys built to move with the panel, in its current position. */
  pressed?: readonly string[];
  /** A rear cover seen behind the machine from the drawing's camera. */
  behind?: boolean;
  /** Side clearance in the picture for a long cover that swings below the device. */
  margin?: number;
  /** How far it is open, from 0 to 1. */
  open: number;
}

/** What makes a machine: told how it is laid when it is in a place of another, and what it is doing. */
export type Making = (lay?: Lay, state?: DeviceState) => Doored;

/** A machine with the doors it has when it is built to open. */
export interface Doored extends Gadget {
  doors?: readonly Door[];
}

/** Whether a machine is asked for with its door as a part of its own. */
export const opens = (state: DeviceState | undefined, name: string): boolean => state?.live === true || openOf(state, name) > 0;

/** One of a machine's doors, open as far as the state says. */
export const doorOf = (key: string, name: string, state: DeviceState | undefined, made: Gadget): Door => ({ ...made, name, opening: openingsOf(key)[name], open: openOf(state, name) });

/** The turn about a hinge, or the way along a rail, that carries a shut part to where it is when it is `open` as far as this. */
export function turnedOpen({ hinge, angle, slide, lift, release }: Opening, open: number): THREE.Matrix4 {
  if (slide && lift) {
    const travel = coverTravel(open);
    const offset = new THREE.Vector3(...slide).multiplyScalar(travel.slide).addScaledVector(new THREE.Vector3(...lift), travel.lift);
    return new THREE.Matrix4().makeTranslation(...offset.toArray());
  }
  const [turn, travel] = openingTravel(open, !!slide && angle !== 0, release);
  const motion = new THREE.Matrix4();
  if (slide) motion.makeTranslation(slide[0] * travel, slide[1] * travel, slide[2] * travel);
  if (!angle) return motion;
  const [x, y, z] = hinge.at;
  return motion
    .multiply(new THREE.Matrix4().makeTranslation(x, y, z))
    .multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(...hinge.axis), (turn * angle * Math.PI) / 180))
    .multiply(new THREE.Matrix4().makeTranslation(-x, -y, -z));
}

function position(door: Door, end?: number): THREE.Matrix4 {
  const move = turnedOpen(door.opening, end ?? door.open);
  return door.on ? position(door.on, end).multiply(move) : move;
}

function panel(door: Door): Gadget {
  const pieces = moveAll(position(door), door.pieces);
  const { release } = door.opening;
  if (release && coverTravel(door.open).release > 0) return moving({ pieces }, [...(door.pressed ?? []), release]);
  return door.pressed ? moving({ pieces }, door.pressed) : { pieces };
}

export function doorMesh(m: Box, doors: readonly Door[]): void {
  for (const door of doors) {
    const { opening, open } = door;
    const at = new THREE.Vector3(...opening.hinge.at);
    const axis = new THREE.Vector3(...opening.hinge.axis);
    // A second turn under the same name shares the first turn's axis.
    if (door.on && (door.hingeOnCarrier || door.on.name === door.name)) {
      const carrier = position(door.on);
      at.applyMatrix4(carrier);
      if (door.hingeOnCarrier) axis.transformDirection(carrier);
    }
    const on = door.on ? { on: `open-${door.on.name}` } : {};
    const motion = {
      name: door.name, axis: axis.toArray(), angle: opening.angle,
      ...(opening.slide ? { slide: m.turned([...opening.slide]) } : {}),
      at: open, sound: opening.sound ?? null,
      ...(opening.lift ? { lift: m.turned([...opening.lift]) } : {}),
      ...(opening.release ? { release: opening.release } : {}),
      ...(opening.after ? { after: opening.after } : {}),
    };
    const node = m.node(`open-${door.name}`, at.toArray(), { extras: { ...on, open: motion } });
    if (door.instances) placeInstances(m, node, door.instances, position(door), position(door, 1), door.pressed);
    const own = gadgetMesh(new Box("door"), panel(door));
    const parts = [...(own.nodes.get("body")?.parts ?? [])];
    for (const [mat, shapes] of parts) for (const shape of shapes) m.add(mat, shape, [-at.x, -at.y, -at.z], [0, 0, 0], { node });
    // A label carried by the panel keeps its inks and its own node.
    const sticker = own.nodes.get("sticker");
    if (sticker) {
      const label = m.node("sticker", [0, 0, 0], { extras: { on: node } });
      for (const [mat, colour] of own.tints) m.tints.set(mat, colour);
      for (const [mat, shapes] of sticker.parts) for (const shape of shapes) m.add(mat, shape, undefined, undefined, { node: label });
      parts.push(...sticker.parts);
    }
    // A lit screen on the panel keeps its own node, which the viewer paints, and goes with the panel.
    for (const [name, lit] of own.nodes) {
      if (!name.startsWith("screen-")) continue;
      const screen = m.node(name, lit.at, { uv: true, extras: { on: node } });
      for (const [mat, shapes] of lit.parts) for (const shape of shapes) m.add(mat, shape, undefined, undefined, { node: screen });
      parts.push(...lit.parts);
    }
    const keys = own.nodes.get("press");
    if (keys) {
      const buttons = m.node("press", [0, 0, 0], { extras: { ...keys.extras, on: node } });
      for (const [mat, shapes] of keys.parts) for (const shape of shapes) m.add(mat, shape, undefined, undefined, { node: buttons });
      parts.push(...keys.parts);
    }
    // a cell in or on the panel is carried by it
    for (const cell of own.held) m.hold(cell.key, cell.under, cell.at, cell.room, node);
    const carried = own.held.map(({ at, room }) => room.clone().applyMatrix4(at));
    const back = position(door).invert();
    m.roams([...parts.flatMap(([, shapes]) => shapes), ...carried], back, position(door, 1).multiply(back));
    if (door.margin) m.swung.open.expandByVector(new THREE.Vector3(door.margin, 0, 0));
    // the caller's words lie on the door and turn with it
    for (const print of door.prints ?? []) m.printFace(print.id, print.at, print.turn, print.w, print.h, position(door), { on: node });
  }
}

/** The doors are painted over the rest, and over what lies under them, but for what of them the machine hides. */
export function doorDrawing(d: Drawing, m: Box, doors: readonly Door[]): void {
  if (!doors.length) return;
  for (const door of doors) {
    if (door.behind) d.over(-COVER, () => void gadgetDrawing(d, panel(door)));
  }
  const front = doors.filter(door => !door.behind);
  if (!front.length) return;
  const own = new Set([...m.nodes].filter(([name, node]) => name.startsWith("open-") || node.extras?.on).flatMap(([, node]) => [...node.parts.values()].flat()));
  const [mine, rest] = [true, false].map((is) => shapesOf(m).filter(({ shape }) => own.has(shape) === is));
  d.over(COVER, () => d.without(hiddenBy(d, mine, rest), () => void gadgetDrawing(d, { pieces: front.flatMap((door) => panel(door).pieces) })));
}
