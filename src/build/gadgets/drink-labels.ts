import { BufferGeometry, Float32BufferAttribute } from "three";
import type { Design } from "../../drinks.ts";
import type { Material, Vec3 } from "../kit.ts";
import { circle, place, type Point, solid, type Solid, surface } from "../solid.ts";
import { strokesFor } from "./letters.ts";

// Strokes on a ten-unit square, read from the top down.
const kana: Record<string, Point[][]> = {
  ゆ: [[[1,2],[1,8],[3,4],[6,3],[9,4],[9,7],[6,8],[4,7]],[[6,0],[6,7],[4,10]]],
  き: [[[1,3],[8,2]],[[1,5],[9,4]],[[4,0],[7,7],[4,6]],[[2,7],[2,9],[7,10]]],
  も: [[[1,3],[8,3]],[[1,6],[7,6]],[[4,0],[3,8],[4,10],[8,9],[9,6]]],
  つ: [[[1,4],[5,2],[8,2],[9,5],[7,8],[4,9]]],
  そ: [[[2,1],[7,1],[2,5],[9,4]],[[6,5],[4,7],[5,9],[8,10]]],
  ら: [[[3,1],[7,2]],[[2,3],[1,7],[5,5],[8,5],[9,7],[7,9],[4,10]]],
  は: [[[2,1],[1,8],[2,9]],[[4,4],[9,3]],[[7,1],[7,8],[5,9],[4,8],[5,7],[7,7],[9,9]]],
  な: [[[1,3],[6,3]],[[4,1],[1,7]],[[7,2],[9,4]],[[7,5],[7,9],[4,9],[4,7],[7,7],[9,9]]],
  あ: [[[1,3],[9,2]],[[4,0],[4,8],[5,9]],[[8,4],[5,8],[2,9],[1,7],[3,5],[7,5],[9,7],[7,10]]],
  め: [[[2,2],[6,8]],[[7,0],[5,7],[2,9],[1,7],[3,4],[7,3],[9,5],[9,8],[7,10]]],
  ほ: [[[2,1],[1,8],[2,9]],[[4,2],[9,2]],[[4,5],[9,5]],[[7,2],[7,9],[4,9],[4,7],[7,7],[9,9]]],
  う: [[[3,1],[7,2]],[[1,5],[5,4],[8,4],[9,6],[7,9],[4,10]]],
  み: [[[1,2],[6,2],[4,7],[2,9],[1,8],[2,6],[5,6],[9,8]],[[8,4],[7,8],[5,10]]],
  カ: [[[1,4],[9,4],[8,9],[6,9]],[[5,1],[4,6],[1,9]]],
  フ: [[[1,2],[9,2],[7,6],[3,9]]],
  ェ: [[[2,4],[8,4]],[[5,4],[5,9]],[[1,9],[9,9]]],
  だ: [[[0,4],[5,3]],[[3,1],[1,9]],[[5,5],[9,5]],[[5,7],[5,9],[9,9]],[[6,1],[7,2]],[[8,1],[9,2]]],
  し: [[[3,1],[3,7],[4,9],[6,9],[9,6]]],
  か: [[[1,4],[5,3],[6,4],[5,9],[3,9]],[[4,1],[1,9]],[[7,2],[9,6]]],
  ん: [[[5,1],[1,9],[4,6],[5,6],[6,9],[8,9],[9,6]]],
  日: [[[2,1],[8,1],[8,9],[2,9],[2,1]],[[2,5],[8,5]]],
  和: [[[1,2],[5,1]],[[0,4],[5,4]],[[3,2],[3,10]],[[3,4],[0,8]],[[3,5],[5,7]],[[6,3],[9,3],[9,9],[6,9],[6,3]]],
  水: [[[1,4],[3,4],[2,7],[0,9]],[[5,0],[5,10],[3,9]],[[9,2],[6,5]],[[5,3],[7,7],[10,9]]],
  深: [[[0,1],[2,2]],[[0,4],[2,5]],[[0,9],[2,6]],[[3,3],[3,1],[9,1],[9,3]],[[5,2],[3,5]],[[7,2],[7,4],[9,4]],[[3,6],[10,6]],[[6,5],[6,10]],[[6,6],[3,9]],[[6,6],[10,9]]],
  海: [[[0,1],[2,2]],[[0,4],[2,5]],[[0,9],[2,6]],[[3,3],[5,0]],[[4,2],[10,2]],[[4,4],[9,4],[8,10],[7,10]],[[4,4],[3,9],[10,9]],[[3,6],[10,6]],[[6,4],[6,5]],[[5,7],[5,8]]],
  潮: [[[0,1],[1,2]],[[0,4],[1,5]],[[0,9],[1,6]],[[2,2],[5,2]],[[3.5,0],[3.5,3]],[[2,3],[5,3],[5,7],[2,7],[2,3]],[[2,5],[5,5]],[[2,8],[5,8]],[[3.5,7],[3.5,10]],[[6,10],[7,6],[7,1],[10,1],[10,10],[9,10]],[[7,4],[10,4]],[[7,6],[10,6]]],
  売: [[[1,2],[9,2]],[[5,0],[5,4]],[[2,4],[8,4]],[[1,7],[1,5],[9,5],[9,7]],[[4,6],[3,9],[1,10]],[[6,6],[6,9],[9,9],[9,8]]],
  切: [[[0,4],[5,3]],[[2,1],[2,8],[4,8],[4,6]],[[5,2],[9,2],[9,9],[7,9]],[[7,2],[6,7],[4,10]]],
};

type Lines = readonly (readonly Point[])[];
function word(text: string, high: number, y: number): Point[][] {
  const pitch = high * (kana[text[0]] ? 1.12 : 0.82);
  return [...text].flatMap((sign, i) => {
    const x = pitch * (i - (text.length - 1) / 2);
    const lines = kana[sign]?.map(line => line.map(([a,b]): Point => [a / 10 - 0.5, 0.5 - b / 10])) ?? strokesFor(sign);
    return lines.map(line => line.map(([a,b]): Point => [x + a * high, y + b * high]));
  });
}

// One narrow strip per stroke. On a bottle, x measures distance around its side.
function ink(mat: Material, lines: Lines, width: number, radius = 0, span = 4.5): Solid {
  const point = (x: number, y: number): Vec3 => radius
    ? [radius * Math.sin(x / radius), y, radius * Math.cos(x / radius)]
    : [x, y, 0];
  const positions: number[] = [];
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) {
      let [a,b] = line[i-1];
      let [c,d] = line[i];
      const scale = width / (2 * Math.hypot(c-a,d-b));
      const x = (b-d) * scale;
      const y = (c-a) * scale;
      // Overlap adjacent strips at the corners of a letter or picture.
      if (radius) {
        a -= y/2;
        b += x/2;
        c += y/2;
        d -= x/2;
      }
      // Bound the span of the whole triangle, including the width of a sloping stroke.
      const count = radius ? Math.max(1, Math.ceil(Math.abs(c-a) / span)) : 1;
      let p = point(a-x,b-y);
      let s = point(a+x,b+y);
      for (let j = 1; j <= count; j++) {
        const u = a + (c-a) * j / count;
        const v = b + (d-b) * j / count;
        const q = point(u-x,v-y);
        const r = point(u+x,v+y);
        positions.push(...p,...q,...r,...p,...r,...s);
        p = q;
        s = r;
      }
    }
  }
  const mesh = new BufferGeometry();
  mesh.setAttribute("position", new Float32BufferAttribute(positions, 3));
  if (radius) {
    const normals = positions.map((value,i) => i % 3 === 1 ? 0 : value / radius);
    mesh.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  } else mesh.computeVertexNormals();
  return solid(mat, mesh, place(), { pen: { lines: lines.map(line => line.map(([x,y]) => point(x,y))), thick: width, ...(radius ? { from: [0,0,0] as Vec3 } : {}) } });
}

export function displayText(mat: Material, text: string, high: number): Solid {
  return ink(mat, word(text, high, 0), high * 0.105);
}

const wave: Point[] = [[-18,0],[-11,4],[-4,4],[4,-3],[11,-3],[18,1]];
const art: Record<Design, { name: string; english: string; paper: Material; print: Material; lines: Lines }> = {
  coffee: { name: "うみカフェ", english: "SEA CAFE", paper: "drink-coffee", print: "drink-cream",
    lines: [wave, wave.map(([x,y]) => [x,y-6]), wave.map(([x,y]) => [x,y+6])] },
  tangerine: { name: "みかん日和", english: "MIKAN DAY", paper: "drink-tangerine", print: "drink-cream",
    lines: [[...circle(9,14),[9,0]],[[0,9],[4,13],[10,13],[6,9],[0,9]],[[0,9],[-3,12]]] },
  broth: { name: "潮だし", english: "SEA BROTH", paper: "drink-navy", print: "drink-light",
    lines: [[[-17,7],[-9,2],[0,8],[10,6],[16,0],[10,-6],[0,-8],[-9,-2],[-17,-7],[-17,7]],[[8,2],[10,2]],[[4,6],[2,0],[4,-6]]] },
  sea: { name: "深海水", english: "DEEP SEA", paper: "drink-mint", print: "drink-light",
    lines: [[[-19,-3],[-2,15],[17,-3]],[[-9,7],[-5,5],[-2,9],[2,6],[5,8]],
      [[-19,-9],[-12,-6],[-5,-6],[1,-10],[8,-10],[15,-6],[19,-6]]] },
  salt: { name: "しお", english: "SHIO", paper: "drink-yellow", print: "drink-navy",
    lines: [[[-13,-3],[-9,4],[0,9],[7,9],[12,6],[12,-1],[8,-6],[-2,-9],[-9,-8],[-13,-3]],[[12,6],[16,9]],[[0,5],[-7,1],[-9,-3]]] },
  snow: { name: "ゆき", english: "SNOW", paper: "drink-snow", print: "drink-navy",
    lines: [[[0,-12],[0,12]],[[-10,-6],[10,6]],[[-10,6],[10,-6]],[[-4,9],[0,5],[4,9]],[[-4,-9],[0,-5],[4,-9]]] },
  peach: { name: "もも", english: "PEACH", paper: "drink-peach", print: "drink-light",
    lines: [[[0,7],[-7,9],[-12,4],[-11,-4],[0,-12],[11,-4],[12,4],[7,9],[0,7],[1,12]],[[0,7],[4,1],[3,-5]]] },
  moon: { name: "つき", english: "MOON", paper: "drink-moon", print: "drink-cream",
    lines: [[[6,11],[-2,11],[-9,6],[-11,-2],[-6,-9],[2,-11],[10,-6],[3,-5],[-2,0],[-1,6],[6,11]]] },
  sky: { name: "そら", english: "SKY", paper: "drink-sky", print: "drink-light",
    lines: [[[-16,-5],[-15,0],[-10,3],[-6,2],[-2,9],[5,9],[9,3],[14,2],[16,-3],[13,-6],[-13,-6],[-16,-5]]] },
  bloom: { name: "はな", english: "FLOWER", paper: "drink-bloom", print: "drink-cream",
    lines: [[[0,4],[-6,11],[-10,6],[-6,0],[-12,-4],[-6,-9],[0,-4],[6,-9],[12,-4],[6,0],[10,6],[6,11],[0,4]],[[0,-1],[0,1]]] },
  rain: { name: "あめ", english: "RAIN", paper: "drink-rain", print: "drink-light",
    lines: [[[-16,0],[-10,8],[0,12],[10,8],[16,0],[8,2],[0,0],[-8,2],[-16,0]],[[0,12],[0,-9],[-3,-12],[-6,-9]]] },
  star: { name: "ほし", english: "STAR", paper: "drink-star", print: "drink-navy",
    lines: [[[0,13],[4,4],[13,4],[6,-2],[8,-11],[0,-6],[-8,-11],[-6,-2],[-13,4],[-4,4],[0,13]]] },
};
kana.お = [[[1,3],[6,3]],[[4,1],[4,9],[1,8],[2,6],[6,5],[8,6],[8,8],[6,9]],[[7,2],[9,4]]];

export function label(key: Design, radius: number, height: number, segments: number): Solid[] {
  const { name, english, paper, print, lines } = art[key];
  const band = (mat: Material, low: number, high: number) => {
    const edge = (y: number) => Array.from({ length: segments + 1 }, (_, i): Vec3 => {
      const a = i * Math.PI * 2 / segments;
      // Leave the painted face a paper thickness clear of the cylinder.
      const wrap = radius + 0.04;
      return [wrap * Math.sin(a), y, wrap * Math.cos(a)];
    });
    return solid(mat, surface([edge(low),edge(high)]), place(), { tint: true, plain: true });
  };
  const fitted = segments <= 20;
  const r = radius + (fitted ? 0.48 : 0.26);
  const step = fitted ? 6 : 4.5;
  const span = radius * 1.68;
  return [
    band(paper, -height/2, height/2),
    band(print, -height/2 - 2, -height/2),
    ink(print, word(name, Math.min(13, span / (1.12 * name.length)), height * 0.25), 1.05, r, step),
    ink(print, word(english, Math.min(8, span / (0.82 * english.length)), height * 0.06), 0.8, r, step),
    ink(print, lines.map(line => line.map(([x,y]): Point => [x,y-height * 0.23])), 2.1, r, step),
    // Fold the back seam through the paper to the bottle wall.
    solid(print, surface([
      [[0.26,-height/2,-r],[-0.26,-height/2,-r]],
      [[0.26,height/2,-r],[-0.26,height/2,-r]],
      [[0.26,height/2,0.05-radius],[-0.26,height/2,0.05-radius]],
    ]), place(), { only: "mesh" }),
  ];
}
