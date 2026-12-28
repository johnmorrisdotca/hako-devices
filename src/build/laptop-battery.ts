// A laptop's battery pack: a long block that slides out of the back. Its origin is the middle of its own back face at the foot, and it runs towards +z, into the laptop.
import type { Pack } from "../laptop-moving.ts";
import type { DeviceState } from "../moving.ts";
import type { Drawing } from "../draw/drawing.ts";
import { doorDrawing, doorMesh, type Doored } from "./doors.ts";
import type { Box } from "./kit.ts";
import type { LaptopSpec } from "./laptop.ts";
import { fitted } from "./gadgets/organiser-parts.ts";
import { bar, facing, type Gadget, gadgetMesh, place, roundRect, sheet } from "./solid.ts";

export function laptopBattery({ w, h, d }: Pack): Gadget {
  return {
    pieces: [
      bar("matt-black", w - 0.8, h, d - 0.8, 2.6, place(0, h / 2, d / 2), { weight: 0.6 }, 1),
      // the two long pads that stand under its ends
      ...[-1, 1].map((s) => bar("rubber", 12, 2, d - 14, 0.9, place(s * (w / 2 - 13), -0.2, d / 2), { weight: 0.3 }, 1)),
      // a plain label on the top, with no maker's words, and the contacts on the face that goes in
      sheet("case-silver", roundRect(w * 0.42, d * 0.4, 2, 2), facing.top(w * 0.12, h + 0.02, d / 2), { weight: 0.2 }),
      sheet("gold", roundRect(26, 4.5, 0.6, 2), facing.front(-w / 4, h * 0.55, d - 0.3), { weight: 0.2 }),
    ],
  };
}

/** The pack in its bay, whose back lies at the laptop's back: part of the body, or a part of its own that slides out. It is behind the laptop in the drawing. */
function packOf(key: string, pack: Pack | undefined, depth: number, state?: DeviceState): Doored | null {
  if (!pack) return null;
  const model: Doored = { pieces: [] };
  fitted(model, place(pack.x, 0, -depth / 2), laptopBattery(pack), "battery", state, key);
  return { ...model, doors: model.doors?.map((door) => ({ ...door, behind: true })) };
}

export function packMesh(m: Box, key: string, spec: LaptopSpec, state?: DeviceState): void {
  const fit = packOf(key, spec.pack, spec.size[1], state);
  if (!fit) return;
  gadgetMesh(m, fit);
  doorMesh(m, fit.doors ?? []);
}

export function packDrawing(d: Drawing, m: Box, key: string, spec: LaptopSpec, state?: DeviceState): void {
  doorDrawing(d, m, packOf(key, spec.pack, spec.size[1], state)?.doors ?? []);
}
