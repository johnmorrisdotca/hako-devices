import { VECTREX_PLACES } from "../../vectrex-moving.ts";
import { filleted } from "../forms.ts";
import { bar, circle, dots, moveAll, type Piece, place, type Point, roundRect, sheet, solid, turned } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { slats } from "./parts.ts";

const detail = { weight: 0, only: "mesh" } as const;
const shell = (w: number, h: number): Point[] => filleted([
  [-w, h, 1.3], [-w + 1.6, -h, 1.5], [w - 1.6, -h, 1.5], [w, h, 1.3],
], 2);
const nose = shell(8, 4.8);
const socket = shell(8.4, 5.2);
const pins = [5, 4].map((count, row) =>
  Array.from({ length: count }, (_, i): Point => [(i - (count - 1) / 2) * 2.77, row ? -1.42 : 1.42]),
);

export function sockets(): Piece[] {
  const places = VECTREX_PLACES.vectrex;
  const ports = [places["controller-1"], places["controller-2"]].map(({ at }) => place(...at));
  return [
    solid("case-matte", layer(roundRect(193, 74, 2, 2), -6, 0, ports.map(({ elements: e }) =>
      socket.map(([x, y]): Point => [x + e[12], y + e[13] - 48]))), place(0, 48, 61), {
      weight: 0.65, plain: true, line: layer(roundRect(193, 74, 0), -6, 0),
    }),
    ...ports.flatMap((at) => [
      sheet("hole", socket, at.clone().multiply(place(0, 0, -5.8)), { weight: 0 }),
      sheet("console-ash", shell(10, 6.8), at, { holes: [socket], weight: 0.5, plain: true, line: sheet("console-ash", shell(10, 6.8), place()).mesh }),
      dots("steel", 0.62, pins, at.clone().multiply(place(0, 0, -1.6)), { seg: 6 }),
    ]),
    ...[33, 60].map((y) => slats("hole", 12, 5.1, 2.6, 23, 0, place(-45, y, 61), detail)),
    slats("hole", 12, 5.1, 2.6, 50, 0, place(-45, 46.5, 61), { weight: 0, only: "drawing" }),
  ];
}

/** The shoulder is at zero, with the nose towards +Z. The elbow leaves
 * from the side of the grip, towards the centre of the console. */
export function plug(at: ReturnType<typeof place>, fitted = false): Piece[] {
  return moveAll(at, [
    bar("plastic-black", 16.8, 11.5, 18, 1.2, place(0, 0, -9), { weight: 0.55, plain: true }, 1),
    solid("case-matte", layer(nose, 0, 5.6), place(), { weight: 0.4, plain: true, only: fitted ? "mesh" : undefined }),
    dots("hole", 1.02, pins, place(0, 0, 5.6), { seg: 6 }),
    ...[-1, 1].map((side) => slats("hole", 4, 2.2, 0.9, 14, 0, place(0, side * 5.75, -12, side * -90, 0, 90), detail)),
    turned("plastic-black", [[3.5, 0], [3.5, 3], [3, 3.5], [2.4, 12]], place(8, 0, -13, 0, 0, -90), { weight: 0.45, plain: true }, 8, 4),
    sheet("console-ash", circle(1.9, 10), place(20, 0, -13, 0, 90), detail),
  ]);
}
