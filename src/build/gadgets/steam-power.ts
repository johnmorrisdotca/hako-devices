// US 45 W adapter, W20-045N1A. The two fixed blades point away from
// the lead, whose moulded sleeve belongs to the adapter even without the wire.
import { Vector3 } from "three";
import { STEAM_WIRES } from "../../steam-moving.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, circle, facing, type Gadget, place, pushed, roundRect, sheet, solid, surface, trailing } from "../solid.ts";
import { layWire } from "../wire.ts";
import { layer } from "./flat-shell.ts";
import { seam } from "./parts.ts";
import { fine } from "./steam-controls.ts";
import { plugC } from "./usb-parts.ts";

const outline = roundRect(53.23, 53.14, 6.5, 6);

function casing() {
  const edge = (height: number) => [...outline, outline[0]].reverse().map(([x, z]): [number, number, number] =>
    [x * 1.001, height, z * 1.001]);
  const panel = roundRect(18, 24, 1.4, 3);
  return [
    pushed("matte-black", outline, 28.54, 1.1, facing.top(0, 0, 0), { plain: true }, 2),
    solid("hole", surface([edge(14.1), edge(14.44)]), place(), fine),
    seam([[-20, 0], [20, 0]], 0.35, facing.front(0, 14.27, 26.57), { only: "drawing", weight: 0.35 }),
    seam([[-20, 0], [20, 0]], 0.35, facing.right(26.615, 14.27, 0), { only: "drawing", weight: 0.35 }),
    sheet("hole", panel, facing.right(26.615, 14.27, 0), { weight: 0.4 }),
    sheet("plastic-black", roundRect(17.4, 23.4, 1.1, 3), facing.right(26.615, 14.27, 0), { weight: 0, lift: 0.12 }),
    seam([[13, -25], [13, 25]], 0.32, facing.top(0, 28.54, 0), { weight: 0.35 }),
  ];
}

function blade(z: number) {
  const hole = circle(1.32, 18).map(([x, y]): [number, number] => [x + 4.6, y]);
  const at = facing.front(34.4, 14.27, z);
  return [
    solid("steel", layer(roundRect(15.8, 6.35, 0.52, 2), -0.75, 0.75, [hole], [0.12, 0.12]), at, { plain: true, weight: 0.65 }),
    sheet("hole", hole, facing.front(34.4, 14.27, z + 0.75), { only: "drawing", weight: 0.35 }),
  ];
}

export function deckAdapter(lay?: Lay): Gadget {
  const run = STEAM_WIRES["steam-deck-ac-adapter"];
  // The loose plug points across the front, leaving the return outside the case.
  const at = lay?.plug ?? place(17, 3.4, 42, 0, 90);
  const point = (z: number) => new Vector3(0, 0, z).applyMatrix4(at).toArray();
  const start = point(-27);
  const end = point(0);
  const lead = layWire({
    from: start, out: [start[0] - end[0], start[2] - end[2]], to: [-37, 14.27, 0], into: [1, 0],
    coil: lay?.coil ?? [-75, -35], way: lay ? 1 : -1, length: run.length, thick: run.thick,
  });
  return { pieces: [
    ...casing(),
    bar("rubber", 10.5, 6, 6, 1.6, place(-31.8, 14.27, 0), { plain: true }, 1),
    ...[-6.35, 6.35].flatMap(blade),
    cable("rubber", lead, run.thick),
    ...trailing([
      ...plugC(at),
      bar("matte-black", 12.8, 6.8, 18, 1.7, at.clone().multiply(place(0, 0, -9)), { plain: true }, 1),
      bar("rubber", 6.1, 5.3, 9, 1.3, at.clone().multiply(place(0, 0, -22.5)), { plain: true }, 1),
      ...[20, 22, 24, 26].map(z => sheet("hole", roundRect(4.8, 0.6, 0.15, 1), at.clone().multiply(facing.top(0, 2.65, -z)), fine)),
    ]),
  ] };
}
