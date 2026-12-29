// Putting an object into a place of a device: the frame that carries the object's own millimetres to the device's, from the point where the two meet. An object on a wire stays outside
// on the table, its plug goes in, and it is told where its plug has gone so that its wire can run there.
import * as THREE from "three";
import { type DeviceState, type Join, openOf, type Place, placesOf, plugOf, pressingOf, stateOf } from "../moving.ts";
import { SOCKET_PLACES, socketPlaces, type SocketRow } from "../socket-places.ts";
import { bored } from "./bore.ts";
import { type Box, moved, turnY } from "./kit.ts";

export function socketRows(model: Box): SocketRow[] {
  const rows: SocketRow[] = [];
  for (const node of model.nodes.values()) {
    // The parts already carry the node's rotation. Only its origin is separate.
    bored(node.parts, ({ kind, at, into, up }) => {
      const row = [kind, at.x + node.at[0], at.y + node.at[1], at.z + node.at[2], into.x, into.y, into.z] as const;
      rows.push(up ? [...row, up.x, up.y, up.z] : row);
    });
  }
  return rows;
}

/** How an object is laid when it is not alone: where its plug is and where its wire coils, in the object's own millimetres, or how much of it is inside the device it stands in. */
export interface Lay {
  plug?: THREE.Matrix4;
  coil?: readonly [number, number];
  sunk?: number;
  /** Entirely inside a closed drive. */
  enclosed?: boolean;
  /** Drawn without its label. */
  bare?: boolean;
}

/** The frame of a meeting point: its way in along +z, its way up along +y. */
export function joinFrame(join: Join): THREE.Matrix4 {
  const [into, up] = [new THREE.Vector3(...join.into), new THREE.Vector3(...join.up)];
  return new THREE.Matrix4().makeBasis(up.clone().cross(into), up, into).setPosition(...join.at);
}

/** Where an object goes when its point lies on a place: the frame from the object's millimetres to the device's. */
export const seated = (place: Join, plug: Join): THREE.Matrix4 => joinFrame(place).multiply(joinFrame(plug).invert());

export interface Guest {
  place: string;
  key: string;
  /** From the object's millimetres to the device's. */
  frame: THREE.Matrix4;
  lay: Lay;
  /** In a place under a part of the device that opens; and out of sight, because that part is shut. */
  under: boolean;
  covered: boolean;
  /** Seen through the window of that part. */
  window: boolean;
  /** On the device's back, which the drawing does not see. */
  behind: boolean;
  /** Its cord runs under or behind the device. */
  tucked: boolean;
}

/** A controller in its own rail or an active extension socket answers to presses on the host. */
export function stateForGuest(slot: Place, key: string, state: DeviceState | undefined): DeviceState | undefined {
  const controls = (slot.own || slot.controls) && pressingOf(key);
  return stateOf({
    // A fitted flash drive exposes its plug. The cap still belongs to the loose drive.
    ...(key === "usb-flash-drive" ? { with: { cap: "none" } } : {}),
    wire: state?.wire,
    cells: state?.cells,
    sticker: state?.sticker,
    stickerColour: state?.stickerColour,
    ...(controls ? { pressed: state?.pressed, live: state?.live } : {}),
  });
}

/** The objects in a device's places, each with its frame. "none" leaves a place empty, also of what the device has there from the start. Throws when a place or an object is not known, or when the object does not fit the place. */
export function guestsOf(host: string, state: DeviceState | undefined, model?: Box): Guest[] {
  const places = { ...placesOf(host) };
  const slab = model?.slabFacts;
  if (model && slab && !slab.stand && Object.keys(state?.with ?? {}).some((name) => SOCKET_PLACES.has(name))) {
    // A slab lying flat has its sockets on different sides of the table.
    Object.assign(places, socketPlaces(host, [slab.w, slab.h, slab.t], socketRows(model)));
  }
  return Object.entries(state?.with ?? {}).flatMap(([name, key]): Guest[] => {
    const place = Object.hasOwn(places, name) ? places[name] : undefined;
    if (!place) throw new Error(`"${host}" has no place "${name}"${Object.keys(places).length ? `: it has ${Object.keys(places).join(", ")}` : ""}.`);
    if (key === "none") return [];
    const plug = plugOf(key);
    if (!plug || !place.takes.includes(key)) throw new Error(`"${key}" does not go into the place "${name}" of "${host}": it takes ${place.takes.join(", ")}.`);
    if (place.carried) return [];
    const covered = !!place.enclosed || (place.under !== undefined && !place.window && openOf(state, place.under) <= 0);
    if (!plug.wired || !place.rest) return [{ place: name, key, frame: seated(place, plug), lay: { sunk: place.depth, ...(place.enclosed ? { enclosed: true } : {}), ...(place.bare ? { bare: true } : {}) }, under: place.under !== undefined, covered, window: place.window === true, behind: place.behind === true, tucked: false }];
    const frame = moved(place.rest.at[0], 0, place.rest.at[1]).multiply(turnY(place.rest.turn));
    const back = frame.clone().invert();
    const coil = new THREE.Vector3(place.rest.coil[0], 0, place.rest.coil[1]).applyMatrix4(back);
    return [{ place: name, key, frame, lay: { plug: back.clone().multiply(seated(place, plug)), coil: [coil.x, coil.z] }, under: place.under !== undefined, covered, window: place.window === true, behind: place.behind === true, tucked: place.tucked === true }];
  });
}
