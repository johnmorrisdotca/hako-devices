import type { Point } from "../solid.ts";
import { curved, mirrored, traced } from "./phone-parts.ts";

export interface Handset {
  kind: "wide" | "tall" | "bar" | "pearl" | "storm" | "tour" | "torch";
  size: readonly [number, number, number];
  outline: readonly Point[];
  glass: readonly [number, number, number, number];
}

const wide: Handset = {
  kind: "wide", size: [89, 23, 64], glass: [-34.4, 6.4, 30, 27.6],
  outline: [
    [0, 0], [32, 0.5], [40, 1.8], [43, 5.8], [44.5, 30], [44.4, 48],
    [42, 54], [35, 61.5], [29, 63.7], [0, 64], [-34, 63.6], [-41, 61.4],
    [-44.2, 55], [-44.5, 39], [-43.6, 10], [-42.1, 4.3], [-37.6, 1.1],
  ],
};
const tall: Handset = {
  kind: "tall", size: [79, 18, 117], glass: [-27.5, 9.5, 27.5, 62],
  outline: mirrored([[0, 0], [28, 0.8], [35, 2.6], [37.1, 7], [39, 41],
    [39.5, 73], [38.6, 106], [37, 112.5], [32, 115], [0, 117]]),
};
const bar: Handset = {
  kind: "bar", size: [66, 14, 114], glass: [-25.3, 18.8, 25.3, 56.8],
  outline: mirrored([[0, 0], [23, 1.1], [30, 2.7], [32.7, 6.2], [33, 13],
    [33, 99], [32.4, 107], [29, 111.4], [21, 113], [0, 114]]),
};

export const HANDSETS: Readonly<Record<string, Handset>> = {
  "blackberry-950": wide,
  "blackberry-850": wide,
  "blackberry-957": tall,
  "blackberry-857": tall,
  "blackberry-8800": bar,
  "blackberry-8820": bar,
  "blackberry-pearl-8100": {
    kind: "pearl", size: [51, 15, 107], glass: [-18.9, 17.7, 18.9, 52.2],
    outline: mirrored([[0, 0], [17, 1.2], [23, 3.2], [25.3, 7.5], [25.5, 17],
      [25.5, 91], [24.9, 100], [21, 104.2], [15, 106], [0, 107]]),
  },
  "blackberry-storm-9530": {
    kind: "storm", size: [62.2, 13.95, 112.5], glass: [-25.7, 16, 25.7, 84.5],
    outline: mirrored([[0, 0], [21, 1], [27, 3], [30.2, 7.4], [31.1, 16],
      [31.1, 89], [30.5, 102], [27.7, 108], [21, 111], [0, 112.5]]),
  },
  "blackberry-tour-9630": {
    kind: "tour", size: [62, 14.2, 112], glass: [-25.35, 19, 25.35, 57.4],
    outline: mirrored([[0, 0], [21, 1.2], [27, 3.2], [30, 7.6], [30.7, 14],
      [31, 93], [30.2, 101.8], [26, 108], [19, 110.5], [0, 112]]),
  },
  "blackberry-torch-9800": {
    kind: "torch", size: [62, 14.6, 111], glass: [-24.5, 15, 24.5, 80.3],
    outline: mirrored([[0, 0], [19, 1], [26, 3.6], [30, 9], [31, 18],
      [31, 93], [30, 102], [26, 107.4], [19, 110], [0, 111]]),
  },
};

export const contour = ({ size, outline }: Handset): Point[] =>
  curved(traced(0, size[2], 1)(outline), 15, 0.09);
