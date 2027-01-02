import { ExtrudeGeometry } from "three";
import { DEFAULT_DESIGNS, type Design, type Drink, SIZES } from "../../drinks.ts";
import { lathe, type Material, type Vec3 } from "../kit.ts";
import { bar, circle, type Gadget, place, type Point, roundRect, shapeOf, sheet, skin, solid, type Solid, surface, turned, wire } from "../solid.ts";
import { label } from "./drink-labels.ts";

const steel = "drink-steel";

function foot(r: number): Point[] {
  return [[0,5],[r-10,4],[r-6,1],[r-5,0],[r-4,0],[r-2,0.5],[r+0.3,5],[r,8]];
}

function can(r: number, h: number, segments: number, small: boolean): Solid[] {
  const rim = r - 3;
  const body: Point[] = [
    ...foot(r),[r,h-10],[rim,h-4],[rim+0.8,h-3],[rim+0.8,h],[rim-1,h],[rim-2,h-2],[0,h-2],
  ];
  const lid = place(0,h-2,0,-90);
  const score = roundRect(18,14,6,small ? 1 : 4).map(([x,y]): Point => [x,y+12]);
  const tab = new ExtrudeGeometry(shapeOf(roundRect(13,25,5,small ? 1 : 3), [
    circle(4.6,small ? 8 : 16,0,-6),circle(2.6,small ? 8 : 12,0,6),
  ]), { depth: 0.65, bevelEnabled: false });
  return [
    small ? solid(steel,lathe(body,segments)) : turned(steel, body, place(), {}, segments),
    sheet("drink-trim", score, lid, { holes: [score.map(([x,y]) => [x*0.89,12+(y-12)*0.89])], tint: true }),
    solid("drink-light", tab, place(0,h-1.35,1,-90)),
    solid(steel, lathe([
      [0,0],[3.6,0],[3.6,0.65],[2.5,0.55],[2.5,1.4],[3.6,1.3],[0,1.5],
    ], small ? 8 : 16), place(0,h-2,-5)),
    ...small ? [] : [sheet("drink-trim",circle(rim-3,segments),lid,{ holes: [circle(rim-3.25,segments)], only: "mesh" })],
  ];
}

function cap(mat: Material, h: number, radius: number, segments: number, small: boolean): Solid[] {
  const inner = radius-1;
  // The skirt surrounds the neck. Only the sealing land reaches across its mouth.
  const neck = radius-2;
  const crown: Point[] = [
    [inner,h-18],[radius,h-17],[radius,h-2],[inner,h],
    ...small ? [[0,h] as Point] : [[radius-5,h],[radius-6,h-0.6],[0,h-0.6]] as Point[],
    [0,h-1],[neck-0.3,h-1],[neck-0.3,h-16.9],[inner,h-17.6],[inner,h-18],
  ];
  const band: Point[] = [[inner,h-22],[radius,h-22],[radius,h-19],[inner,h-19],[inner,h-22]];
  const pieces = [
    solid(mat,lathe(crown,small ? 12 : segments)),
    small ? solid(mat,lathe(band,12)) : solid(mat, skin(band.map(([r,y]) =>
      circle(r,segments).map(([x,z]): Vec3 => [x,y,z])), 32, [false,false])),
  ];
  for (let i=0; i< (small ? 4 : 32); i++) {
    const frame = place(0,h-9,0,0,i*(small ? 90 : 360/32)).multiply(place(0,0,radius-0.1));
    const rib = (y: number): Vec3[] => [[-0.55,y,-0.4],[0,y,0.45],[0.55,y,-0.4]];
    pieces.push(solid(mat, surface([rib(-5.5),rib(5.5)]),frame,{ only: "mesh" }));
  }
  for (let i=0; i<4; i++) {
    const frame = place(0,h-18.5,0,0,i*90).multiply(place(0,0,inner));
    pieces.push(bar(mat,1.4,1,1,0,frame,{ only: "mesh" }));
  }
  return pieces;
}

function aluminium(h: number, segments: number, small: boolean): Solid[] {
  const body: Point[] = [...foot(33),[33,h-64],[31,h-56],[17,h-36],[17,h-17],[0,h-17]];
  return [
    small ? solid(steel,lathe(body,segments)) : turned(steel,body,place(),{},segments),
    ...cap("drink-navy",h,19,segments,small),
  ];
}

function pet(r: number, h: number, segments: number, small: boolean): Solid[] {
  const tall = h > 180;
  const shoulder = h - (tall ? 59 : 51);
  const fill = tall ? (small ? 176 : 168.4) : (small ? 105.9 : 104.14);
  const base = (inside: boolean) => {
    const wall = inside ? 1.2 : 0;
    const rings = [[0,8],[r-10,4],[r-6,0],[r-3,1],[r,8]];
    return rings.map(([radius,y]) => circle(Math.max(0.001,radius-wall),segments).map(([x,z],i): Vec3 => {
      const arch = y < 8 ? (1-Math.cos(i*10*Math.PI/segments))*2 : 0;
      return [x,y+arch+wall,z];
    }));
  };
  const shape = (inside: boolean) => {
    const wall = inside ? 1.2 : 0;
    const rings = [...base(inside)];
    const top = inside
      ? [[r-wall,shoulder], ...(tall ? [[r-3-wall,shoulder+11],[r-3-wall-(r-17)*(fill-shoulder-11)/(h-31-shoulder-11),fill]]
        : [[r-wall-3*(fill-shoulder)/11,fill]])]
      : [[r,shoulder],[r-3,shoulder+11],[14,h-31],[14,h-17]];
    if (!inside) {
      for (const y of [15,24,shoulder-5]) {
        top.push([r,y-2],[r+0.35,y],[r,y+2]);
      }
      top.sort((a,b) => a[1]-b[1]);
    }
    for (const [radius,y] of top) rings.push(circle(radius,segments).map(([x,z]): Vec3 => [x,y,z]));
    return skin(rings, small ? 120 : 38);
  };
  const pieces = [
    solid("drink-pet",shape(false),place(),{weight: 1.1}),
    solid(tall ? "drink-water" : "drink-lemon",shape(true),place(),{weight: 0.8,tint: true}),
    ...cap(tall ? "drink-mint" : "drink-yellow",h,16,segments,small),
    solid("drink-edge",lathe([[14,h-30],[16,h-29],[16,h-27.5],[14,h-27],[13.9,h-28.5],[14,h-30]],small ? 12 : segments)),
  ];
  const turns = small ? 12 : 48;
  const thread = Array.from({ length: turns + 1 }, (_, i): Vec3 => {
    const angle = 4 * Math.PI * i / turns;
    return [14.3 * Math.sin(angle), h-27 + i * 8 / turns, 14.3 * Math.cos(angle)];
  });
  pieces.push(wire("drink-edge",thread,0.55,{ only: "mesh" },turns,4));
  return pieces;
}

export function drink(key: Drink, small = false, design: Design = DEFAULT_DESIGNS[key]): Gadget {
  const [diameter, h] = SIZES[key];
  const r = diameter / 2;
  const plastic = key.startsWith("drink-pet");
  const segments = plastic ? (small ? 20 : 60) : (small ? 16 : 56);
  const pieces = plastic ? pet(r,h,segments,small) : key === "drink-aluminium-500"
    ? aluminium(h,segments,small) : can(r,h,segments,small);
  const y = key === "drink-pet-280" ? 60 : h * (plastic ? 0.42 : 0.45);
  const height = key === "drink-pet-280" ? 56 : Math.min(88, h * 0.57);
  const art = label(design, r+0.04, height, segments);
  const plain = [{ ...art[0], mat: "ink-spare-1" as const }];
  return {
    pieces, compactNormals: true,
    sticker: { art: art.map(piece => ({ ...piece, at: place(0,y) })), plain: plain.map(piece => ({ ...piece, at: place(0,y) })) },
    prints: [{ id: "sticker", at: [0,y,r+0.1], turn: [0,0,0], w: r*1.2, h: height*0.8 }],
  };
}
