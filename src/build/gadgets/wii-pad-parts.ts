// The RVL-004 and RVL-005 use the GameCube's octagonal stick construction.
import type { Piece, place } from "../solid.ts";
import { stick } from "./controller-stick.ts";

export const detail = { only: "mesh", weight: 0 } as const;
export const white = "console-white";
export const ivory = "plastic-white";

export function thumb(name: string, at: ReturnType<typeof place>, radius: number, high: number): Piece[] {
  return stick(name, white, at, radius + 0.9, [radius + 0.35, 3.7, radius, high], true, {
    rim: ivory, well: "pad-dove", stem: ivory, ring: "pad-grey",
    travel: 1.65, segments: 14, lip: 0.65, capHeight: 2.8, dish: -0.28,
    rings: [radius - 1.45],
  });
}
