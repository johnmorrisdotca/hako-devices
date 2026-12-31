// Clocks that tell a time: where the hands stand and which digits show. A clock's .glb has a node for each hand and each digit, with what it shows written beside it (`extras.clock`), so any page
// with the file in a three.js scene can set it. No three.js here: a model is any tree of objects with a turn and a place.

/** A time of day. `seconds` may have a fraction. */
export interface ClockTime {
  hours: number;
  minutes: number;
  seconds: number;
}

/** What a clock shows when nobody says: the hands stand clear of each other. */
export const SHOWN_TIME: ClockTime = { hours: 10, minutes: 9, seconds: 36 };

/** Reads "9:05", "21:05" or "21:05:30", or a date in the reader's own time zone. Null for anything else. */
export function clockTime(when: Date | string | null | undefined): ClockTime | null {
  if (when instanceof Date) return Number.isNaN(when.getTime()) ? null : { hours: when.getHours(), minutes: when.getMinutes(), seconds: when.getSeconds() + when.getMilliseconds() / 1000 };
  const read = typeof when === "string" ? /^([01]?\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(when.trim()) : null;
  return read && { hours: Number(read[1]), minutes: Number(read[2]), seconds: Number(read[3] ?? 0) };
}

type Triple = readonly [number, number, number];

const twelve = (hours: number) => ((hours + 11) % 12) + 1;
/** The word clock says "to" the next hour after half past. */
const nearest = ({ hours, minutes }: ClockTime) => twelve(hours + (minutes >= 35 ? 1 : 0));

/** What a digit, a card or a word can follow. */
const READ = {
  /** The hour from 1 to 12, whole and digit by digit; a leading 0 is a blank, -1. */
  hour: ({ hours }: ClockTime) => twelve(hours),
  "hour-tens": ({ hours }: ClockTime) => (twelve(hours) >= 10 ? 1 : -1),
  "hour-ones": ({ hours }: ClockTime) => twelve(hours) % 10,
  /** The hour from 0 to 23. */
  "day-hour": ({ hours }: ClockTime) => hours,
  "day-hour-tens": ({ hours }: ClockTime) => Math.floor(hours / 10),
  "day-hour-ones": ({ hours }: ClockTime) => hours % 10,
  minute: ({ minutes }: ClockTime) => minutes,
  "minute-tens": ({ minutes }: ClockTime) => Math.floor(minutes / 10),
  "minute-ones": ({ minutes }: ClockTime) => minutes % 10,
  "second-tens": ({ seconds }: ClockTime) => Math.floor(seconds / 10),
  "second-ones": ({ seconds }: ClockTime) => Math.floor(seconds) % 10,
  /** 0 before noon and 1 after it. */
  half: ({ hours }: ClockTime) => (hours < 12 ? 0 : 1),
  /** The five minutes a clock of words has reached, 0 to 11, and the hour it names. */
  fives: ({ minutes }: ClockTime) => Math.floor(minutes / 5),
  "near-hour": nearest,
} as const satisfies Record<string, (time: ClockTime) => number>;
export type ClockUnit = keyof typeof READ;

/** Turns of a hand from twelve o'clock, in radians. */
const TURNS = {
  hour: ({ hours, minutes, seconds }: ClockTime) => ((hours % 12) + minutes / 60 + seconds / 3600) / 12,
  minute: ({ minutes, seconds }: ClockTime) => (minutes + seconds / 60) / 60,
  second: ({ seconds }: ClockTime) => Math.floor(seconds) / 60,
  /** A second hand that never stops at a second. */
  sweep: ({ seconds }: ClockTime) => seconds / 60,
} as const satisfies Record<string, (time: ClockTime) => number>;
export type ClockHand = keyof typeof TURNS;

/** What the file says of one moving part of a clock. */
export type ClockPart =
  /** A hand: the axis it turns round, towards the reader, and how far it has turned from twelve in the file. */
  | { hand: ClockHand; axis: Triple; built: number }
  /** A pendulum: how far it swings to each side, in radians, and the seconds of a swing there and back. */
  | { swing: number; period: number; axis: Triple }
  /** A digit, a card or a word, for the values it shows on; `away` is where it hides from where it shows, in metres, and `shown` whether it is there now. */
  | { unit: ClockUnit; is: readonly number[]; away: Triple; shown: boolean };

/** How far a hand has turned from twelve, clockwise, in radians. */
export const handTurn = (hand: ClockHand, time: ClockTime): number => TURNS[hand](time) * 2 * Math.PI;
/** Whether a digit shows at a time. */
export const digitShows = (unit: ClockUnit, is: readonly number[], time: ClockTime): boolean => is.includes(READ[unit](time));

/** What `setClock` needs of a model: a three.js Object3D has it all. */
export interface ClockModel {
  userData?: Record<string, unknown>;
  visible?: boolean;
  position?: { x: number; y: number; z: number };
  quaternion?: { set(x: number, y: number, z: number, w: number): unknown };
  children?: readonly ClockModel[];
}

function setPart(node: ClockModel, part: ClockPart, time: ClockTime): void {
  if ("unit" in part) {
    const shows = digitShows(part.unit, part.is, time);
    node.visible = shows;
    if (shows === part.shown || !node.position) return;
    const way = shows ? -1 : 1;
    node.position.x += way * part.away[0];
    node.position.y += way * part.away[1];
    node.position.z += way * part.away[2];
    part.shown = shows;
    return;
  }
  const angle = "hand" in part ? part.built - handTurn(part.hand, time) : part.swing * Math.sin((time.seconds / part.period) * 2 * Math.PI);
  const [x, y, z] = part.axis;
  const s = Math.sin(angle / 2);
  node.quaternion?.set(x * s, y * s, z * s, Math.cos(angle / 2));
}

/**
 * Sets a clock's hands and digits to a time: a date, in the reader's own time zone, or "21:05" or "21:05:30". `model` is what a three.js loader made of the clock's .glb, or anything it is in.
 * Call it once a second, or once a frame for a pendulum or a sweeping second hand. Returns how many moving parts it set: 0 for a device that is no clock, or a time that cannot be read.
 *
 * @example
 * ```ts
 * import { setClock } from "@johnmorrisdotca/hako-devices";
 *
 * // `scene` is any three.js object with a clock's .glb in it
 * const scene = { children: [] };
 * console.log(setClock(scene, "21:05")); // 0: no clock in it
 * ```
 */
export function setClock(model: ClockModel, when: Date | string): number {
  const time = clockTime(when);
  if (!time) return 0;
  let set = 0;
  const visit = (node: ClockModel) => {
    const part = node.userData?.clock as ClockPart | undefined;
    if (part) {
      setPart(node, part, time);
      set++;
    }
    for (const child of node.children ?? []) visit(child);
  };
  visit(model);
  return set;
}
