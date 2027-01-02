import { CHOICES, DEFAULT_DESIGNS, type Design, DRINK_PLACES, DRINK_PLUGS, type Drink, SHELVES, SIZES } from "../../drinks.ts";
import type { DeviceState } from "../../moving.ts";
import type { DoorInstance } from "../door-instances.ts";
import type { Material } from "../kit.ts";
import { seated } from "../placing.ts";
import { bar, dots, moveAll, type Piece, place, type Point, roundRect, sheet, type Solid } from "../solid.ts";
import { stuck } from "../sticker.ts";
import { drink } from "./drink-bottles.ts";
import { displayText } from "./drink-labels.ts";

const trim = "drink-trim";
const steel = "drink-steel";
const white = "drink-light";
const draw = { only: "drawing", tint: true, inner: 0.25, weight: 0.35 } as const;

function sampleDrawing(key: Drink, art: readonly Solid[]): Solid[] {
  const [d,h] = SIZES[key];
  const r = d / 2;
  const bottle = key !== "drink-can-250" && key !== "drink-can-350";
  const shape: Point[] = bottle
    ? [[-r,0],[r,0],[r,h-58],[16,h-30],[16,h],[-16,h],[-16,h-30],[-r,h-58]]
    : [[-r,0],[r,0],[r,h-5],[r-3,h],[-r+3,h],[-r,h-5]];
  const label = art.find(piece => piece.sticker);
  const body = art[0].mat;
  const face = label?.mat ?? body;
  const pieces = [sheet(body, shape, place(), { ...draw, group: body, weight: 0.25 })];
  if (label) pieces.push(sheet(face, roundRect(d, Math.min(88,h*0.57), 0), place(0,label.at.elements[13],r), {
    ...draw, colour: label.colour, group: face,
  }));
  if (bottle) pieces.push(sheet(art[body === steel ? 1 : 2].mat, roundRect(32,18,0), place(0,h-9,16), {
    ...draw, group: `cap-${key}`, weight: 0,
  }));

  return pieces;
}

function plate(price: number): Solid[] {
  const digits = displayText(trim, String(price), 12);
  return [
    bar(white, 92, 39, 5, 2, place(), {}, 1),
    bar(trim, 44, 23, 2, 1, place(19,0,4.25), {}, 1),
    { ...digits, at: place(-23,-2,3.1) },
  ];
}

function lamp(kind: string): Solid[] {
  const mat = (`drink-${kind}`) as Material;
  const parts = [bar(mat, 35, 10, 2, 1, place(), {}, 1)];
  if (kind === "sold-out") {
    const text = displayText(white,"売切",8);
    parts.push({ ...text, at: place(0,0,1.6) });
  }
  return parts;
}

export function display(key: string, state?: DeviceState) {
  const pieces: Piece[] = [
    bar("drink-wall", 1100, 854, 9, 0, place(0,1337,225), { tint: true, weight: 0.6 }),
    bar("drink-strip", 1080, 13, 34, 0, place(0,1750,318), { tint: true }),
  ];
  const instances: DoorInstance[] = [];
  const stock = new Map<Design, Solid[]>();
  function fill(name: string, item: string, button?: string, design?: Design) {
    if (item === "none" || !Object.hasOwn(DRINK_PLUGS,item)) return;
    const kind = item as Drink;
    const slot = DRINK_PLACES[key][name];
    const at = seated(slot, DRINK_PLUGS[item]);
    const face = design ?? DEFAULT_DESIGNS[kind];
    let parts = stock.get(face);
    if (!parts) {
      parts = stuck(drink(kind,true,face), state).pieces as Solid[];
      stock.set(face, parts);
    }
    const body = parts.filter(piece => !piece.sticker);
    const label = parts.filter(piece => piece.sticker);
    const prefix = button ? "" : "lying-";
    instances.push({ name, shape: prefix + kind, at, pieces: body, extras: { key: kind, place: name, ...(button ? { button } : {}) } });
    if (label.length) instances.push({ name: `label-${name}`, shape: prefix + face, at, pieces: label });
    pieces.push(...moveAll(at, sampleDrawing(kind,parts)));
  }
  for (const y of SHELVES) {
    pieces.push(
      bar(steel, 1094, 6, 122, 0, place(0,y-4,292), { plain: true, weight: 0.5 }),
      bar(trim, 1096, 44, 32, 0, place(0,y-24,352), { plain: true }),
      sheet(white, roundRect(1040,38,0),place(0,y-23,370),{ ...draw, group: "price-strip" }),
      sheet("drink-glass", roundRect(1096, y === 1500 ? 258 : 224, 0), place(0,y+(y === 1500 ? 129 : 112),354), { only: "mesh" }),
    );
  }
  const buttons: Point[][] = SHELVES.map(() => []);
  for (const [index, choice] of CHOICES.entries()) {
    const { button, price, travel, lamp: kind, place: slot, pressAt } = choice;
    const [x] = choice.at;
    const [,y] = pressAt;
    const item = state?.with?.[slot] ?? choice.drink;
    fill(slot,item,button,item === choice.drink ? choice.design : undefined);
    const label = place(x,y,370);
    const light = place(x-23,y+11,374.1);
    const cap = place(...pressAt);
    buttons[Math.floor(index / 10)].push([pressAt[0], y]);
    const press = { names: [button], travel };
    instances.push(
      { name: `price-${button}`, shape: `price-${price}`, at: label, pieces: plate(price) },
      { name: `lamp-${button}`, shape: kind, at: light, pieces: lamp(kind) },
      { name: button, shape: "button", at: cap, pieces: [bar(steel,38,17,7,2,place(),{press},1)], extras: { place: slot, travel } },
    );
    pieces.push(sheet((`drink-${kind}`) as Material, roundRect(35,10,0), light, { ...draw, group: kind, weight: 0 }));
  }
  pieces.push(dots(steel, 9, buttons, place(0,0,382), { only: "drawing" }));
  fill("chute",state?.with?.chute ?? "none");
  return { pieces, instances };
}
