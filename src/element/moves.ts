// What a device's moving parts tell the page, and how the element's `open` attribute is written. Nothing here needs three.js: the element reads it before any 3D view is made.
import { type DeviceState, openingsOf, openOf, placesOf, pressingOf, type SoundKind } from "../moving.ts";

/** What `hako-move` says: a part of the device has started to move. */
export interface MoveDetail {
  kind: "press" | "release" | "open" | "shut" | "in" | "out" | "turn";
  /** The part's name: a lid, a key, a place. For a step round a wheel, the way: `clockwise` or `counter-clockwise`. */
  name: string;
  /** The kind of sound it makes, for a page that plays one. */
  sound: SoundKind | null;
}

/** What has changed between two states of a device, as the moves a page hears about: lids first, then what went in or out of its places, then keys. */
export function movesBetween(key: string, before: DeviceState | undefined, after: DeviceState | undefined): MoveDetail[] {
  const moves: MoveDetail[] = [];
  const places = placesOf(key);
  for (const [name, opening] of Object.entries(openingsOf(key))) {
    if (places[name]?.own && (before?.with?.[name] === "none" || after?.with?.[name] === "none")) continue;
    const [was, is] = [openOf(before, name), openOf(after, name)];
    if (was !== is) moves.push({ kind: is > was ? "open" : "shut", name, sound: opening.sound ?? null });
  }
  for (const [name, place] of Object.entries(places)) {
    const [was, is] = [before?.with?.[name], after?.with?.[name]];
    const [had, has] = [was, is].map((what) => (what === undefined ? place.own === true : what !== "none"));
    if (was !== is && (had || has)) moves.push({ kind: has ? "in" : "out", name, sound: place.sound ?? null });
  }
  const [was, is] = [before?.pressed ?? [], after?.pressed ?? []];
  const pressing = pressingOf(key);
  const sound = (name: string) => pressing?.own?.[name] ?? pressing?.sound ?? null;
  for (const name of is) if (!was.includes(name)) moves.push({ kind: "press", name, sound: sound(name) });
  for (const name of was) if (!is.includes(name)) moves.push({ kind: "release", name, sound: sound(name) });
  return moves;
}

/** The `pressed` attribute with one more key down, or one come up. */
export const pressedWords = (state: DeviceState | undefined, name: string, down: boolean): string => [...(state?.pressed ?? []).filter((each) => each !== name), ...(down ? [name] : [])].join(", ");

/** The `open` attribute for a device with one part that opens, or with several by name. */
export function openWords(key: string, state: DeviceState | undefined, name: string, value: number): string {
  const openings = openingsOf(key);
  const names = Object.keys(openings);
  const shut = new Set([name]);
  if (value < 1) {
    for (const cover of shut) {
      for (const each of names) if (openings[each].after === cover) shut.add(each);
    }
  }
  return names.length < 2 ? String(value) : names.map((each) => {
    const amount = each === name ? value : shut.has(each) ? 0 : openOf(state, each);
    return `${each}: ${amount}`;
  }).join(", ");
}
