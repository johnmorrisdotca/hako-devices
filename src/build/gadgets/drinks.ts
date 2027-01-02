import { DRINKS, MACHINES, RETURN } from "../../drinks.ts";
import type { DeviceState } from "../../moving.ts";
import { WIRES } from "../../wires.ts";
import { doorOf, type Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { bar, cable, circle, dots, type Piece, place, type Point, rod, roundRect, sheet, trailing } from "../solid.ts";
import { layWire } from "../wire.ts";
import { drink } from "./drink-bottles.ts";
import { display } from "./drink-display.ts";
import { displayText } from "./drink-labels.ts";

const dark = "drink-trim";
const steel = "drink-steel";
const pale = "drink-light";
const frame = { plain: true, weight: 0.8 };
const sides = [-1,1];

function wire(key: string): Piece[] {
  const cord = WIRES[key];
  const laid = layWire({
    from: [350,118,-384], out: [0,-1], to: [225,14,-620], into: [-1,0],
    coil: [415,-590], radius: 130, length: cord.length, thick: cord.thick,
  });
  return [
    rod(dark,12,22,place(350,118,-373,-90)),
    { ...cable(dark,laid,cord.thick), sides: 5 },
    ...trailing([
      bar(dark,42,24,30,2,place(204,14,-620),{},1),
      ...sides.map(side => bar(steel,17,10,2,0,place(173.5,14,-620+side*6))),
    ]),
  ];
}

function cabinet(key: string, shell: Material, open: boolean): Piece[] {
  const pieces: Piece[] = [
    bar(shell,1190,1750,566,9,place(0,955,-95),{ weight: 1.8 },1),
    bar(dark,1148,39,540,3,place(0,58.5,-98),frame,1),
    bar(dark,1162,1720,15,0,place(0,955,196.5),{ ...frame, only: "mesh" }),
    bar(steel,1096,1650,7,0,place(0,955,209.5),{ ...frame, only: "mesh" }),
    bar(dark,1032,600,4,0,place(0,1260,216),{ ...frame, only: "mesh" }),
    bar(steel,1050,324,11,4,place(0,289,-370),frame,1),
    bar(dark,940,224,2,0,place(0,289,-379.5),frame),
    bar(steel,1086,1190,2,0,place(0,1150,-383),frame),

    ...wire(key),
  ];
  if (open) {
    pieces.push(
      sheet(steel,roundRect(1096,1650,5,2),place(0,955,213),{ only: "drawing" }),
      sheet(dark,roundRect(1032,600,6,2),place(0,1260,219),{ only: "drawing" }),
    );
  }
  for (const side of sides) {
    for (const z of [-321,280]) {
      pieces.push(bar(dark,50,38,50,0,place(side*510,19,z),frame));
    }
    pieces.push(bar(steel,23,38,138,0,place(side*510,60,215),frame));
  }
  for (let n=0;n<11;n++) {
    pieces.push(bar(steel,934,7,1,0,place(0,190+n*20,-382),{ ...frame, group: "vents", only: "mesh" }));
    if (n%2 === 0) pieces.push(sheet(steel, roundRect(934,7,0),place(0,190+n*20,-383,0,180),{group:"grille",only:"drawing",weight:0}));
  }
  for (const x of [-255,255]) {
    pieces.push(sheet(dark,circle(92,24),place(x,289,-383.25,0,180),{only:"mesh"}));
    pieces.push(rod(steel,23,4,place(x,289,-382,-90),{only:"mesh"}));
  }
  for (const y of [245,970,1670]) {
    pieces.push(rod(steel,9,80,place(-586,y,221),{},12));
  }
  return pieces;
}

function payment(): Piece[] {
  const digits = displayText("drink-digits","000",24);
  return [
    bar(dark,242,382,20,0,place(393,649,361),frame,1),
    bar("hole",134,52,2,0,place(366,790,373.5),frame),
    { ...digits, at: place(366,790,375.5) },
    // Coin slot and the return lever that slides straight down.
    bar(steel,62,65,6,0,place(330,706,375.5),frame,1),
    bar("hole",35,5,1,0,place(330,706,380),frame),
    bar("hole",25,76,1,0,place(462,705,373.5),frame),
    bar(steel,44,21,27,2,place(462,719,373.5,-90), {
      press: { names: [RETURN.name], travel: RETURN.travel },
    },1),
    // Note slot, card reader and coin return.
    bar(steel,173,47,7,0,place(393,621,375.5),frame,1),
    bar("hole",144,8,1,0,place(393,622,380.5),frame),
    bar(pale,98,88,9,0,place(351,539,377.5),frame,1),
    bar("drink-cold",56,6,1,0,place(351,567,383.5),{ tint: true }),
    bar(steel,102,72,8,0,place(427,400,359),frame,1),
    bar("hole",84,49,1,0,place(427,404,364.5),frame),
    bar(steel,90,13,39,2,place(427,374,364),frame,1),
    // The lock and a recessed pull on the door's free edge.
    bar(dark,49,177,3,0,place(555,642,362.5),frame,1),
    bar(steel,24,120,22,0,place(555,650,373),frame,1),
    rod(steel,14,8,place(554,500,364),{},16),
    bar("hole",4,17,1,0,place(554,500,369.5),frame),
  ];
}

function chute(): Piece[] {
  return [
    bar("hole",630,195,5,0,place(-210,237,222),frame),
    bar(dark,626,10,146,0,place(-210,152,294),{ ...frame, only: "mesh" }),
    ...sides.map(side => bar(dark,12,166,142,0,place(-210+side*302,241,296),{ ...frame, only: "mesh" })),
    bar(steel,610,11,20,0,place(-210,153.5,362),frame,1),
  ];
}

function front(shell: Material): Piece[] {
  const opening = (w: number, h: number, x: number, y: number): Point[] =>
    roundRect(w,h,10,2).map(([a,b]) => [a+x,b+y-955]);
  const holes = [opening(1100,854,0,1337),opening(600,170,-210,236)];
  const skin = roundRect(1190,1750,12,2);
  return [
    sheet(shell,skin,place(0,955,360),{ holes, weight: 1.6 }),
    sheet(shell,skin,place(0,955,219,0,180),{ holes: holes.map(hole => hole.map(([x,y]) => [-x,y])), only: "mesh" }),
    ...sides.map(side => bar(shell,42,1742,139,0,place(side*574,955,289.5),frame)),
    ...[97,1808].map(y => bar(shell,1104,34,139,0,place(0,y,289.5),frame)),
    bar(shell,1104,43,139,0,place(0,887,289.5),frame),
    ...payment(), ...chute(),
    ...[245,970,1670].map(y => bar(steel,20,48,22,0,place(-575,y,229),frame)),
    // The intake is set into the lower face.
    bar(dark,968,38,2,0,place(0,118,362),frame),
    dots(steel,3,[[-8,4].flatMap(y => Array.from({length: 47},(_,i): Point => [20*i-460,y]))],place(0,118,365),{only:"mesh"}),
  ];
}

function machine(key: string, shell: Material): Making {
  return (_lay, state?: DeviceState) => {
    const { pieces, instances } = display(key,state);
    const door = doorOf(key,"door",state,{
      pieces: [...front(shell),...pieces],
      prints: [{ id: "front", at: [-132,631,361], turn: [0,0,0], w: 716, h: 340 }],
    });
    if (door.open > 0) {
      const inside = sheet(steel,roundRect(1102,786,6,2),place(0,473,218,0,180),{
        only: "drawing", holes: [roundRect(600,170,10,2).map(([x,y]): Point => [x+210,y-237])],
      });
      door.pieces = [...door.pieces, inside];
    }
    const flap = doorOf(key,"flap",state,{
      pieces: [
        bar(dark,596,158,9,0,place(-210,241,366),frame,1),
        bar(steel,449,20,5,0,place(-210,179,372),frame,1),
        rod(steel,6,598,place(-210,320,366,0,0,90),{only:"mesh"}),
      ],
    });
    return {
      pieces: cabinet(key,shell,door.open > 0), compactNormals: true,
      doors: [{ ...door, instances, pressed: state?.live || state?.pressed ? state.pressed ?? [] : undefined },{ ...flap, on: door }],
    };
  };
}

export const DRINK_GADGETS: Record<string, Making> = {
  [MACHINES[0]]: machine(MACHINES[0],"drink-red"),
  [MACHINES[1]]: machine(MACHINES[1],"drink-white"),
  [MACHINES[2]]: machine(MACHINES[2],"drink-blue"),
  ...Object.fromEntries(DRINKS.map(key => [key, () => drink(key)])),
};
