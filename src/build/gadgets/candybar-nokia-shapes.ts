import type { Point } from "../solid.ts";
import type { Candybar, Cap } from "./candybar.ts";
import { menu, pencil } from "./candybar-nokia-camera.ts";
import { PHONE_SIGNS, type Says } from "./phone-parts.ts";

const silver = "player-plate";
const dark = "case-ink";
const blue = "calc-print-azure";
const split = (x: number, y: number, w: number, h: number, slant: number): Point[] => [
  [x-w/2,y-h/2+slant], [x+w/2,y-h/2-slant], [x+w/2,y+h/2-slant], [x-w/2,y+h/2+slant],
];

const fan: Candybar = {
  size: [53,19,109], from: [0,0,109,53],
  half: [[-23,1],[-17,0.2],[-5,0],[9,0.4],[16,2],[22,6],[25,12],[26.3,20],[26.5,42],[26.5,96],[26,104],[24,107.5],[19,108.7],[0,109],[-11,108],[-17,106],[-22,102],[-25,96],[-26.5,88],[-26.5,66],[-26.5,9],[-26,4]],
  shell: "plastic-black", rear: "plastic-char", cap: silver, ink: dark,
  mould: { rise: 1.45, back: 0.7, well: 0.12, shoulder: 0.34, ports: [[-12,0,4.1],[4,0,21.5,3.2,14]] },
  coarse: 1.6, round: [1.85,2.9],
  lcd: [-18.7,13,18.7,60.7,1.1], screen: "lit", holes: [[-4.8,5.5,4.8,7.2,0.8]],
  plates: [["case-black", [[-22.8,65.5],[21,65.4],[23.6,67.8],[23.6,101.5],[22.5,104.6],[19,105.6],[-6,105.4],[-14,103.7],[-20,100],[-23,94],[-23.4,72]], 0.31]],
  nav: { kind: "pad", at: [0,73.7,13.3,13.3], mat: "player-silver", mid: silver, marks: [], centre: { lines: [[[0,0],[0.28,0]]], thick: 0.36 } },
  keys: {
    send: { poly: split(-20.6,72,4.4,9,0.25), r: 0.18, sign: "send", mat: "player-silver-shade" },
    edit: { poly: split(-20.4,82.6,4.7,10.3,0.8), r: 0.14, says: [pencil], mat: "player-silver-shade" },
    "soft-left": { poly: [[-17.7,67.3],[-7.6,67.3],[-7.7,73.1],[-16,76.3]], r: 0.08, sign: "dash", ink: blue },
    menu: { poly: [[-15.6,77.3],[-8.3,74.5],[-6.7,79.1],[-12.6,83.5]], r: 0.09, says: [menu], ink: blue },
    "soft-right": { poly: split(11.9,69.7,8.5,4.6,0.45), r: 0.1, sign: "dash", ink: blue },
    c: { poly: split(11.9,75,8.5,4.5,0.45), r: 0.1, word: "C" },
    end: { poly: split(19.8,71.9,5.6,9.5,0.4), r: 0.15, sign: "end", mat: "player-silver-shade" },
  },
  numbers: {
    x: [-6,6,18], y: [82.8,89.2,95.6,102], w: 9.6, h: 5.4, high: 0.97, print: 2.25, fine: true,
    shapes: { each: [
      [[-11.5,84.8],[-6.1,80.7],[4.1,80.8],[2.8,85.4],[-5.3,86],[-9,85.8]],
      split(10.5,81,10.6,5.4,0.9), split(19.6,80.3,5.9,5.4,0.7),
      [[-15.7,89.5],[-11.3,85.8],[-6,87.3],[2.5,86.7],[0,92],[-8,92.2],[-12.6,91.4]],
      [[3.5,86.3],[15.7,84],[15,89.7],[1.1,91.7]], split(19.3,86.7,6.5,5.4,0.8),
      [[-18.9,94.1],[-15.4,90.6],[-10,93],[-0.6,93.4],[-3.8,98.3],[-12,97.9],[-16,96.5]],
      [[0.5,93],[14.8,90.9],[13.5,96.5],[-2.7,98.4]], split(18.6,93.2,7.8,5.4,0.85),
      [[-18,96.4],[-12,99.1],[-4.6,99.6],[-8.3,103.4],[-13.5,101.8],[-16.8,99.4]],
      [[-3.7,99.6],[13.4,97.8],[12.1,103.6],[-7.2,103.7]], [[14.4,97.6],[22.4,96.2],[22,103.2],[13.1,103.6]],
    ] },
    accents: { "3": ["player-silver-shade","calc-print-white"], "6": ["player-silver-shade","calc-print-white"] },
  },
  power: [-13,5.5],
};

function leafKey(name: string, x: number, y: number, turn: number, w: number): Cap {
  const letters = ["","", "abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"][Number(name)];
  const top: Says = name === "star" ? { lines: PHONE_SIGNS.star(2.4), thick: 0.45 } : { word: name === "hash" ? "#" : name, high: 2.6 };
  const lower: Says = name === "star" ? { lines: PHONE_SIGNS.plus(2.3) } : name === "hash" ? { lines: PHONE_SIGNS.shift(2.2) }
    : name === "1" ? { lines: PHONE_SIGNS.mail(2.4) } : name === "0" ? { lines: PHONE_SIGNS.space(2.4) } : { word: letters, high: 1.77 };
  return { at: [x,y,w,7.1], turn, r: 0.12, high: 0.9, says: [{ ...top, at: [0,1.4] }, { ...lower, at: [0,-1.65], thick: 0.24, only: "mesh" }] };
}

const leaf: Candybar = {
  size: [78,19,87], from: [0,0,87,78],
  half: [[-36.5,1.2],[-31,0.2],[-17,0],[0,0.6],[15,3.1],[26,8.2],[33,15],[37,24],[38.7,36],[39,53],[38.4,74],[37.5,81.8],[34,85.6],[28,86.8],[12,87],[0,86.4],[-15,84],[-26,79],[-33,72],[-37,63],[-38.7,50],[-39,30],[-38.6,10],[-38,4]],
  shell: "console-gold", rear: "console-buff", cap: "console-silver", ink: dark,
  mould: { rise: 1.56, back: 0.8, well: 0.14, shoulder: 0.38, ports: [[-6,0,3.7],[6,0,15,2.6,10]] },
  coarse: 1.6, round: [2.2,3.2],
  plates: [
    ["console-cream", [[-34.6,3.3],[-24,2.2],[-4,2.8],[13,5.5],[23,10],[29,17],[32,27],[33,41],[33,65],[31.8,74],[27,76],[8,77],[6,81],[0,82],[-6,81],[-8,76.4],[-22,72],[-29,65],[-33,55],[-35,40],[-35.6,13]], 0.33],
    ["console-lagoon", [[-28,12.5],[-19,10],[0,10.5],[16,13],[24,16],[29,24],[30,35],[30.5,56],[28,66],[22,71],[12,73.7],[8,74.4],[6,79],[0,80.5],[-6,79],[-8,74.4],[-20,71.4],[-26,66],[-29,54],[-30,34],[-29.6,17]], 0.54],
    ["console-cream", [[0,17.6],[14,18.4],[18.6,20],[19.4,23],[19.5,57],[18,61.8],[12,63],[0,63.4]], 0.66],
  ],
  lcd: [-16.2,21,16.2,60.6,1.2], screen: "lit",
  holes: [[-29,5,-27.8,6.2,0.58],[-26,5,-24.8,6.2,0.58],[-29,7.8,-27.8,9,0.58],[-26,7.8,-24.8,9,0.58]],
  nav: { kind: "pad", at: [0,73.4,11.3,11.8], r: 0.4, mat: "console-cream", marks: [], centre: { lines: [[[0,0],[0.35,0]]], thick: 0.56, ink: blue } },
  keys: {
    "1": leafKey("1",-24.1,20.1,15,7.9), "2": leafKey("2",-24.5,28.5,9,8.3),
    "3": leafKey("3",-24.8,36.9,3,8.2), "4": leafKey("4",-24.4,45.3,-6,8.2),
    "5": leafKey("5",-24,53.7,-12,7.6), star: leafKey("star",-22.6,61.6,-22,6.7),
    "6": leafKey("6",23.7,23.2,-14,5.4), "7": leafKey("7",24.6,31.4,-9,7.1),
    "8": leafKey("8",24.9,39.7,-4,8.1), "9": leafKey("9",25,48.1,6,8.4),
    "0": leafKey("0",24.6,56.6,13,8.4), hash: leafKey("hash",23,64.8,22,6.6),
    "soft-left": { poly: [[-14.8,64.2],[-1,64.4],[-1,66.5],[-6.1,68.9],[-12.1,68.2]], sign: "dash", ink: blue },
    "soft-right": { poly: [[14.8,64.2],[1,64.4],[1,66.5],[6.1,68.9],[12.1,68.2]], sign: "dash", ink: blue },
    send: { poly: [[-18.5,65.3],[-16.1,65.1],[-13.9,69],[-6.6,70.2],[-7,72.4],[-14.6,71.1],[-19.7,68]], sign: "send", says: [{ lines: [[[1,1.2],[-1,0],[-0.6,-1.2]]], thick: 0.65 }] },
    end: { poly: [[18.5,65.3],[16.1,65.1],[13.9,69],[6.6,70.2],[7,72.4],[14.6,71.1],[19.7,68]], sign: "end", says: [{ lines: [[[-1,1.2],[1,0],[0.6,-1.2]]], thick: 0.65 }] },
  },
  power: [-14,5.4],
};

const stick: Candybar = {
  size: [32,19,115], from: [0,0,115,32],
  half: [[0,74],[12,74.2],[15,75.1],[16,77.6],[16,110.8],[15.4,113.4],[13.5,114.6],[0,115]],
  shell: "plastic-gloss", rear: "case-black", cap: "console-cream", ink: blue,
  mould: { rise: 1.4, back: 4.5, well: 0.14, shoulder: 0.34, ports: [[-6,0,3.4],[3,0,9,2.3,6]] },
  round: [1.4,1.5], coarse: 1.5,
  keys: {
    "soft-left": { at: [-12,84.5,4,13.1], sign: "dash", r: 0.29, high: 0.84 },
    "soft-right": { at: [-12,100,4,13.1], sign: "dash", r: 0.29, high: 0.84 },
    send: { at: [12,84.5,4,13.1], sign: "send", r: 0.29, high: 0.84 },
    end: { at: [12,100,4,13.1], sign: "end", r: 0.29, high: 0.84 },
    navi: { at: [0,92.5,6.8,6.8], r: 0.5, mat: "player-mirror", high: 1.45 },
  },
};

export const SHAPED_BARS: Readonly<Record<string, Candybar>> = {
  "nokia-7610": fan, "nokia-7600": leaf, "nokia-7280": stick,
};
