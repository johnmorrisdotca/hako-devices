import { DEFAULT_DESIGNS, type Design, type Drink, SIZES } from "../../drinks.ts";
import type { Material, Vec3 } from "../kit.ts";
import { bar, circle, type Gadget, place, type Point, rod, roundRect, sheet, type Solid, turned, wire } from "../solid.ts";
import { label } from "./drink-labels.ts";

const steel = "drink-steel";
function can(r: number, h: number, segments: number, small: boolean): Solid[] {
  const rim = r - 3;
  const body: Point[] = [
    [r-4,0],[r-2,0.5],[r+0.3,5],[r,8],[r,h-10],[rim,h-4],[rim+0.8,h-3],
    [rim+0.8,h],[rim-1,h],[rim-2,h-2],[0,h-2],
  ];
  const pieces = [turned(steel, body, place(), {}, segments)];
  if (small) return pieces;
  const flat = place(0,h-1.8,0,-90);
  pieces.push(
    sheet("drink-trim", circle(9,20,0,12), flat, { tint: true }),
    sheet(steel, roundRect(13,25,5,3), place(0,h-1,1,-90), {
      holes: [circle(4.6,14,0,-6),circle(2.6,12,0,6)],
    }),
    rod(steel, 2.5, 1.2, place(0,h-0.7,-4)),
  );
  return pieces;
}

function cap(mat: Material, h: number, radius: number, segments: number, small: boolean): Solid[] {
  const pieces = [turned(mat, [[radius-0.7,h-18],[radius,h-17],[radius,h-2],[radius-1,h]], place(), {}, segments)];
  if (!small) {
    for (let i=0; i<32; i++) {
      const frame = place(0,h-9,0,0,i*360/32).multiply(place(0,0,radius));
      pieces.push(bar(mat,0.9,11,0.7,0,frame,{ only: "mesh" }));
    }
  }
  pieces.push(turned(mat, [[radius-0.6,h-22],[radius,h-21.5],[radius,h-19],[radius-0.6,h-19]], place(), {}, segments));
  return pieces;
}

function aluminium(h: number, segments: number, small: boolean): Solid[] {
  return [
    turned(steel, [[27,0],[32,2],[33.3,5],[33,7],[33,h-64],[31,h-56],[17,h-36],[17,h-17],[0,h-17]],place(),{},segments),
    ...cap("drink-navy",h,19,segments,small),
  ];
}

function pet(r: number, h: number, segments: number, small: boolean): Solid[] {
  const tall = h > 180;
  const shoulder = h - (tall ? 63 : 51);
  const profile: Point[] = [[r-6,0],[r-2,2],[r,8],[r,shoulder],[r-3,shoulder+11],[14,h-31],[14,h-17]];
  const liquid: Point[] = [[r-6,3],[r-2,8],[r-1.6,shoulder],[r-5,shoulder+11],[17,h-35]];
  const pieces = [
    turned("drink-pet", profile, place(), { weight: 1.1 }, segments),
    turned(tall ? "drink-water" : "drink-lemon", liquid, place(), { weight: 0.8, tint: true }, segments),
    ...cap(tall ? "drink-mint" : "drink-yellow",h,16,segments,small),
    turned("drink-edge", [[r-2.2,shoulder+11],[14.8,h-31],[14.8,h-23]],place(),{weight:0.7},segments),
    turned("drink-edge", [[14,h-30],[16,h-29],[16,h-27.5],[14,h-27]],place(),{},segments),
  ];
  const turns = small ? 24 : 64;
  const thread = Array.from({ length: turns + 1 }, (_, i): Vec3 => {
    const angle = 4 * Math.PI * i / turns;
    return [14.5 * Math.sin(angle), h-27 + i * 8 / turns, 14.5 * Math.cos(angle)];
  });
  pieces.push(wire("drink-edge",thread,0.7,{ only: "mesh" },turns,4));
  if (!small) {
    for (const y of [15,24,shoulder-6]) {
      pieces.push(turned("drink-pet", [[r,y-2],[r+0.35,y],[r,y+2]],place(),{weight:0.6},segments));
    }
  }
  return pieces;
}

export function drink(key: Drink, small = false, design: Design = DEFAULT_DESIGNS[key]): Gadget {
  const [diameter, h] = SIZES[key];
  const r = diameter / 2;
  const segments = small ? 20 : 56;
  const plastic = key.startsWith("drink-pet");
  const pieces = plastic ? pet(r,h,segments,small) : key === "drink-aluminium-500"
    ? aluminium(h,segments,small) : can(r,h,segments,small);
  const y = h * (plastic ? 0.42 : 0.45);
  const height = Math.min(88, h * 0.57);
  const art = label(design, r+0.04, height, segments);
  const plain = [{ ...art[0], mat: "ink-spare-1" as const }];
  return {
    pieces, compactNormals: true,
    sticker: { art: art.map(piece => ({ ...piece, at: place(0,y) })), plain: plain.map(piece => ({ ...piece, at: place(0,y) })) },
    prints: [{ id: "sticker", at: [0,y,r+0.1], turn: [0,0,0], w: r*1.2, h: height*0.8 }],
  };
}
