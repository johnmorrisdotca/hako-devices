import type { Point } from "../solid.ts";
import type { Candybar, Cap, Sign } from "./candybar.ts";
import type { Says } from "./phone-parts.ts";

const blue = "calc-print-sky";
const metal = "player-plate";
const keys = "case-ink";
const stroke = (lines: Point[][], ink?: Says["ink"]): Says => ({ lines, thick: 0.26, ink });
export const pencil = stroke([[[-1.2,-0.5],[0.6,1.3],[1.3,0.6],[-0.5,-1.2],[-1.4,-1.4],[-1.2,-0.5],[-0.5,-1.2]]]);
export const music = stroke([[[-0.7,-0.65],[-0.7,0.85],[1,1.2],[1,-0.42]], [[-0.7,-0.65],[-1.4,-0.65],[-1.25,-1.15],[-0.7,-0.95],[-0.7,-0.65]], [[1,-0.42],[0.35,-0.42],[0.5,-0.9],[1,-0.8],[1,-0.42]]]);
export const menu = stroke([[[-1.1,0.2],[-1,1.1],[-0.1,1.1],[-0.4,0.5],[0,0],[-0.7,0],[-1.1,0.2]], [[1.1,-0.2],[1,-1.1],[0.1,-1.1],[0.4,-0.5],[0,0],[0.7,0],[1.1,-0.2]]]);
const tick = (x: number, y: number): Says => ({ lines: [[[-0.85,0],[0.85,0]]], at: [x,y], turn: x ? 90 : 0, thick: 0.34 });
const control = (x: number, y: number, w: number, h: number, sign: Sign, r = 0.16): Cap => ({ at: [x,y,w,h], sign, r, high: 0.85 });
const side = (x: number, y: number, icon: Says, h = 10.8): Cap => ({ at: [x,y,4.6,h], r: 0.13, says: [icon], high: 0.8 });
const pad = (y: number, size: number, dark: boolean): Candybar["nav"] => ({
  kind: "pad", at: [0,y,size,size], r: 0.32, mat: dark ? "case-black" : metal, mid: dark ? "player-silver-shade" : "player-mirror",
  ink: dark ? "calc-print-sky" : "plastic-char", marks: [tick(0,4.7),tick(0,-4.7),tick(-4.7,0),tick(4.7,0)],
});
const ports = [[-13,0,3.6],[2,0,20,3.2,14]] as const;
const sides = [["right","volume-up",28,7.5],["right","volume-down",36.5,7.5],["right","gallery",74,7.4],["right","camera",92,11]] as const;

const n70: Candybar = {
  size: [53,21.8,108.8], from: [0,0,108.8,53],
  half: [[0,0],[15,0.3],[21,1.1],[24,3.4],[25.6,7],[26.3,18],[26.5,62],[26.1,95],[25.2,102],[23,105.4],[17,107.5],[8,108.5],[0,108.8]],
  shell: "plastic-black", rear: "phone-navy", cap: "plastic-gloss", ink: "calc-print-sky",
  mould: { rise: 1.36, back: 1.8, shoulder: 0.36, well: 0.13, ports },
  coarse: 1.55, round: [1.75,2.5],
  plates: [
    ["case-black", [[0,11.7],[18,11.8],[22.5,12.3],[23.8,14.5],[24,44],[23.3,95],[21,101],[14,104],[0,105.2]], 0.34],
    ["plastic-gloss", [[0,14.2],[17.5,14.3],[19.7,15.3],[20.2,17.5],[20.2,49.6],[19.5,52],[17,52.8],[0,53.1]], 0.57],
  ],
  lcd: [-18.2,16,18.2,51.2,1.35], screen: "lit",
  holes: [[-4.3,4.6,4.3,6.2,0.74],[-18.6,3.2,-16.3,5.5,0.64]],
  nav: pad(61.3,13.6,true),
  keys: {
    "soft-left": control(-13.7,58.1,11.8,5.3,"dash",0.35), "soft-right": control(13.7,58.1,11.8,5.3,"dash",0.35),
    send: { ...control(-13.7,64.2,11.8,5.3,"send"), ink: blue }, end: { ...control(13.7,64.2,11.8,5.3,"end"), ink: "clamshell-indigo" },
    menu: side(-19.6,76,menu,14), edit: side(-19.6,92.5,pencil,14), music: side(19.6,76,music,14),
    c: { at: [19.6,92.5,4.6,14], r: 0.13, high: 0.8, word: "C" },
  },
  numbers: { x: [-10.8,0,10.8], y: [71.4,79.8,88.2,96.6], w: 9.8, h: 7.3, r: 0.13, drop: -0.4, lean: -4, print: 2.55, fine: true, high: 0.85 },
  power: [-10,5.2], sides: [["right","camera",64,7.4]],
};

const n73: Candybar = {
  size: [49,19,110], from: [0,0,110,49],
  half: [[0,0],[17,0.25],[21,1.2],[23.6,3.9],[24.5,9],[24.5,98],[24.1,104],[22.7,107],[19,109],[13,109.8],[0,110]],
  shell: "console-cream", rear: "plastic-char", cap: "console-silver", ink: keys,
  mould: { rise: 1.65, back: 1.7, shoulder: 0.35, well: 0.13, ports },
  coarse: 1.55, round: [1.9,2.9],
  plates: [
    ["player-silver", [[0,65],[17.5,65.1],[20.6,66],[21.9,69],[22,97],[21,102.5],[18,105],[12,106.1],[0,106.4]], 0.32],
    ["console-cream", [[0,66],[16.4,66.1],[19.3,66.8],[20.9,69.5],[21,97],[20,101.7],[17,104],[10,105],[0,105.2]], 0.52],
  ],
  lcd: [-18.7,11.4,18.7,60.5,1.3], screen: "lit",
  holes: [[-3,4.8,4.6,6.4,0.7],[7.2,4.5,9.4,6.7,0.68]],
  nav: pad(74,12.8,false),
  keys: {
    "soft-left": control(-13.2,71,11.8,5.3,"dash",0.32), "soft-right": control(13.2,71,11.8,5.3,"dash",0.32),
    send: control(-13.2,77,11.8,5.3,"send",0.32), end: control(13.2,77,11.8,5.3,"end",0.32),
    menu: side(-17.5,86.6,menu), edit: side(-17.5,98.4,pencil), music: side(17.5,86.6,music),
    c: { ...side(17.5,98.4,pencil), says: [{ word: "C", high: 2.1 }] },
  },
  numbers: { x: [-9.5,0,9.5], y: [83.6,89.5,95.4,101.3], w: 8.8, h: 5.25, r: 0.11, print: 2.2, fine: true, high: 0.83, mat: "console-cream" },
  power: [-9,5.8], sides,
};

const n82: Candybar = {
  size: [50.2,17.3,112], from: [0,0,112,50.2],
  half: [[0,0],[16,0.1],[21,0.9],[23.7,3.3],[25,7.5],[25.1,19],[25.1,95],[24.9,104],[23.4,108.5],[19.9,111],[14,111.8],[0,112]],
  shell: "player-brass", rear: "plate-gold", cap: "console-gold", ink: "case-ink",
  mould: { rise: 1.45, back: 1.35, shoulder: 0.33, well: 0.14, ports: [[-10,0,3.6],[3,0,8.8,2.6]] },
  coarse: 1.6, round: [1.75,2.5],
  plates: [
    ["plate-gold", [[0,1.3],[16,1.5],[20.2,2.4],[22.7,5],[23.3,10],[23.3,101],[22.8,106],[19,109],[12,109.8],[0,110]], 0.34],
    ["player-gunmetal", [[0,10.5],[17.9,10.5],[19.9,11.4],[20.3,13],[20.3,60.5],[19.5,62.9],[17.9,63.4],[0,63.4]], 0.58],
  ],
  lcd: [-18.9,11.7,18.9,62,0.8], screen: "lit",
  holes: [[-3.7,6.5,3.7,8.1,0.73],[-15.7,5.3,-13.5,7.5,0.6]],
  nav: { ...pad(78.4,14.2,false), kind: "pad", at: [0,78.4,14.2,14.2], mat: "player-brass", mid: "plate-gold", marks: [] },
  keys: {
    "soft-left": control(-13.1,74.7,10.4,6.2,"dash"), "soft-right": control(13.1,74.7,10.4,6.2,"dash"),
    send: { poly: [[-22.5,69.5],[-19.1,72.1],[-19.1,85],[-22.5,87.2]], sign: "send", r: 0.16, mat: metal },
    end: { poly: [[22.5,69.5],[19.1,72.1],[19.1,85],[22.5,87.2]], sign: "end", r: 0.16, mat: metal },
    menu: { at: [-13.1,81.3,10.5,5.8], r: 0.15, says: [menu] },
    music: { at: [13.1,79.7,6.7,2.6], r: 0.36, says: [music], mat: "player-brass" },
    c: { at: [13.1,83.5,9.6,3.3], r: 0.18, word: "C" },
  },
  numbers: { x: [-13.4,0,13.4], y: [89.9,95.2,100.5,105.8], w: 7.8, h: 3.2, r: 0.29, mat: "player-brass", ink: "calc-print-white", print: 1.8, fine: true, high: 0.96 },
  power: [10,5.5], sides,
};

export const CAMERA_BARS: Readonly<Record<string, Candybar>> = {
  "nokia-n70": n70, "nokia-n73": n73, "nokia-n82": n82,
};
