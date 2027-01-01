// Osmo Action 3 without the shipping film. The mount slots and hidden faces are estimates.
import { circle, facing, type Piece, place, roundRect, sheet } from "../solid.ts";
import { actionCamera, legend, type Packs } from "./action-camera.ts";
import { fine } from "./camera-parts.ts";
import { socket } from "./console-wells.ts";

function trim(): Piece[] {
  const z = 8.3;
  return [
    ...legend("band-grey", "DJI", 2.6, place(-24, 8, z + 0.1), 6.5),
    sheet("plastic-black", roundRect(26, 6.5, 1.7, 4), place(18.5, 7.1, z), fine),
    ...legend("band-grey", "ACTION", 2.9, place(16.1, 7.1, z + 0.1), 16),
    ...legend("player-orange", "3", 3.15, place(28.3, 7.1, z + 0.1)),
    ...[7, 25.3].flatMap((x) => socket(place(x, 7.1, z + 0.06), circle(0.6, 10), 1.9)),
    ...[18.4, 22.2].flatMap((x) => socket(facing.top(x, 44.2, -3.6), roundRect(3.1, 1.3, 0.64, 3), 2.3)),
    ...[-10.4, 10.4].flatMap((x) => socket(facing.bottom(x, 0, -3.5), roundRect(3.3, 13, 1.2, 3), 3.1)),
  ];
}

export const actionThree = (packs: Packs) => actionCamera({
  key: "dji-osmo-action-3", style: "round", w: 70.5, h: 44.2, tip: 16.4, front: 8.3, skin: "console-ash",
  lens: [19.6, 29.5, 33.8], screen: [-15.7, 22.1, 32, 36, 24.3, 25.1], trim,
}, packs);
