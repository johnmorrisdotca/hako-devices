import type { EdgePart } from "../slab-body.ts";

export const speakerRow = (from: number, to: number, count: number): number[] => Array.from({ length: count }, (_, i) => Math.round((from + ((to - from) * i) / (count - 1)) * 100) / 100);
export const down = (start: number, length: number, kind: EdgePart[0] = "switch"): EdgePart => [kind, Math.round((start + length / 2) * 100) / 100, length];
/** The foot of a phone: a row of holes, a screw, the socket, a screw, a row of holes, as the sheet gives them. */
export const foot = (from: number, to: number, count: number, screw1: number, screw2: number, from2: number, to2: number, count2: number): number[] => [...speakerRow(from, to, count), screw1, screw2, ...speakerRow(from2, to2, count2)];
