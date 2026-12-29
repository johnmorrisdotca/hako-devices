// The Xserve and Xserve RAID rack units, one row a model, and their drive trays, which slide out to the front.
import type { Opening } from "./moving.ts";
import type { Pressing } from "./pressings.ts";

export interface XserveRow {
  key: string;
  /** how deep the case is, in millimetres */
  deep: number;
  /** the front: the first one, the slot loading one, three bays with two gaps, or the cluster node's one bay and wide vents */
  front: "first" | "slot" | "three" | "cluster" | "raid";
  /** a USB socket on the front, where the earlier ones have FireWire */
  usb?: boolean;
  /** the back: an Intel one by its video socket, or the G4, the G4 cluster node, the G5 or the RAID one. The first Xserve's is not known. */
  back?: "mini-dvi" | "mini-displayport" | "g4" | "g4-node" | "g5" | "raid";
}

export const XSERVES: readonly XserveRow[] = [
  { key: "xserve-2002", deep: 711, front: "first" },
  { key: "xserve-slot-load", deep: 711, front: "slot", back: "g4" },
  { key: "xserve-g4-cluster-node", deep: 711, front: "cluster", back: "g4-node" },
  { key: "xserve-g5", deep: 711, front: "three", back: "g5" },
  { key: "xserve-g5-cluster-node", deep: 711, front: "cluster", back: "g5" },
  { key: "xserve-late-2006", deep: 762, front: "three", back: "mini-dvi" },
  { key: "xserve-early-2008", deep: 762, front: "three", usb: true, back: "mini-dvi" },
  { key: "xserve-2009", deep: 762, front: "three", usb: true, back: "mini-displayport" },
  { key: "xserve-raid", deep: 467, front: "raid", back: "raid" },
  { key: "xserve-raid-sfp", deep: 467, front: "raid", back: "raid" },
  { key: "xserve-raid-early-2007", deep: 467, front: "raid", back: "raid" },
];

/** Where each tray stands across the front: its left and right edges from the middle. */
export function trays(front: XserveRow["front"]): readonly (readonly [number, number])[] {
  if (front === "raid") return Array.from({ length: 14 }, (_, i): [number, number] => { const x = (i < 7 ? -218 : 9) + (i % 7) * 29.4; return [x, x + 28]; });
  if (front === "cluster") return [[-225, -115]];
  if (front === "three") return [[-222, -111], [-57, 54], [109, 219]];
  return [[-218, -108], [-108, 2.4], [3, 112], [113, 225]];
}

export const XSERVE_OPENINGS: Record<string, Record<string, Opening>> = Object.fromEntries(
  XSERVES.map((row) => [row.key, Object.fromEntries(trays(row.front).map((_, i) => [`tray-${i + 1}`, { hinge: { at: [0, 0, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, 0, 110], sound: "lid" } satisfies Opening]))]),
);
export const XSERVE_PRESSINGS: Record<string, Pressing> = Object.fromEntries(XSERVES.map((row) => [row.key, { sound: "click-key" }]));
