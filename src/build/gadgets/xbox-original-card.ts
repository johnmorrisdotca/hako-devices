// Original 8 MB controller memory unit. The rounded grip is the part
// that stays outside the socket. The two rear guides key the other end.
import type { Lay } from "../placing.ts";
import { bar, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { flatCase, laid, layer, mirrored, plate } from "./flat-shell.ts";
import { disc, label } from "./label-art.ts";
import { seam, slats } from "./parts.ts";
import { crossScrew } from "./pocket-parts.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const wide = 36;
const face = 5.7;
const skin = 0.54;
const side: Point[] = [
  [18,0], [22,0.2], [26,0.8], [30,1.9], [34,3.6], [35.5,5.1], [36,7],
  [36,8.2], [35.3,8.7], [35.3,9.2], [36,9.7],
  [36,11.1], [35.3,11.6], [35.3,12.1], [36,12.6],
  [36,14], [35.3,14.5], [35.3,15], [36,15.5],
  [36,16.7], [35.6,18.2], [35.6,43], [35.2,44], [18,44],
];
const outline: Point[] = [...side, ...mirrored(side,wide).slice(1,-1)];
const field = plate(4.8, 22, 31.2, 40.6, 1.2, 3);
const guide = plate(1.35, 21.7, 3.6, 42.9, 0.35, 1);
const nose = roundRect(16.8, 5.2, 1.1, 3);
const throat = roundRect(14, 3.3, 0.65, 2);

function contactEnd(): Piece[] {
  const at = facing.top(0,44,0);
  return [
    solid("plastic-char", layer(nose,0,5,[throat]), at, { plain:true, weight:0.55, line:layer(nose,0,5) }),
    sheet("hole", throat, at, mesh),
    sheet("hole", throat, facing.top(0,49,0), { only:"drawing",weight:0.3 }),
    bar("plastic-black", 13.6, 0.95, 4.2, 0, facing.top(0,46.3,0.25), mesh),
    slats("pad-gold", 5, 2.55, 1.2, 0.78, 0, facing.top(0,48.4,0.2), mesh),
    ...[-1,1].map(s => bar("plastic-black", 1.8, 1.3, 4.6, 0, facing.top(6.2*s,46.3,-1.3), mesh)),
    ...[-1,1].map(s => sheet("hole",plate(-4.2,-3.8,4.2,3.8),facing.top(12.8*s,44,0),mesh)),
  ];
}

// A small glider on a night flight over a mountain pass.
function nightFlight() {
  return label(roundRect(25.8,18,1,3), ["#244366","#64b2c3","#235a74","#102b46","#f7c05b","#fff0cc","#e25f3c"], [
    { ink: 1, of: [[[-12.8,-1],[-8,1.8],[-6,0],[-2,2.6],[3,-1],[8,2],[12.8,0],[12.8,-6],[-12.8,-6]]] },
    { ink: 2, of: [[[-12.8,-3],[-9,-0.6],[-4,-3.1],[1,-1.2],[4,-3.4],[9,0],[12.8,-1.5],[12.8,-7],[-12.8,-7]]] },
    { ink: 3, of: [[[-12.8,-4],[-7,-2.6],[1,-5],[5,-4],[9,-2.8],[12.8,-3.8],[12.8,-8],[-12,-8.9],[-12.8,-8]]] },
    { ink: 4, of: [disc(8.1,5.1,2.55,20)] },
    { ink: 5, of: [disc(-10,5.2,0.42,6),disc(-2,7.3,0.32,6),disc(3,6,0.32,6),
      [[-8,4.9],[3.4,3.8],[-3,2.7],[-2.4,1.3],[-7.6,3.8],[-9.6,3.3]]] },
    { ink: 6, of: [[[-8,4.9],[-4,3.6],[3.4,3.8],[-2,4.45]]] },
  ], laid(wide,18,31.3,face,skin));
}

export function memoryUnit(lay?: Lay): Gadget {
  // The paper, contacts and guides sit inside the socket. Only the
  // grooved grip and the mouth of the socket show in the drawing.
  if (lay?.sunk) {
    const lip: Point[] = [[18,0],[27,1],[34,3.6],[36,7],[36,16.7],[35.6,18.2],[35.6,44],
      [0.4,44],[0.4,18.2],[0,16.7],[0,7],[2,3.6],[9,1]];
    return { pieces: [
      solid("plastic-black", layer(outline,-face,face,[],[0.6,0.6]),place(-18,0),
        { weight:0.6, plain:true, line:layer(lip,-face,face) }),
      solid("plastic-char", layer(nose,0,5), facing.top(0,44,0), mesh),
      seam([[-17,17.2],[0,19.4],[17,17.2]],0.32,facing.front(0,0,face),mesh),
    ] };
  }
  const holes = [guide, mirrored(guide,wide)];
  const shell = flatCase({ mat: "plastic-black", wide, thick: 2*face, outline, edge: 0.6, skin, weight:0.8,
    front: { holes: [field] }, back: { holes } });
  const curve: Point[] = [[-17.5,17.2],[-12,18.4],[-6,19.1],[0,19.4],[6,19.1],[12,18.4],[17.5,17.2]];
  const pieces: Piece[] = [
    ...shell,
    ...contactEnd(),
    sheet("plastic-black",field,place(-18,0,face-skin),{...mesh,lift:0.01}),
    ...holes.map(points => sheet("plastic-black",points,place(18,0,-face+skin,0,180),{...mesh,lift:0.01})),
    seam(curve,0.32,facing.front(0,0,face),{ mat:"plastic-black", weight:0.35 }),
    seam(curve,0.32,facing.back(0,0,-face),mesh),
    sheet("plastic-char",plate(-9.7,22.8,9.7,40.7,0.5,2),facing.back(0,0,-face),mesh),
    ...[8.9,11.8,14.7].map(y => seam([[-17.4,y],[17.4,y]],0.55,facing.back(0,0,-face),mesh)),
    ...[-1,1].flatMap(s => [8.7,33.6].flatMap(y => crossScrew(facing.back(s*(y < 10 ? 10.7 : 12.2),y,-face),1.95,
      { radius:1.38, mat:"console-slate", rise:0.11, span:1.8, width:0.46 }).map(piece => ({ ...piece, ...mesh })))),
  ];
  return {
    pieces, sticker: nightFlight(),
    prints: [{id:"sticker", at:[0,31.3,face], turn:[0,0,0], w:21, h:10.5}],
  };
}
