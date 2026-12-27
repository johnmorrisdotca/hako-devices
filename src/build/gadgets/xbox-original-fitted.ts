// A pad seen with the console, at the smaller scale of a whole setup.
// The shell uses the same posts and sections. The caps still move
// independently and the plug and full lead still reach the socket.
import { bays, DUKE } from "../../xbox-original-moving.ts";
import { swell } from "../shell.ts";
import { bar, circle, facing, type Piece, place, type Point, type Press, sheet, solid, turned } from "../solid.ts";
import { type Post, posts, type Shell, worked } from "./controller-shell.ts";
import { arms, facingOut, roundCross } from "./controllers.ts";
import { curveAt, ease, part } from "./controllers-gamecube.ts";
import { largeKeys, smallKeys } from "./xbox-original-controls.ts";
import { face, type Pad } from "./xbox-original-shell.ts";

const mesh = { weight: 0, only: "mesh" } as const;
const trim = "console-cinder";
const faceLine = (points: Point[], y: number) =>
  sheet(trim,points,place()).mesh.applyMatrix4(facing.top(0,y,0));

function body(pad: Pad): Piece[] {
  const right = posts(pad.outline, 22, 58);
  const contour: Post[] = [...right, ...right.slice(1, -1).reverse().map(({at,way}): Post =>
    ({ at: [-at[0],at[1]], way: [-way[0],way[1]] }))];
  const { flat, lift, done } = worked(contour);
  const grip = (x: number, z: number) => ease(part((Math.abs(x)-24-0.23*Math.max(0,z-5))/21));
  const rim = (x: number, z: number) => {
    const mid = 31 - 0.15*Math.max(0,z);
    return mid+(curveAt(pad.side,z)-mid)*grip(x,z);
  };
  const top: Shell = (x,z,d=0) => rim(x,z)+(face(pad,x,z)-rim(x,z))*swell(d,8);
  const bottom: Shell = (x,z,d=0) => {
    const h=curveAt(pad.middle,z);
    const low=h+(curveAt(pad.underside,z)-h)*grip(x,z);
    return rim(x,z)+(low-rim(x,z))*swell(d,9);
  };
  const plan = flat([[0,0,1],[11,0.7,1]], 32);
  lift(plan,top,1);
  lift(plan,bottom,-1);
  const topView = pad.outline.map(([x,z]):Point => [x,-z]);
  topView.push(...topView.slice(1,-1).reverse().map(([x,z]):Point => [-x,z]));
  const line = faceLine(topView,32);
  return [solid(trim,done(),place(),{plain:true,weight:0.95,crease:180,line})];
}

function stick(pad: Pad, x: number, z: number, name: string): Piece[] {
  const y = face(pad,x,z);
  const press: Press = { names:[`${name}-up`,`${name}-down`,`${name}-left`,`${name}-right`,`${name}3`],
    travel:2.2,click:0.85,tilt:true };
  return [
    turned(trim,[[12,-6],[12,5],[0,4]],place(x,y,z),mesh,6),
    facingOut(turned("rubber",[[6,2],[5,10],[9.5,15],[0,18.5]],place(x,y,z),
      {plain:true,weight:0,group:"sticks",press,line:faceLine(circle(9.5,6),18)},6,6), facing.top(x,y+3,z)),
  ];
}

export function fittedPad(pad: Pad): Piece[] {
  const large=pad.key===DUKE;
  const { edge, sleeve }=bays[pad.key];
  const [inner,outer,end]=pad.trigger;
  const placeOf = (x: number,z: number) => place(x,face(pad,x,z),z);
  const centre = large ? -20 : -18;
  const r = large ? 22 : 14;
  const [a,z] = large ? [34,6] : [24,3];
  const cross: Point[] = roundCross(21,8,0.6,1);
  return [
    ...body(pad),
    ...stick(pad,large ? -46 : -45,large ? -25 : -15,"l"), ...stick(pad,a,z,"r"),
    turned("plastic-gloss",[[r,-3],[r,1],[0,3]], placeOf(0,centre), {plain:true,weight:0, line:faceLine(circle(r,10),2)},10,10),
    facingOut(turned("plastic-gloss",[[14,-4],[13,5],[0,6]],placeOf(-a,z),
      {weight:0,plain:true,press:arms(1.05),line:faceLine(circle(13,8),5)},8,8),facing.top(-a,face(pad,-a,z),z)),
    ...large ? [] : [sheet("console-ash", cross, facing.top(-a,face(pad,-a,z)+6.1,z), {press:arms(1.05),weight:0})],
    ...(large ? largeKeys : smallKeys).map(([name,x,z,mat,ink]) => {
      const radius = ink ? 5.5 : 4.4;
      const cap = turned(mat,[[radius,-4],[radius,3],[0,4]],placeOf(x,z),{
        plain:true,weight:0,group:mat,press:{names:[name],travel:1.1},line:faceLine(circle(radius,5),4),
      },5,5);
      return facingOut(cap,facing.top(x,face(pad,x,z),z));
    }),
    ...[-1,1].map(s => bar("plastic-gloss",12,19,12,0,facing.back(s*(inner+outer)/2,14,end-15),
      { ...mesh,press:{names:[s<0 ? "lt" : "rt"],travel:5.4} })),
    turned("rubber", [[5,-4],[5,0],[2.3,16],[0,16]],place(0,sleeve,edge,-90),mesh,6),
    sheet("rubber",circle(4.5,6),facing.back(0,sleeve,edge-8),{only:"drawing",weight:0}),
    // The two dark mouths sit on the back of a solid socket housing.
    bar("console-soot", 47, 30, 13, 0, place(0, (bays[pad.key].upper+bays[pad.key].lower)/2, edge+6.5), mesh),
    ...[bays[pad.key].lower,bays[pad.key].upper].map(y =>
      sheet("hole", [[-18,-5],[18,-5],[18,5],[-18,5]], facing.back(0,y,edge),mesh)),
  ];
}
