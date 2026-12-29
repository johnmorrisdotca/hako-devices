import type { DeviceState } from "../../moving.ts";
import { type Doored, type Door, doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { bar, circle, facing, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import { faceOf, rearOf } from "./bar-shell.ts";
import { strokes } from "./calculator-parts.ts";
import { type Candybar, candybar } from "./candybar.ts";
import { curved, mirrored, oval } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";

const metal = "player-plate";
const dark = "case-black";
const black = "black-glass";
const fine = { only: "mesh" } as const;
const rect = (w: number, h: number, radius: number, x = 0, y = 0): Point[] =>
  roundRect(w,h,radius,3).map(([a,b]): Point => [a+x,b+y]);

function lens(x: number, y: number, z: number, r: number, front = false): Piece[] {
  const at = (d: number) => front ? place(x,y,z+d) : facing.back(x,y,z-d);
  return [
    stud(black,r,0.38,0.15,at(0),{ weight: 0.45 },18),
    stud("lens-grey",r*0.68,0.12,0.05,at(0.37),fine,16),
    stud(black,r*0.46,0.12,0.05,at(0.48),fine,14),
    sheet("player-mirror",circle(r*0.14,8),at(0.59),fine),
  ];
}

function frontCamera(key: string, row: Candybar): Piece[] {
  const n70 = key === "nokia-n70";
  const n82 = key === "nokia-n82";
  const x = n70 ? 14.6 : n82 ? -8.5 : 14.2;
  const y = row.size[2] - (n70 ? 6.9 : 6.1);
  const z = faceOf(row) + (n82 ? 0.34 : 0);
  const width = n70 ? 10 : n82 ? 4.6 : 6.8;
  const height = n70 ? 8.2 : n82 ? 4.4 : 5.6;
  const mouth = rect(width-1.6,height-1.6,1.05);
  return [
    body(n82 ? dark : metal,rect(width,height,1.65),-0.15,n70 ? 1.05 : 0.55,
      { front: 0.34, holes: [mouth], steps: 2 },place(x,y,z),{ weight: 0.5 }),
    sheet(black,mouth,place(x,y,z+0.04),{ lift: 0, weight: 0.35 }),
    ...lens(x,y,z+0.05,n70 ? 2.35 : 1.33,true),
  ];
}

function rearSlide(key: string, row: Candybar, state?: DeviceState): Doored {
  const n70 = key === "nokia-n70";
  const z = rearOf(row);
  const y = n70 ? 81 : 82;
  const w = n70 ? 23.1 : 21.2;
  const travel = n70 ? 24 : 21;
  const end = (n70 ? 69.6 : 71.2) + travel;
  const rim = curved(mirrored([[0,3.5],[11,4.2],[w-2,6.3],[w,8.6],[w,end-travel-1.5],[w-2,end-travel+0.1],[10,end-travel-0.7],[0,end-travel-1]]),14,0.09);
  const cover = body(n70 ? "player-silver" : "plastic-char",rim,0.2,1.7,
    { back: 0.3, front: 0.66, steps: 2 },facing.back(0,travel,z),{ weight: 0.75 });
  const plate = n70 ? circle(10.2,28) : rect(23,17,4.4,2);
  const light = n70 ? 11.5 : 9;
  const glass = rect(10,10,2.4);
  const flash = rect(6.8,6,1.3,light);
  const pieces: Piece[] = [
    ...candybar(row).pieces, ...frontCamera(key,row),
    body(metal,plate,0,0.63,{ front: 0.27, holes: [glass], steps: 2 },facing.back(0,y,z),{ weight: 0.6 }),
    body(metal,rect(8,7.4,1.7,light),0,0.64,{ front: 0.27, holes: [flash], steps: 2 },facing.back(0,y,z),{ weight: 0.5 }),
    sheet("pale-glass",flash,facing.back(0,y,z-0.33),{ lift: 0 }),
    sheet(black,glass,facing.back(0,y,z-0.12),{ lift: 0 }),
    ...lens(0,y,z-0.14,4.2),
  ];
  const doors: Door[] = [];
  if (opens(state,"cover")) {
    for (const x of [-w+1.3,w-1.3]) pieces.push(bar(dark,1.25,end-10,0.36,0.17,place(x,end/2,z-0.14),fine));
    doors.push({ ...doorOf(key,"cover",state,{ pieces: [cover] }), behind: true });
  } else pieces.push(cover);
  return { pieces, doors };
}

function shutter(key: string, row: Candybar, state?: DeviceState): Doored {
  const z = rearOf(row);
  const y = 83.5;
  const window = rect(11.5,10.6,2.1);
  const flash = rect(5.6,13.4,1.4,10,0);
  const track = rect(3.5,15.2,1.6,0,13.2);
  const plate = rect(30,25,4,3,-2);
  const pieces: Piece[] = [
    ...candybar(row).pieces, ...frontCamera(key,row),
    body("player-brass",plate,0.91,1.3,{ front: 0.3, holes: [window,flash], steps: 2 },facing.back(0,y,z),{ weight: 0.7 }),
    sheet("pale-glass",flash,facing.back(0,y,z-1.06),{ lift: 0 }),
    sheet(dark,window,facing.back(0,y,z-0.02),{ lift: 0 }),
    ...lens(0,y,z-0.03,4.15),
    body("plate-gold",rect(15,15.7,2.6,0,13.3),0,0.9,{ front: 0.32, holes: [track], steps: 2 },facing.back(0,y,z),{ weight: 0.55 }),
    sheet("hole",track,facing.back(0,y,z-0.42),{ lift: 0 }),
    pushed("plate-gold",rect(4,9.4,1.7),0.56,0.26,facing.back(0,13,z),{ weight: 0.4 }),
  ];
  for (let i = 0; i < 8; i++) pieces.push(bar("player-silver",4.9,0.15,0.12,0.05,place(-10,y-5.3+i*1.48,z-1.07),fine,1));
  const moving = [
    pushed(dark,rect(12.2,11.3,2.2),0.29,0.13,facing.back(0,y,z-0.61),{ weight: 0.45 }),
    pushed("player-gunmetal",rect(3,4.2,0.85),1.12,0.26,facing.back(0,y+18.5,z-0.46),{ weight: 0.4 }),
  ];
  if (!opens(state,"shutter")) return { pieces: [...pieces,...moving] };
  return { pieces, doors: [{ ...doorOf(key,"shutter",state,{ pieces: moving }), behind: true }] };
}

function slidingPhone(key: string, row: Candybar, state?: DeviceState): Doored {
  const top: Candybar = {
    ...row, size: [32,19,74], from: [0,0,74,32],
    half: [[0,0],[12,0.2],[15,1.1],[16,3.6],[16,70.4],[15,73],[12,73.8],[0,74]],
    mould: { rise: 1.4, shoulder: 0.34 }, keys: {},
    lcd: [-10.4,25,10.4,65.5,1.7], screen: "lit",
    plates: [["case-black",[[0,21],[10.8,21.2],[12.6,23.8],[12.8,65],[11,68],[0,68.4]],0.38]],
    holes: [[-5.6,10,-4.5,11.1,0.5],[-2.2,10,-1.1,11.1,0.5],[1.1,10,2.2,11.1,0.5],[4.5,10,5.6,11.1,0.5]],
  };
  const lower: Candybar = { ...row, size: [32,19,41], from: [0,74,115,32] };
  const face = faceOf(row);
  const frame = (w: number,h: number,y: number): Piece => body("console-cream",rect(w,h,3.8),0,0.72,
    { front: 0.33, holes: [rect(w-3.2,h-3.2,2.4)], steps: 2 },place(0,y,face),{ weight: 0.55 });
  const pieces: Piece[] = [
    ...moveAll(place(0,41.1,0),candybar(top).pieces), frame(23,19,104),
    bar("case-ink",25,22,2.7,0.7,place(0,30.6,-6.5),{ weight: 0.45 }),
    ...lens(0,32,-7.85,3.4),
  ];
  const slide = [
    ...candybar(lower).pieces,
    body(dark,rect(31.6,40.4,2.4),-9.5,-8.63,{ back: 0.4, steps: 2 },place(0,20.4),{ weight: 0.65 }),
    ...[-14.6,14.6].map((x) => bar("plastic-gloss",2.4,37.8,3.9,0.6,place(x,20.5,-6.8),fine)),
    frame(18.6,29.2,20.5),
    body("hole",circle(7.3,24),0,0.21,{ holes: [circle(3.7,18)] },place(0,22.5,face),fine),
  ];
  const wheel = [
    body("player-silver",circle(7.24,28),0.18,1.18,{ front: 0.34, holes: [circle(3.72,18)], steps: 2 },place(0,22.5,face),{ weight: 0.55 }),
    body("plastic-char",circle(6.6,24),0.78,1.32,{ front: 0.23, holes: [circle(3.85,18)], steps: 2 },place(0,22.5,face),{ weight: 0.4 }),
    sheet("console-cream",circle(0.53,8),place(0,27.7,face+1.33),{ weight: 0.35 }),
  ];
  if (!opens(state,"slide") && !opens(state,"wheel")) return { pieces: [...pieces,...slide,...wheel] };
  const part = { ...doorOf(key,"slide",state,{ pieces: slide }), pressed: state?.pressed ?? [] };
  return { pieces, doors: [part,{ ...doorOf(key,"wheel",state,{ pieces: wheel }), on: part }] };
}

function cardPhone(key: string, row: Candybar, state?: DeviceState): Doored {
  const z = rearOf(row);
  const pieces: Piece[] = [
    ...candybar(row).pieces,
    body("console-buff",rect(65,48,4.3),0,0.94,{ front: 0.44, holes: [rect(55,36,2.4,0,-2)] },facing.back(0,34,z),{ weight: 0.65 }),
    pushed("player-gunmetal",rect(54,34.9,2),0.63,0.3,facing.back(0,32,z),{ weight: 0.5 }),
    pushed("player-silver-shade",rect(49,33.7,1.9),0.3,0.13,facing.back(1,32,z-0.61),fine),
    sheet("player-silver",rect(16,32.7,1.5),facing.back(16.8,32,z-0.89),fine),
    ...[-1,1].map((s) => sheet("hole",rect(4.6,1.8,0.76),facing.back(s*9,54,z-0.94),fine)),
    sheet("hole",rect(24.8,2.2,0.46),facing.bottom(0,0,-1.8),{ weight: 0.45 }),
  ];
  for (const x of [-40,40]) {
    pieces.push(pushed("console-buff",oval(0,0,15.1,21.4,24),1.18,0.54,facing.back(x,33,z),{ weight: 0.55 }));
  }
  for (const x of [-2.2,2.2]) pieces.push(sheet("hole",rect(3.3,1.1,0.48),facing.back(33+x,13,z-0.94),fine));
  const card = [
    pushed("rubber",rect(28.2,5.7,0.92,0,2.85),0.95,0.33,place(0,0.19,-4.6,90),{ weight: 0.45 }),
    bar("plastic-char",27,1.6,1.6,0.55,place(0,0,-4.6),fine),
  ];
  const cover = [pushed("console-buff",rect(64.5,47.5,4.3),0.55,0.25,facing.back(0,34,z-0.85),{ weight: 0.6 })];
  const doors: Door[] = [];
  for (const [name, part] of [["card",card],["cover",cover]] as const) {
    if (opens(state,name)) doors.push({ ...doorOf(key,name,state,{ pieces: part }), behind: name === "cover" });
    else pieces.push(...part);
  }
  return { pieces, doors };
}

function plainBack(key: string, row: Candybar): Doored {
  const [width,,height] = row.size;
  const rear = rearOf(row);
  const size = key === "nokia-1011" ? 178.8 : height;
  const pieces = [...candybar(row).pieces];
  const w = width - (key === "nokia-7600" ? 33 : key === "nokia-7610" ? 14 : key === "n-gage" ? 66 : 7);
  const h = size * (key === "n-gage" ? 0.62 : 0.72);
  const foot = key === "n-gage" ? 11 : key === "nokia-7600" ? 10 : key === "nokia-7610" ? 7 : 3.4;
  const panel = rect(w,h,Math.min(5,w*0.12));
  pieces.push(
    sheet("hole",panel,facing.back(0,h/2+foot,rear),fine),
    pushed(row.rear ?? row.shell,rect(w-0.65,h-0.65,Math.min(4.7,w*0.11)),0.52,0.24,facing.back(0,h/2+foot,rear),{ weight: 0.52 }),
  );
  if (key === "n-gage") {
    for (const x of [-48,48]) pieces.push(pushed("plastic-grey",oval(0,0,14,18,22),0.83,0.4,facing.back(x,33,rear),{ weight: 0.55 }));
  }
  if (key === "nokia-7610" || key === "nokia-7600") {
    const y = height - (key === "nokia-7610" ? 18 : 13);
    pieces.push(stud("player-silver",6.4,0.57,0.26,facing.back(0,y,rear),{ weight: 0.5 },22), ...lens(0,y,rear-0.57,4.2));
  }
  if (key === "nokia-1011" || key === "nokia-8250") {
    const z = faceOf(row) + (key === "nokia-1011" ? 0.43 : 0.45);
    const y = size - (key === "nokia-1011" ? 51.5 : 32.8);
    const ink: Material = key === "nokia-1011" ? "calc-print-azure" : "calc-print-white";
    pieces.push(strokes(ink,[[[-6,-3.6],[6,-3.6],[6,3.6],[-6,3.6],[-6,-3.6]],[[-6,3.6],[0,-0.9],[6,3.6]]],0.58,place(0,y,z),fine));
    for (const s of [-1,1]) for (let i = 0; i < 4; i++) {
      pieces.push(sheet(ink,rect(2.2,0.88,0.14),place(s*11,y-3.7+i*2.1,z),fine));
    }
  }
  return { pieces };
}

export function lateBar(key: string, row: Candybar, state?: DeviceState): Doored {
  switch (key) {
    case "nokia-n70":
    case "nokia-n73": return rearSlide(key,row,state);
    case "nokia-n82": return shutter(key,row,state);
    case "nokia-7280": return slidingPhone(key,row,state);
    case "n-gage-qd": return cardPhone(key,row,state);
    default: return plainBack(key,row);
  }
}
