// The red stick supplied in 2018. Its rounded front and two fire collars follow
// Ozfir Izmgzoz's CC BY photograph. The side, underside and lead are measured
// from the original kit. The later black stick has different switches.
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atHeight, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, turned } from "../solid.ts";
import { arms, button, facingOut } from "./controllers.ts";
import { slats } from "./parts.ts";
import { miniLead } from "./retro-lead.ts";

const red = "button-red";
const trim = "plastic-black";
const fine = { only: "mesh", weight: 0 } as const;

// The two bevels meet at a narrow lip. The raised square carries the pivot and triggers.
function base(fitted: boolean): Piece[] {
  const rim = (y: number, w: number, d: number, r: number, steps: number) => atHeight(roundRect(w, d, r, steps), y);
  const side = (steps: number) => skin([
    rim(1, 78, 99, 9, steps), rim(2, 80, 101, 10, steps),
    rim(18, 93.4, 115.4, 11.6, steps), rim(20, 94, 116, 12, steps),
    rim(21, 94, 116, 12, steps), rim(22, 93.4, 115.4, 11.6, steps),
    rim(40, 78, 100, 10, steps), rim(41, 76, 98, 9, steps),
  ], 34);
  return [
    solid("console-coal", side(fitted ? 1 : 4), place(), { weight: 1.1, crease: 28, plain: fitted, line: side(fitted ? 1 : 2) }),
    ...(fitted ? [] : [stood(trim, roundRect(94.2, 116.2, 12, 3), 1.1, 0.24, place(0, 19.7, 0), { weight: 0.4, plain: true }, 1)]),
    stood(trim, roundRect(64, 56, 2.2, fitted ? 1 : 2), 7.4, fitted ? 0 : 0.85, place(0, 40.8, 6), { weight: 0.55, plain: true }, 1),
    ...[-1, 1].flatMap((side): Piece[] => [
      sheet("hole", circle(5.5, 18), facing.bottom(side * 25.8, 1, -35.5), fine),
      turned("rubber", [[0, 0], [4.8, 0], [5.1, 1.2], [0, 1.2]], place(side * 25.8, 0, -35.5), fine, fitted ? 6 : 10),
      turned("rubber", [[0, 0], [4.7, 0], [5, 1.2], [0, 1.2]], place(side * 21.5, 0, 42.4), fine, fitted ? 6 : 10),
      sheet("hole", circle(2.9, 16), facing.bottom(side * 31, 1, 42.2), fine),
    ]),
    sheet("hole", circle(3, 16), facing.bottom(-10, 1, -41.5), fine),
  ];
}

function switches(fitted: boolean): Piece[] {
  const key = (name: string, travel: number, r: number, high: number, at: ReturnType<typeof place>): Piece[] => {
    if (!fitted) return button(name, travel, red, r, high, at, { dome: r > 10 ? 0.45 : 0.25, edge: 0.65, seg: r > 10 ? 16 : 10 });
    return [pushed(red, circle(r, 8), high, 0, at, {
      weight: 0.45, plain: true, group: "buttons", press: { names: [name], travel },
      line: sheet(red, circle(r, 8), place(), { lift: high }).mesh,
    })];
  };
  const fire = (side: number): Piece[] => {
    const x = 28.5 * side;
    const z = -38.4;
    const triangle = filleted([[-4.7, 4.6, 0.8], [-4.7, -4.6, 1.2], [4.7, 4.6, 1.2]], fitted ? 1 : 3);
    const trigger = place(x * 0.84, 48.2, -14.8, -90, 0, side > 0 ? -90 : 0);
    const name = side < 0 ? "left" : "right";
    return [
      turned(trim, fitted ? [[16.7, 21], [16.7, 40], [15.7, 42.2], [0, 42.2]] : [[0, 20], [16.7, 20], [16.7, 39.8], [16.4, 41.4], [15.7, 42.2], [12.8, 42.2], [0, 42.2]], place(x, 0, z), { weight: 0.6, plain: true, group: "collars" }, fitted ? 8 : 18, fitted ? 8 : 14),
      ...key(`fire-${name}`, 1.45, 12.7, 3.6, facing.top(x, 42.2, z)),
      pushed(red, triangle, 2.6, fitted ? 0 : 0.5, trigger, { weight: 0.6, plain: true, group: "buttons", press: { names: [`trigger-${name}`], travel: 1.05 } }, 1),
    ];
  };
  return [
    ...fire(-1), ...fire(1),
    sheet("console-ash", roundRect(53, 10.6, 5.3, 4), facing.top(0, 41, 42), { weight: 0.4, only: fitted ? "mesh" : undefined }),
    ...["function-1", "function-2", "function-3", "menu"].flatMap((name, i) =>
      key(name, 0.95, 3.65, 2.5, facing.top(-17.4 + i * 11.5, 41.2, 42))),
    slats("hole", 3, 1.5, 0.55, 4.6, 0, facing.top(21.4, 41.2, 42), fine),
  ];
}

function lever(fitted: boolean): Piece[] {
  const z = 6;
  const pivot = facing.top(0, 47, z);
  const press = { ...arms(11), tilt: 0.16 };
  // Draw the shaft and ball as two convex solids. Their common pivot keeps
  // the ball on the shaft when it leans, without outlining hidden faces.
  const ball = (steps: number): Point[] => Array.from({ length: steps + 1 }, (_, i) => {
    const a = (i / steps - 0.5) * Math.PI;
    return [17.6 * Math.cos(a), 106.4 + 17.6 * Math.sin(a)];
  });
  const at = place(0, 0, z);
  const control = { weight: 0.7, press, plain: true };
  // Only the part above the collar shows in the drawing. The long stem
  // continues down to the pivot inside the boot in the mesh.
  const shaft = turned("lid-red", [[5.5, 63.5], [7.9, 91.2]], at, control, 14, 14);
  const knob = turned("lid-red", ball(12), at, control, 22, 20);
  const boot = turned(trim, [[23, 48], [22, 62]], at, { weight: 0.55, plain: true }, 16, 16);
  return [
    turned(trim, fitted ? [[24, 48], [22, 51], [22, 62], [8.5, 62], [8.5, 49]] : [[0, 48], [24, 48], [24, 49], [22.7, 50], [21.8, 51], [21.8, 61], [21, 62], [8.5, 62], [8.5, 49], [0, 49]], at, { weight: 0.55, plain: true, line: boot.line }, fitted ? 9 : 20),
    turned(red, fitted ? [[8.2, 62], [11.7, 62], [11.7, 63.1], [8.2, 63.1]] : [[8.2, 62], [11.7, 62], [11.7, 63.1], [11, 64], [8.2, 64], [8.2, 62]], place(0, 0, z), {
      weight: 0.35, plain: true, tint: true, line: sheet(red, circle(11.7, 16), place()).mesh.rotateX(-Math.PI / 2).translate(0, 64, 0),
    }, fitted ? 8 : 14),
    sheet("hole", circle(8.45, 20), facing.top(0, 49, z), fine),
    facingOut(turned("lid-red", [[4.9, 46], [5.1, 59], [7.9, 91.2]], at, { ...control, line: shaft.line }, fitted ? 10 : 22), pivot),
    facingOut(fitted ? turned("lid-red", ball(6), at, { ...control, line: knob.line }, 10) : knob, pivot),
  ];
}

export function miniJoystick(lay?: Lay): Gadget {
  const exit: Vec3 = [0, 21, -58];
  const fitted = !!lay?.plug;
  return { pieces: [...base(fitted), ...switches(fitted), ...lever(fitted), ...miniLead("thec64-mini-joystick", exit, lay, "rubber", 17, 22)] };
}
