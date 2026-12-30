import { DUKE } from "../../xbox-original-moving.ts";
import { roundButton } from "../buttons.ts";
import type { Material, Vec3 } from "../kit.ts";
import { circle, facing, type Piece, place, type Point, type Press, sheet, skin, solid, turned } from "../solid.ts";
import { arms, button, buttonCrown, dpad, facingOut, letter } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { printed } from "./printed.ts";
import { face, type Pad } from "./xbox-original-shell.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const draw = { only: "drawing" } as const;
const trim = "console-cinder";
const gloss = "plastic-gloss";
const sides = [-1, 1] as const;

function stick(pad: Pad, x: number, z: number, name: "l" | "r"): Piece[] {
  const y = face(pad, x, z);
  const press: Press = { names: [`${name}-up`, `${name}-down`, `${name}-left`, `${name}-right`, `${name}3`],
    travel: 2.2, click: 0.85, tilt: true };
  const pivot = facing.top(x, y + 3.1, z);
  const cap = facing.top(x, y + 14.6, z);
  const rim = sheet("rubber", circle(9.4, 20), place(), { lift: 4.4 });
  return [
    turned(trim, [[16.1,-3.5],[15.8,0],[14.2,3.6],[12.4,5.3],[10.3,5.5],[10.1,3.1]],
      place(x,y,z), { ...mesh, crease: 180 }, 22),
    sheet(trim, circle(15.2, 24), facing.top(x, y + 2.6, z), { ...draw, weight: 0.55 }),
    sheet("hole", circle(10.2, 20), facing.top(x, y + 5.4, z), { ...draw, weight: 0.35 }),
    sheet("hole", circle(10.2, 18), pivot, { ...mesh, lift: 0.08 }),
    facingOut(solid("console-ash", roundButton(9.4, 4.4, { dome: -0.8, edge: 1.55, seg: 16 }), cap,
      { press, weight: 0.6, plain: true, line: rim.mesh }), pivot),
    sheet("console-ash", circle(9.4, 16), facing.bottom(x, y + 14.6, z), { ...mesh, press, lift: 0 }),
    turned(gloss, [[9.3, 2.1], [9.2, 4.4], [8.6, 6.8], [6.6, 8.6], [4.3, 9.3], [4.3, 15]],
      place(x, y, z), { press, plain: true, weight: 0.3, line: sheet(gloss, circle(8.2, 18), place(), { lift: 7 }).mesh.rotateX(-Math.PI / 2) }, 16),
    ...sides.flatMap(a => sides.map(b => sheet("rubber", circle(0.86, 6),
      facing.top(x + a * 4.6, y + 18.82, z + b * 4.6), { ...mesh, press, lift: 0.07 }))),
  ];
}

// Both the rim and the inner rings swell towards the four directions.
export function lobes(radius: number, count: number): Point[] {
  return circle(radius,count).map(([x,y],i) => {
    const swell = 0.93 + 0.07*Math.cos(i*8*Math.PI/count);
    return [x*swell,y*swell];
  });
}

// The large pad has a continuous dish, with four high points and a
// saddle between each pair. The smaller one has a separate cross.
function direction(pad: Pad, x: number, z: number): Piece[] {
  const y = face(pad, x, z);
  const press = arms(1.05);
  const dish = pad.key === DUKE;
  const at = facing.top(x, y + 1.1, z);
  const rim = dish ? 14.8 : 12.7;
  const pieces: Piece[] = [
    turned(trim, [[rim+4.5,-4],[rim+4,0],[rim+3,3.5],[rim+1.6,5],[rim,5],[rim-0.3,2]],
      place(x,y,z), mesh, 24),
    sheet(trim, circle(rim+3.3, 24), facing.top(x, y+3, z), { ...draw, weight: 0.55 }),
    sheet("hole", circle(rim, 24), facing.top(x, y+5, z), { ...draw, weight: 0.4 }),
    sheet("hole", circle(rim, 22), at, { ...mesh, lift: 0.08 }),
  ];
  if (!dish) {
    return [...pieces,
      solid(gloss, roundButton(11.8, 4.3, { edge: 0.8, seg: 18 }), at, { ...mesh, press }),
      ...dpad(gloss, 21.8, 8.4, 1.65, facing.top(x, y+5.2, z), { travel: 1.05, rise: 0.4, dip: 0.6, edge: 0.5 }).slice(1),
    ];
  }
  const rings = [[13.3,0],[13.2,4.5],[12.7,5.6],[11,6.2],[6,5.8],[2,5.1],[0.1,4.8]];
  const contours = rings.map(([r,h]) => lobes(r,24).map(([a,b],i): Vec3 => {
    const peak = Math.cos(i * Math.PI / 6);
    return [a,b,h + (h > 4.5 ? peak * r / 12 : 0)];
  }));
  return [...pieces, solid(gloss, skin(contours, 56), at, { press, plain: true, weight: 0.65,
    line: sheet(gloss, lobes(13.2,24), place(), { lift: 6 }).mesh })];
}

export type Key = readonly [string, number, number, Material, Material?];
export const largeKeys: Key[] = [
  ["y", 43, -32, "pad-yellow", "buttercup-shade"],
  ["b", 56, -24, "button-scarlet", "sign-coral"],
  ["x", 41, -18, "pad-azure", "sign-sky"],
  ["a", 53, -10, "pad-lime", "pad-lime-ink"],
  ["white", 52, -42, "console-white"],
  ["black", 63, -34, gloss],
  ["back", -10, 14, gloss],
  ["start", 10, 14, gloss],
];

export const smallKeys: Key[] = [
  ["y", 48, -23, "pad-yellow", "buttercup-shade"],
  ["b", 60, -11, "button-scarlet", "sign-coral"],
  ["x", 36, -11, "pad-azure", "sign-sky"],
  ["a", 48, 1, "pad-lime", "pad-lime-ink"],
  ["white", 49, 15, "console-white"],
  ["black", 61, 9, gloss],
  ["back", -63, 1, gloss],
  ["start", -52, 12, gloss],
];

function keys(pad: Pad, controls: Key[]): Piece[] {
  return controls.flatMap(([name,x,z,mat,ink]) => {
    const at = facing.top(x, face(pad,x,z)-0.45, z);
    const r = ink ? 5.5 : pad.key === DUKE && (name === "start" || name === "back") ? 5.05 : 4.35;
    const height = ink ? 3.65 : 2.75;
    const travel = ink ? 1.25 : 0.95;
    const dome = ink ? 1.2 : 0.85;
    return [
      ...button(name, travel, mat, r, height, at, { dome, edge: 1.15, gap: 0.55, seg: 12 }),
      // A skirt in the well supports the moving cap on a sloping shoulder.
      ...Math.abs(x) >= 48 ? [turned("hole", [[r+0.15,-4.5],[r+0.15,0],[0,0.08]], place(x, face(pad,x,z)-0.5, z), mesh, 10)] : [],
      ...!ink ? [] : pad.key === DUKE ? [letter(ink, name.toUpperCase(), 5.7, 0.92,
        at.clone().multiply(place(0,0,height+dome)), { ...mesh, press: { names: [name], travel } })]
        : printed(ink, name.toUpperCase(), 5.7, at.clone().multiply(place(0,0,height)), {
          only: "mesh", weight: 0.16, on: buttonCrown(r - 1.15, dome), press: { names: [name], travel },
        }),
    ];
  });
}

function window(pad: Pad, z: number, radius: number): Piece[] {
  const y = face(pad, 0, z);
  const at = facing.top(0,y,z);
  const inner = radius * 0.65;
  return [
    solid(trim, layer(circle(radius+3.5, 36), -2.6, 1.1, [circle(radius+0.6, 32)]), at, { weight: 0.6, plain: true }),
    solid("hole", layer(circle(radius+0.9, 32), -1.8, 0.8), at, mesh),
    turned(gloss, [[radius,-1],[radius,0.8],[radius-0.6,1.4],[inner,2.3],[0,3.1]],
      place(0,y,z), { weight: 0.55, plain: true }, 30, 24),
    ...pad.key === DUKE ? [] : printed("pad-lime-ink", "XBOX", 3.6, facing.top(0,y,z+5.2), {
      wide: 19.5, weight: 0.16, on: (x,v) => {
        const r = Math.hypot(x,5.2-v);
        return r < inner ? 3.1 - 0.8*r/inner : 2.3 - 0.9*(r-inner)/(radius-0.6-inner);
      },
    }),
  ];
}

export function controls(pad: Pad): Piece[] {
  if (pad.key !== DUKE) return [
    ...window(pad,-18,13.8),
    ...stick(pad,-45,-15,"l"), ...stick(pad,24,3,"r"),
    ...direction(pad,-24,3), ...keys(pad,smallKeys),
  ];
  return [
    ...window(pad,-20,21.5),
    ...stick(pad,-46,-25,"l"), ...stick(pad,34,6,"r"),
    ...direction(pad,-34,6), ...keys(pad,largeKeys),
  ];
}
