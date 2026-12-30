// Thomson tray with a single slot above the fixed optical pickup.
// The DVD sits on the tray, with its label and print moving with it.
import { Vector3 } from "three";
import { type DeviceState, openOf, placesOf, plugOf } from "../../moving.ts";
import { discZ, trayX, trayY } from "../../xbox-original-moving.ts";
import { seated } from "../placing.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, solid, stud } from "../solid.ts";
import { stuck } from "../sticker.ts";
import { DISCS } from "./discs.ts";
import { layer, plate } from "./flat-shell.ts";
import { printed } from "./printed.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const well = facing.top(trayX, trayY, discZ);
const rim = circle(61, 40);

function dvd(loaded: boolean, state?: DeviceState): Gadget {
  if (state?.with?.disc !== "dvd") return { pieces: [] };
  const plug = plugOf("dvd");
  if (!plug) return { pieces: [] };
  const at = seated(placesOf("xbox").disc, plug);
  const media = stuck(DISCS.dvd(), state);
  const art = media.pieces.filter(piece => piece.is === "solid" && piece.sticker);
  const prints = media.prints?.map(print => ({
    ...print,
    at: new Vector3(...print.at).applyMatrix4(at).add(new Vector3(0,0.15,0)).toArray(),
    turn: [-90,0,0] as [number, number, number],
  }));
  const pieces: Piece[] = [
    solid("disc-silver", layer(circle(60,loaded ? 20 : 40), 0, 1.2, [circle(7.5,loaded ? 8 : 20)]), place(0,60), loaded && art.length ? mesh : { plain: true, weight: 0.65 }),
    sheet("disc-band", circle(20,loaded ? 12 : 24), facing.front(0,60,1.2), { holes: [circle(7.5,loaded ? 8 : 20)], weight: 0.3, only: loaded && art.length ? "mesh" : undefined }),
    ...art,
  ];
  // The disc stays in the drive in the mesh. Its face is hidden from
  // the drawing when shut, including the removable label.
  const closed = !openOf(state, "tray");
  return { pieces: moveAll(at, closed ? pieces.map(piece => piece.is === "solid" ? { ...piece, only: "mesh" } : piece) : pieces), prints };
}

export function drive(loaded: boolean): Piece[] {
  return [
    // The spindle and pickup stay in the case as the slot moves over them.
    ...[-1,1].map(side => bar("alu-dark", 4, 6, 165, 0, place(trayX+side*71, 69, 39), mesh)),
    bar("plastic-char", 43, 4.6, 82, 0, place(trayX, 67, 32), mesh),
    ...[-1,1].map(side => bar("steel", 2, 2, 55, 0, place(trayX+side*11, 70, 25), mesh)),
    bar("alu-dark", 16, 3.8, 20, 0, place(trayX,70,25), mesh),
    sheet("black-glass", circle(3.6,14), facing.top(trayX,72.1,34), mesh),
    stud("steel", 11.5, 1.5, 0, facing.top(trayX,70,discZ), mesh, loaded ? 10 : 16),
    stud("plastic-char", 7, 3, 0, facing.top(trayX,71.5,discZ), mesh, loaded ? 10 : 16),
    sheet("hole", roundRect(148, 18, loaded ? 0 : 2, 2), facing.front(trayX,76,119), { only: "drawing", weight: loaded ? 0 : 0.5 }),
  ];
}

export function tray(loaded: boolean, state?: DeviceState): Gadget {
  const media = dvd(loaded,state);
  const outline = plate(-70,-73,70,74, loaded ? 0 : [3,1.4,1.4,3], 2);
  const slot: Point[] = Array.from({length: 13},(_,i): Point =>
    [-15*Math.cos(Math.PI*i/12),-15*Math.sin(Math.PI*i/12)]);
  // The U-shaped cut leaves a clear view of the optical path. The rear
  // of the tray stays between the guides when the door is out.
  const cut: Point[] = [[-15,57],...slot,[15,57]];
  const lip = loaded ? circle(61,16) : rim;
  return {
    pieces: [
      solid("console-night", layer(outline,-4,1.1,[lip]), well, { plain: true, weight: 0.65, line: loaded ? layer(outline, -4, 1.1) : undefined }),
      solid("plastic-char", layer(lip,-4,0,[cut]), well, {
        weight: 0.4, plain: true, only: loaded && media.pieces.length ? "mesh" : undefined, line: sheet("plastic-char",lip,place(),{lift:0,holes:[cut]}).mesh,
      }),
      ...loaded ? [] : [sheet("hole", roundRect(30,12,1,2), facing.top(trayX, trayY+0.1, discZ-64), mesh)],
      ...[-1,1].map(side => bar("plug-grey", 2.2, 2.5, 149, 0, place(trayX+side*68.1,trayY-3,53.5), mesh)),
      pushed("console-cinder", plate(-74,-8.75,65,8.75,loaded ? 0 : 1,2), 6, loaded ? 0 : 0.5,
        facing.front(trayX, trayY, 123), { weight: 0.85, plain: true }, 1),
      ...printed("console-white", "XBOX", 7.3, facing.front(trayX - 40, trayY, 129), { wide: 45, only: "mesh" }),
      ...media.pieces,
    ], prints: media.prints,
  };
}
