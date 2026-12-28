import { Vector3 } from "three";
import { type DeviceState, openOf, placesOf, plugOf } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import { seated } from "../placing.ts";
import { circle, facing, type Gadget, moveAll, place, type Point, sheet, solid } from "../solid.ts";
import { stuck } from "../sticker.ts";
import { disc, DISCS, ring } from "./discs.ts";
import { label, type Laying, oval } from "./label-art.ts";

// Two arcs of blue and a trail of bubbles. This is the 2006 disc,
// with a small bevel on the edge instead of the 2012 disc's round rim.
function waves(r: number, lay: Laying) {
  return label(circle(r, 48), ["#e4f2fb", "#43789c", "#163663", "#fafafa"], [
    { ink: 1, of: [oval(-7, -26, 57, 15, 18, 28)] },
    { ink: 2, of: [oval(9, -32, 52, 13, -14, 28)] },
    { ink: 3, of: [circle(6, 15, -30, 12), circle(4.2, 12, -21, 23), circle(2.8, 12, -13, 33)] },
  ], lay);
}

export const wiiDisc = () => disc({
  r: 60, hole: 7.5, thick: 1.2, rings: [[12, "clear"], [21, "disc-band"], [58.8, "disc-mirror"], [60, "disc-silver"]],
  print: [13, 58.8], picture: waves, rays: [[35, 6, ["disc-blue"]], [220, 5, ["disc-blue"]]], shine: [21, 58.8],
});

// For the slot loader the label travels with the disc. The smaller
// cross section retains the original radius, centre hole and edge shape.
export function loadDisc(model: Doored, state?: DeviceState) {
  const key = state?.with?.disc;
  const slot = placesOf("wii-u").disc;
  if (!key || !slot.takes.includes(key)) return;
  const plug = plugOf(key);
  if (!plug) return;
  const at = seated(slot, plug);
  const media = stuck(key === "wii-optical-disc" ? wiiDisc() : DISCS[key](), state);
  const outline: Point[] = key === "wii-optical-disc"
    ? [[7.5, 0], [59.85, 0], [60, 0.15], [60, 1.05], [59.85, 1.2], [7.5, 1.2]]
    : [[7.5, 0], [59.4, 0], [59.82, 0.18], [60, 0.6], [59.82, 1.02], [59.4, 1.2], [7.5, 1.2]];
  const hidden = openOf(state, "disc") === 0;
  const pieces = moveAll(at, [
    solid("disc-silver", ring(outline, 48), place(0, 60, 0, 90), { weight: 0.7, plain: true }),
    sheet("disc-band", circle(20, 24), facing.front(0, 60, 1.2), { holes: [circle(7.5, 20)], weight: 0.3 }),
    ...media.pieces.filter(piece => piece.is === "solid" && piece.sticker).map(piece =>
      piece.is === "solid" && key === "wii-u-optical-disc" && piece.mat !== "ink-paper" && piece.mat !== "ink-1"
        ? { ...piece, only: "mesh" as const } : piece),
  ]).map(piece => hidden && piece.is === "solid" ? { ...piece, only: "mesh" as const } : piece);
  const prints: Gadget["prints"] = media.prints?.map(print => ({
    ...print, at: new Vector3(...print.at).applyMatrix4(at).toArray(), turn: [-90, 0, 0],
  }));
  if (opens(state, "disc")) {
    model.doors = [...(model.doors ?? []), doorOf("wii-u", "disc", state, { pieces, prints })];
  } else model.pieces = [...model.pieces, ...pieces];
}
