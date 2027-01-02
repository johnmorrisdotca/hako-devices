import { CHUTE_FLOOR, DRINKS, layout, MACHINES, RETURN } from "../../drinks.ts";
import type { DeviceState } from "../../moving.ts";
import { WIRES } from "../../wires.ts";
import { doorOf, type Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { bar, cable, circle, dots, moveAll, type Piece, type SolidOptions, place, type Point, rod, roundRect, sheet, solid, surface, trailing } from "../solid.ts";
import { layWire } from "../wire.ts";
import { drink } from "./drink-bottles.ts";
import { seatedBox, seatedRod } from "./drink-fittings.ts";
import { display } from "./drink-display.ts";
import { displayText } from "./drink-labels.ts";

const dark = "drink-trim";
const steel = "drink-steel";
const pale = "drink-light";
const frame = { plain: true, weight: 0.8 };
const sides = [-1,1];
const hingeHeights = [245,970,1670];
const hidden = { ...frame, only: "mesh" } as const;

function wire(key: string): Piece[] {
  const cord = WIRES[key];
  const { offset } = layout(key);
  const laid = layWire({
    from: [350+offset,118,-384], out: [0,-1], to: [225+offset,12,-820], into: [-1,0],
    coil: [405+offset,-650], radius: 180, length: cord.length-0.291, thick: cord.thick,
  });
  // Lift the outgoing run over the first turn. The rise adds 0.291 mm.
  if (!laid.coil) throw new Error("The drinks machine needs a coil");
  const start = laid.coil.to - 21;
  for (let i=start; i<laid.points.length; i++) {
    const phase = (i-start)/(laid.points.length-1-start);
    laid.points[i][1] += 12*Math.sin(Math.PI*phase)**2;
  }
  return [
    seatedRod(rod(dark,12,22,place(350+offset,118,-373,-90)),"top"),
    { ...cable(dark,laid,cord.thick), sides: 5 },
    ...trailing([
      bar(dark,42,24,30,2,place(204+offset,12,-820),{},1),
      ...sides.map(side => seatedBox(bar(steel,18,10,2,0,place(174+offset,12,-820+side*6)),"+x")),
    ]),
  ];
}

// A return joins two skins. The skins supply its end faces.
function rim(mat: Material, w: number, h: number, depth: number, at: ReturnType<typeof place>, style: SolidOptions = hidden) {
  return seatedBox(bar(mat,w,h,depth,0,at,style),"+z","-z");
}

function stockBays(key: string, open: boolean): Piece[] {
  const { width, half, offset, bays, chute, mouth } = layout(key);
  const pitch = bays === 9 ? 90 : 80;
  const left = 55-half;
  const span = pitch*bays;
  const center = left+span/2;
  const inside = open ? frame : hidden;
  const pieces: Piece[] = [
    sheet(dark,roundRect(width-70,1670,0),place(0,955,-172),{...inside,lift:0}),
    bar(steel,span,20,310,0,place(center,1730,0),inside),
    bar(steel,span,30,310,0,place(center,550,0),inside),
    // The delivery tray slopes down from the stock gates to the door.
    bar(steel,mouth-10,10,390,0,place(chute,294,4,20),inside),
    seatedBox(bar(dark,mouth-10,70,150,0,place(chute,193,113),inside),"-x","+x"),
    bar(steel,mouth-10,6,34,0,place(chute,227,202.5,8),inside),
    seatedBox(bar(steel,250,1160,66,0,place(408+offset,1140,-139),inside),"-z"),
    bar(dark,218,390,74,0,place(408+offset,1300,-71),inside),
    bar(steel,168,143,53,0,place(408+offset,770,-81),inside),
    seatedBox(bar(dark,168,16,75,0,place(408+offset,698,-70),inside),"-x","+x","-z"),
  ];
  for (let i=0; i<=bays; i++) {
    const x = left+i*pitch;
    pieces.push(seatedBox(bar(steel,6,1160,328,0,place(x,1140,-8),{ ...inside, group: "bays" }),"-z"));
    if (i<bays) pieces.push(sheet(dark,roundRect(pitch-6,58,0),place(x+pitch/2,506,150),{ ...inside, group: "gates", lift: 0 }));
  }
  for (const y of [880,1260,1640]) {
    pieces.push(bar(steel,span,18,10,0,place(center,y,156),{ ...inside, group: "rails" }));
  }
  return pieces;
}

function cabinet(key: string, shell: Material, open: boolean): Piece[] {
  const { width, half } = layout(key);
  const vent = width-250;
  const pieces: Piece[] = [
    seatedBox(bar(shell,width,1752,206,0,place(0,954,-275),hidden),"+z","-z","-y"),
    sheet(shell,roundRect(width,1752,0),place(0,954,-378,0,180),{ weight: 1.8,lift:0 }),
    rim(steel,width-104,1190,6,place(0,1150,-381)),
    rim(steel,width-140,324,6,place(0,289,-381)),
    rim(steel,vent,224,4.5,place(0,289,-381.75)),
    bar(dark,width-42,42,540,0,place(0,57,-98),frame),
    seatedBox(bar(shell,width-70,40,389,0,place(0,98,22.5),frame),"-y"),
    bar(shell,width-70,40,389,0,place(0,1810,22.5),frame),
    sheet(steel,roundRect(width-140,324,0),place(0,289,-384,0,180),{...frame,holes:[roundRect(vent,224,0)],lift:0}),
    sheet(dark,roundRect(vent,224,0),place(0,289,-379.5,0,180),{...frame,lift:0}),
    sheet(steel,roundRect(width-104,1190,0),place(0,1150,-384,0,180),{
      ...frame,lift:0,holes:sides.flatMap(side=>[-520,520].map(y=>circle(4,8,side*(half-75),y))),
    }),
    ...stockBays(key,open),
    ...wire(key),
  ];
  for (const side of sides) {
    pieces.push(seatedBox(bar(shell,35,1752,side<0 ? 386 : 389,0,place(side*(half-17.5),954,side<0 ? 21 : 22.5),frame),"-y"));
    pieces.push(sheet(dark,roundRect(3,1660,0),place(side*(half-0.08),954,-150,0,side*90),{...hidden,lift:0}));
    for (const y of [630,1670]) {
      pieces.push(sheet(dark,circle(4,8),place(side*(half-75),y,-384,0,180),{...hidden,lift:0}));
    }
    for (const z of [-321,280]) {
      pieces.push(bar(dark,50,36,50,0,place(side*(half-85),18,z),frame));
    }
    pieces.push(seatedBox(bar(steel,23,42,138,0,place(side*(half-85),57,236),frame),"+y","-y"));
  }
  for (let n=0;n<11;n++) {
    pieces.push(sheet(steel,roundRect(vent,7,0),place(0,190+n*20,-382.5,0,180),hidden));
    if (n%2 === 0) pieces.push(sheet(steel, roundRect(vent,7,0),place(0,190+n*20,-383,0,180),{group:"grille",only:"drawing",weight:0}));
  }
  for (const x of [-vent/4,vent/4]) {
    pieces.push(seatedRod(rod(dark,92,1,place(x,289,-380,-90),hidden,16)));
    for (let n=0;n<5;n++) {
      const blade: Point[] = [[18,-7],[84,-18],[45,16]];
      pieces.push(sheet(steel,blade,place(x,289,-381.5,0,180,72*n),{...hidden,group:"blades",lift:0}));
    }
    pieces.push(seatedRod(rod(steel,23,4,place(x,289,-381.5,-90),{only:"mesh"})));
  }
  for (const y of hingeHeights) {
    pieces.push(rod(steel,5,80,place(5-half,y,221),{},12));
    pieces.push(seatedBox(bar(steel,20,76,33,0,place(10-half,y,204.5),hidden),"-x"));
  }
  return pieces;
}

function payment(offset: number): Piece[] {
  const digits = displayText("drink-digits","000",24);
  const recess = (x: number, y: number, w: number, h: number, z: number, deep: number): Piece[] => {
    const wall = (depth: number) => [...roundRect(w,h,0),[w/2,-h/2] as Point].map(([a,b]): [number,number,number] => [a,b,depth]);
    return [
      sheet("hole",roundRect(w,h,0),place(x,y,z-deep),{...hidden,lift:0}),
      solid(dark,surface([wall(0),wall(-deep)]),place(x,y,z),hidden),
    ];
  };
  const slot = (x: number, y: number, w: number, h: number, opening: number): Piece[] => [
    sheet(steel,roundRect(w,h,3,1),place(x,y,377),{...frame,lift:0,holes:[roundRect(opening,6,0)]}),
    ...recess(x,y,opening,6,377,13),
    ...sides.map(side => seatedBox(bar(steel,4,h-6,6,0,place(x+side*(w/2-2),y,374),hidden),"-z")),
  ];
  const cut = (x: number,y: number,w: number,h: number): Point[] =>
    roundRect(w,h,0).map(([a,b]) => [a+x-393,b+y-649]);
  const pull = roundRect(49,177,3,1);
  const edge = (depth: number) => [...pull,pull[0]].map(([x,y]): [number,number,number] => [x,y,depth]);
  const parts: Piece[] = [
    sheet(dark,roundRect(242,382,0),place(393,649,371),{ ...frame,lift:0,holes:[cut(330,706,35,6),cut(393,622,144,6),cut(427,482,84,48)] }),
    ...sides.map(side => rim(dark,4,382,11,place(393+side*119,649,365.5))),
    ...sides.map(side => rim(dark,234,4,11,place(393,649+side*189,365.5))),
    seatedBox(bar("hole",134,52,4,0,place(366,790,373),frame),"-z"),
    { ...digits, at: place(366,790,375.06) },
    ...slot(330,706,62,65,35),
    ...slot(393,622,173,47,144),
    seatedBox(bar("hole",25,76,1,0,place(462,705,371.5),frame),"-z"),
    seatedBox(bar(steel,44,12,27,2,place(462,719,378,-90), {
      press: { names: [RETURN.name], travel: RETURN.travel },
    },1),"+y"),
    seatedBox(bar(pale,98,88,9,0,place(325,539,375.5),frame),"-z"),
    seatedBox(bar("drink-cold",56,6,1,0,place(325,567,380.5),{ tint: true }),"-z"),
    sheet(steel,roundRect(102,72,4,1),place(427,482,377),{...frame,holes:[roundRect(84,48,0)],lift:0}),
    ...recess(427,482,84,48,377,16),
    seatedBox(bar(steel,102,10,23,0,place(427,453,372.5),frame),"+y"),
    seatedBox(bar(steel,102,8,6,0,place(427,514,374),hidden),"-z"),
    sheet(dark,pull,place(555,642,363),{ ...frame,lift:0 }),
    solid(dark,surface([edge(-3),edge(0)]),place(555,642,363),hidden),
    ...sides.map(side => seatedBox(bar(steel,24,17,14,0,place(555,650+side*57,370),frame),"-z")),
    bar(steel,24,120,7,3,place(555,650,380.5),frame,1),
    seatedRod(rod(steel,14,8,place(554,500,364,-90),{},16),"top"),
    seatedBox(bar("hole",4,17,1,0,place(554,500,368.5),frame),"-z"),
    // Fittings carried by the service side of the door.
    bar(steel,202,302,23,0,place(393,657,207.5),hidden),
    seatedBox(bar(dark,146,84,16,0,place(393,647,188),hidden),"+z"),
    seatedBox(bar(dark,84,112,16,0,place(348,768,188),hidden),"+z"),
    bar(steel,70,54,22,0,place(554,500,208),hidden),
    seatedBox(bar(dark,32,17,20,0,place(578,500,187),hidden),"+z"),
  ];
  return moveAll(place(offset,0,0),parts);
}

function chute(center: number, mouth: number): Piece[] {
  return [
    seatedBox(bar("hole",mouth+10,64,5,0,place(center,CHUTE_FLOOR+32,222),frame),"-y"),
    bar(dark,mouth+26,10,146,0,place(center,CHUTE_FLOOR-5,294),hidden),
    ...sides.map(side => bar(dark,12,206,142,0,place(center+side*(mouth/2+2),260,296),hidden)),
    seatedBox(bar(steel,mouth+10,51,20,0,place(center,173.5,362),frame),"+y"),
    bar(dark,mouth+16,6,142,0,place(center,366,296),hidden),
    ...sides.map(side => rod(steel,10,14,place(center+side*(mouth/2+4),360,366,0,0,90),hidden)),
  ];
}

function front(key: string, shell: Material): Piece[] {
  const { width, half, window, center, height, offset, mouth, chute: x } = layout(key);
  const dotsPerRow = Math.floor((width-250)/20);
  const opening = (w: number, h: number, x: number, y: number): Point[] =>
    roundRect(w,h,10,2).map(([a,b]) => [a+x,b+y-955]);
  const intake = roundRect(width-222,38,0);
  const holes = [opening(window,height,0,center),opening(mouth,170,x,276),intake.map(([a,b]): Point => [a,b+118-955])];
  const skin = roundRect(width,1750,12,2);
  return [
    sheet(shell,skin,place(0,955,360),{ holes, weight: 1.6,lift:0 }),
    sheet(steel,skin,place(0,955,219,0,180),{ holes: [opening(mouth-10,94,-x,275)], only: "mesh",lift:0 }),
    ...sides.map(side => rim(shell,42,1742,141,place(side*(half-21),955,289.5),{ ...frame,only: "mesh",group: "edge" })),
    ...[97,1808].map(y => rim(shell,width-84,34,141,place(0,y,289.5),{ ...frame,only: "mesh",group: "edge" })),
    rim(shell,width-84,43,141,place(0,center-height/2-23,289.5)),
    ...payment(offset), ...chute(x,mouth),
    ...hingeHeights.map(y => seatedBox(bar(steel,20,48,20,0,place(20-half,y,229),hidden),"-z")),
    // The intake is set into the lower face.
    sheet(dark,intake,place(0,118,360),{...frame,lift:0}),
    dots(steel,3,[-8,4].map(y => Array.from({length: dotsPerRow},(_,i): Point => [20*i-10*(dotsPerRow-1),y])),place(0,118,360.06),{only:"mesh",seg:4}),
  ];
}

function machine(key: string, shell: Material): Making {
  return (_lay, state?: DeviceState) => {
    const { pieces, instances } = display(key,state);
    const { mouth, chute: x, print, width } = layout(key);
    const door = doorOf(key,"door",state,{
      pieces: [...front(key,shell),...pieces],
      prints: [{ id: "front", at: [print.x,631,361], turn: [0,0,0], w: print.width, h: 340 }],
    });
    if (door.open > 0) {
      const inside = sheet(steel,roundRect(width-88,786,6,2),place(0,473,218,0,180),{
        only: "drawing", holes: [roundRect(mouth-10,94,10,2).map(([a,b]): Point => [a-x,b-198])],
      });
      door.pieces = [...door.pieces, inside];
    }
    const flap = doorOf(key,"flap",state,{
      pieces: [
        bar(dark,mouth-4,158,9,0,place(x,281,366),frame),
        seatedBox(bar(steel,mouth-151,20,5,0,place(x,219,373),frame),"-z"),
        rod(steel,6,mouth+8,place(x,360,366,0,0,90),{only:"mesh"}),
      ],
    });
    return {
      pieces: cabinet(key,shell,door.open > 0), compactNormals: true,
      doors: [{ ...door, instances, pressed: state?.live || state?.pressed ? state.pressed ?? [] : undefined },{ ...flap, on: door, hingeOnCarrier: true }],
    };
  };
}

export const DRINK_GADGETS: Record<string, Making> = {
  [MACHINES[0]]: machine(MACHINES[0],"drink-red"),
  [MACHINES[1]]: machine(MACHINES[1],"drink-white"),
  [MACHINES[2]]: machine(MACHINES[2],"drink-blue"),
  [MACHINES[3]]: machine(MACHINES[3],"drink-red"),
  [MACHINES[4]]: machine(MACHINES[4],"drink-white"),
  [MACHINES[5]]: machine(MACHINES[5],"drink-blue"),
  ...Object.fromEntries(DRINKS.map(key => [key, () => drink(key)])),
};
