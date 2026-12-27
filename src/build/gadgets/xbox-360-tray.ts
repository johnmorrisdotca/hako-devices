import { Vector3 } from "three";
import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { seated } from "../placing.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, place, pushed, roundRect, sheet, solid, stud } from "../solid.ts";
import { stuck } from "../sticker.ts";
import { DISCS } from "./discs.ts";
import { layer, plate } from "./flat-shell.ts";
import { front, mesh, trayX, trayY } from "./xbox-360-case.ts";

const well = facing.top(trayX, trayY, 54);
const tray = roundRect(143, 148.5, 6, 3);
const circleRim = circle(61, 40);

// The read side is covered by the tray. Keep the existing disc's own label
// and its centre hole, with a single thin rim in place of the buried layers.
function disc(state?: DeviceState): Gadget {
  const key = state?.with?.disc;
  if (!key || key === "none" || !DISCS[key]) return { pieces: [] };
  const plug = plugOf(key);
  if (!plug) return { pieces: [] };
  const at = seated(placesOf("xbox-360-original").disc, plug);
  const media = stuck(DISCS[key](), state);
  const art = media.pieces.filter(p => p.is === "solid" && p.sticker);
  const prints: Gadget["prints"] = media.prints?.map(print => ({
    ...print,
    at: new Vector3(...print.at).applyMatrix4(at).add(new Vector3(0, 0.15, 0)).toArray(),
    turn: [-90, 0, 0],
  }));
  const pieces = moveAll(at, [
    solid("disc-silver", layer(circle(60, 40), 0, 1.2, [circle(7.5, 20)]), place(0, 60), { weight: 0.7, plain: true }),
    sheet("disc-band", circle(20, 24), facing.front(0, 60, 1.2), { holes: [circle(7.5, 20)], weight: 0.3 }),
    ...art,
  ]);
  return { pieces, prints };
}

export function opticalTray(state?: DeviceState): Gadget {
  const media = disc(state);
  const pieces: Piece[] = [
    solid("plastic-dove-grey", layer(tray, -4.2, 0.8, [circleRim]), well, { plain: true, weight: 0.8 }),
    solid("plastic-mid-grey", layer(circleRim, -4.2, 0, [circle(19, 24)]), well, {
      plain: true, weight: 0.45, line: sheet("plastic-mid-grey", circle(61, 32), place(), { lift: 0 }).mesh,
    }),
    stud("hole", 19.1, 0.9, 0, facing.top(trayX, trayY - 4.2, 54), { weight: 0.4, plain: true }, 20),
    bar("alu-dark", 11, 46, 0.9, 0, facing.top(trayX, trayY - 3.2, 54), mesh),
    sheet("black-glass", circle(3.8, 12), facing.top(trayX, trayY - 2.3, 39), mesh),
    stud("steel", 10.8, 0.5, 0, facing.top(trayX, trayY - 0.6, 54), mesh, 14),
    stud("plastic-char", 7.2, 1.5, 0, facing.top(trayX, trayY - 0.4, 54), { plain: true, weight: 0.3 }, 16),
    ...[-1, 1].flatMap(side => [
      bar("alu-dark", 3, 4, 161, 0, place(trayX + side * 70, trayY - 1.7, 45), mesh),
      bar("plastic-mid-grey", 4, 2.5, 141, 0, place(trayX + side * 66, trayY + 0.1, 53), mesh),
    ]),
    pushed("shell-silver", plate(-59, -6.2, 76, 6.2, [6, 6, 1.4, 1.4], 5), 4, 0.8, facing.front(trayX, trayY, front), { weight: 0.8, plain: true }, 1),
    ...media.pieces,
  ];
  return { pieces, prints: media.prints };
}
