// US 45 W adapter, W20-045N1A. The two fixed blades point away from
// the lead, whose moulded sleeve belongs to the adapter even without the wire.
import { Vector3 } from "three";
import { STEAM_WIRES } from "../../steam-moving.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, circle, facing, type Gadget, place, pushed, roundRect, sheet, trailing } from "../solid.ts";
import { layWire } from "../wire.ts";
import { fine } from "./steam-controls.ts";
import { plugC } from "./usb-parts.ts";

export function deckAdapter(lay?: Lay): Gadget {
  const run = STEAM_WIRES["steam-deck-ac-adapter"];
  const at = lay?.plug ?? place(37, 3.4, 55);
  const point = (z: number) => new Vector3(0, 0, z).applyMatrix4(at).toArray();
  const start = point(-27);
  const end = point(0);
  const lead = layWire({
    from: start, out: [start[0] - end[0], start[2] - end[2]], to: [-37, 14.27, 0], into: [1, 0],
    coil: lay?.coil ?? [-63, -62], length: run.length, thick: run.thick,
  });
  return { pieces: [
    pushed("matte-black", roundRect(53.23, 53.14, 6.5, 6), 28.54, 1.1, facing.top(0, 0, 0), { plain: true }, 2),
    bar("rubber", 10.5, 6, 6, 1.6, place(-31.8, 14.27, 0), { plain: true }, 1),
    ...[-6.35, 6.35].flatMap(z => [
      bar("steel", 15.8, 6.35, 1.5, 0.52, place(34.4, 14.27, z), { plain: true }, 1),
      ...[-1, 1].map(s => sheet("hole", circle(1.32, 14), (s < 0 ? facing.back : facing.front)(39, 14.27, z + 0.75 * s), fine)),
    ]),
    cable("rubber", lead, run.thick),
    ...trailing([
      ...plugC(at),
      bar("matte-black", 12.8, 6.8, 18, 1.7, at.clone().multiply(place(0, 0, -9)), { plain: true }, 1),
      bar("rubber", 6.1, 5.3, 9, 1.3, at.clone().multiply(place(0, 0, -22.5)), { plain: true }, 1),
      ...[20, 22, 24, 26].map(z => sheet("hole", roundRect(4.8, 0.6, 0.15, 1), at.clone().multiply(facing.top(0, 2.65, -z)), fine)),
    ]),
  ] };
}
