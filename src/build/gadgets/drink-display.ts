import { CHUTE_FLOOR, DEFAULT_DESIGNS, DRINKS, PRICES, type Design, DRINK_PLACES, DRINK_PLUGS, type Drink, layout, SIZES } from "../../drinks.ts";
import { type DeviceState, openOf } from "../../moving.ts";
import type { DoorInstance } from "../door-instances.ts";
import type { Material } from "../kit.ts";
import { seated } from "../placing.ts";
import { bar, dots, moveAll, type Piece, place, type Point, roundRect, sheet, solid, surface, type Solid } from "../solid.ts";
import { stuck } from "../sticker.ts";
import { drink } from "./drink-bottles.ts";
import { seatedBox } from "./drink-fittings.ts";
import { displayText } from "./drink-labels.ts";

const trim = "drink-trim";
const steel = "drink-steel";
const white = "drink-light";
const draw = { only: "drawing", tint: true, inner: 0.25, weight: 0.35, plain: true } as const;

function sampleDrawing(key: Drink, art: readonly Solid[]): Solid[] {
  const [d,h] = SIZES[key];
  const r = d / 2;
  const bottle = key !== "drink-can-250" && key !== "drink-can-350";
  const top = key === "drink-aluminium-500" ? 19 : 16;
  const shoulder = key === "drink-pet-280" ? h-51 : h-59;
  const shape: Point[] = bottle
    ? [[-r,0],[r,0],[r,shoulder],[top,h-22],[top,h],[-top,h],[-top,h-22],[-r,shoulder]]
    : [[-r,0],[r,0],[r,h-5],[r-3,h],[-r+3,h],[-r,h-5]];
  const label = art.find(piece => piece.sticker);
  const body = art[0].mat;
  const face = label?.mat ?? body;
  const pieces = [sheet(body, shape, place(), { ...draw, group: body, weight: 0.25 })];
  if (label) pieces.push(sheet(face, roundRect(d, key === 'drink-pet-280' ? 56 : Math.min(88,h*0.57), 0), place(0,label.at.elements[13],r), {
    ...draw, colour: label.colour, group: face, weight: 0,
  }));
  if (bottle) pieces.push(sheet(art[body === steel ? 1 : 2].mat, roundRect(2*top,18,0), place(0,h-9,top), {
    ...draw, group: `cap-${key}`, weight: 0,
  }));

  return pieces;
}

function plate(price: number): Solid[] {
  const digits = displayText(trim, String(price), 12);
  const edge = (w: number, h: number, z: number) =>
    [...roundRect(w,h,0),[w/2,-h/2] as Point].map(([x,y]): [number,number,number] => [x,y,z]);
  return [
    seatedBox(bar(white, 92, 39, 4, 0, place(0,0,-0.5)),"-z"),
    sheet(trim, roundRect(46,25,0), place(19,0,5.5), { holes: [roundRect(40,19,0)], lift: 0 }),
    solid(trim,surface([edge(46,25,1.5),edge(46,25,5.5)]),place(19)),
    solid(trim,surface([edge(40,19,5.5),edge(40,19,1.5)]),place(19)),
    { ...digits, at: place(-23,-2,1.56) },
  ];
}

function lamp(kind: string): Solid[] {
  const mat = (`drink-${kind}`) as Material;
  const parts = [seatedBox(bar(mat, 35, 10, 2, 0, place()),"-z")];
  if (kind === "sold-out") {
    const text = displayText(white,"売切",8);
    parts.push({ ...text, at: place(0,0,1.06) });
  }
  return parts;
}

export function display(key: string, state?: DeviceState) {
  const { window, center, height, shelves, choices } = layout(key);
  const pieces: Piece[] = [
    seatedBox(bar("drink-wall", window, height, 10.5, 0, place(0,center,224.25), { tint: true, weight: 0.6 }),"-z"),
    bar("drink-strip", window-20, 13, 34, 0, place(0,1750,318), { tint: true }),
    ...[-1,1].map(side => seatedBox(bar(steel,10,47.5,34,0,place(side*(window/2-5),1767.25,318),{only:"mesh"}),side<0 ? "+x" : "-x","+y")),
  ];
  const instances: DoorInstance[] = [];
  const stock = new Map<Design, Solid[]>();
  function fill(name: string, item: string, button?: string, design?: Design) {
    if (item === "none" || !Object.hasOwn(DRINK_PLUGS,item)) return;
    const kind = item as Drink;
    const slot = DRINK_PLACES[key][name];
    const at = seated(slot, DRINK_PLUGS[item]);
    if (!button) {
      const rim = kind.startsWith("drink-pet") ? 0.35 : 0.3;
      at.elements[13] = CHUTE_FLOOR + SIZES[kind][0]/2 + rim;
    }
    const face = design ?? DEFAULT_DESIGNS[kind];
    let parts = stock.get(face);
    if (!parts) {
      parts = stuck(drink(kind,true,face), state).pieces as Solid[];
      stock.set(face, parts);
    }
    const body = parts.filter(piece => !piece.sticker);
    const label = parts.filter(piece => piece.sticker);
    instances.push({ name, shape: kind, at, pieces: body, extras: { key: kind, place: name, ...(button ? { button } : {}) } });
    if (label.length) instances.push({ name: `label-${name}`, shape: face, at, pieces: label });
    if (button || openOf(state,"flap")) pieces.push(...moveAll(at, sampleDrawing(kind,parts)));
  }
  for (const y of shelves) {
    pieces.push(
      seatedBox(bar(steel, window-6, 6, 124.5, 0, place(0,y-3,291.75), { only: "mesh" }),"-z","+z","-x","+x"),
      seatedBox(bar(trim, window-4, 44, 32, 0, place(0,y-22,352), { plain: true, group: "rail" }),"-x","+x","+y"),
      seatedBox(bar(trim, window, 4, 8, 0, place(0,y+2,354), { only: "mesh" }),"-y"),
      bar(trim, window, 4, 8, 0, place(0,y+(y === 1500 ? 262 : 224),354), { only: "mesh" }),
      sheet(white, roundRect(choices.length/shelves.length*104,38,0),place(0,y-23,370),{ ...draw, group: "price-strip" }),
      sheet("drink-glass", roundRect(window-4, y === 1500 ? 264 : 226, 0), place(0,y+(y === 1500 ? 132 : 113),354), { only: "mesh", lift: 0 }),
    );
  }
  for (const side of [-1,1]) {
    pieces.push(seatedBox(bar(trim, 6, height, 8, 0, place(side*window/2,center,354), { only: "mesh" }),side<0 ? "-x" : "+x"));
  }
  const buttons: Point[][] = [];
  const down: Point[][] = [];
  const lights = new Map<string,Point[][]>();
  for (const choice of choices) {
    const { button, travel, place: slot, pressAt } = choice;
    const [x] = choice.at;
    const [,y] = pressAt;
    const item = state?.with?.[slot] ?? choice.drink;
    const replacement = item !== choice.drink && item !== "none";
    const price = replacement ? PRICES[DRINKS.indexOf(item as Drink)] : choice.price;
    const kind = replacement ? "cold" : choice.lamp;
    fill(slot,item,button,replacement ? undefined : choice.design);
    const label = place(x,y,370);
    const light = place(x-23,y+11,372.5);
    const cap = place(...pressAt);
    if (state?.pressed?.includes(button)) down.push([[pressAt[0], y]]);
    else {
      const row = buttons.at(-1);
      if (row && row.at(-1)?.[0] === pressAt[0]-104 && row[0][1] === y) row.push([pressAt[0],y]);
      else buttons.push([[pressAt[0],y]]);
    }
    const press = { names: [button], travel };
    instances.push(
      { name: `price-${button}`, shape: `price-${price}`, at: label, pieces: plate(price) },
      { name: `lamp-${button}`, shape: kind, at: light, pieces: lamp(kind) },
      { name: button, shape: "button", at: cap, pieces: [bar(steel,38,17,7,2,place(),{press},1)], extras: { place: slot, travel } },
    );
    const rows = lights.get(kind) ?? [];
    const row = rows.at(-1);
    if (row && row.at(-1)?.[0] === x-127 && row[0][1] === y+11) row.push([x-23,y+11]);
    else rows.push([[x-23,y+11]]);
    lights.set(kind,rows);
  }
  for (const [kind,rows] of lights) {
    pieces.push(dots((`drink-${kind}`) as Material, 7, rows, place(0,0,373.5), { only: "drawing" }));
  }
  if (buttons.length) pieces.push(dots(steel, 9, buttons, place(0,0,381.5), { only: "drawing" }));
  if (down.length) pieces.push(dots(steel, 9, down, place(0,0,379), { only: "drawing" }));
  fill("chute",state?.with?.chute ?? "none");
  return { pieces, instances };
}
