// The drawing of a keyboard's tall caps, from the layout and cap shape their mesh uses (build/keys.ts): every key as its outline, then every top, two paths in all.
import type { Vec3 } from "../build/kit.ts";
import { type CapShape, capTop, type KeyLayout, keyPlacements } from "../build/keys.ts";
import type { Drawing, ShapeStyle } from "./drawing.ts";

/** A cap material's side and top in a drawing. Anything not listed is a dark key. */
const CAP_LOOK: Readonly<Record<string, readonly [string, string]>> = {
  "key-brown": ["#1d150d", "#3f2f20"],
  "key-umber": ["#17110b", "#33261a"],
  "key-tan": ["#2a2823", "#5a554a"],
  "key-stone": ["#3b3a34", "#7d786c"],
  "key-ash": ["#24241f", "#4c4b47"],
  "key-caramel": ["#33220f", "#7a5430"],
  "key-chalk": ["#3d3c37", "#8f8b80"],
  "key-ivory": ["#3f3d35", "#918b79"],
  "key-dove": ["#2a2a28", "#5c5a57"],
  "key-pebble": ["#26241f", "#4f4b42"],
  "key-camel": ["#2b261c", "#6b5a3d"],
  "key-grey": ["#1f242c", "#4a515c"],
  "key-light": ["#3a3d40", "#8a8e92"],
  "deck-white": ["#2c3a50", "#56657c"],
};
const LINE = "#8fa1b8";

/** Every cap of a layout, in the frame already in force: x across, y towards the back row, the caps rising along +Z. A key that is pressed stands lower by its travel. */
export function drawCaps(d: Drawing, layout: KeyLayout, shape: CapShape, layer: number, pressed: readonly string[] = []) {
  const byLook = new Map<string, { solids: Vec3[][]; tops: Vec3[][] }>();
  for (const key of keyPlacements(layout)) {
    const material = key.material ?? shape.material;
    const down = key.name && pressed.includes(key.name) ? (shape.travel ?? 0) : 0;
    const top = capTop(key, shape).map(([x, y, z]): Vec3 => [key.x + x, key.y + y, z - down]);
    const foot: Vec3[] = [[key.x - key.w / 2, key.y - key.h / 2, 0], [key.x + key.w / 2, key.y - key.h / 2, 0], [key.x + key.w / 2, key.y + key.h / 2, 0], [key.x - key.w / 2, key.y + key.h / 2, 0]];
    const group = byLook.get(material) ?? { solids: [], tops: [] };
    group.solids.push([...foot, ...top]);
    group.tops.push(top);
    byLook.set(material, group);
  }
  let step = 0;
  for (const [material, { solids, tops }] of byLook) {
    const [side, top] = CAP_LOOK[material] ?? ["#0f1622", "#232e40"];
    const edge: ShapeStyle = { fill: side, stroke: LINE, sw: 0.5 };
    d.shapes(solids, edge, layer + step, true);
    d.shapes(tops, { fill: top, stroke: LINE, sw: 0.4 }, layer + step + 0.01);
    step += 0.02;
  }
}
