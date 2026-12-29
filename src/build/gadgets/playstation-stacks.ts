import type { Material, Vec3 } from "../kit.ts";
import { atHeight, bar, circle, facing, type Gadget, inset, type Piece, place, roundRect, sheet, skin, solid } from "../solid.ts";
import { button } from "./controllers.ts";
import { seam, usbSocket } from "./parts.ts";
import { detail } from "./playstation-controls.ts";
import { cap, face, port, well } from "./playstation-faces.ts";

function slot(at: ReturnType<typeof place>, w: number, h: number): Piece[] {
  const opening = roundRect(w, h, 0.7, 1);
  return [
    face("console-night", inset(opening, -1), 1.6, [opening], at, 0.35),
    sheet("hole", opening, at, { ...detail, lift: -1.55 }),
  ];
}

function stack(pro: boolean): Gadget {
  const width = pro ? 328 : 287;
  const depth = pro ? 295 : 264;
  const height = pro ? 55 : 39;
  const lean = pro ? 0.57 : 0;
  const radius = pro ? 6 : 11;
  const mat: Material = pro ? "pro-shell" : "slim-shell";
  const plan = roundRect(width, depth - height * lean, radius, 4);
  const front = (y: number) => depth / 2 - lean * y;
  const back = (y: number) => front(y) - depth + height * lean;
  const slab = (low: number, high: number) => {
    const row = (y: number, edge: number): Vec3[] =>
      atHeight(inset(plan, edge), y).map(([x, h, z]) => [x, h, z + (height / 2 - y) * lean]);
    const sections = [row(low, 0.85), row(low + 0.85, 0), row(high - 0.85, 0), row(high, 0.85)];
    return solid(mat, skin(sections, 42), place(), {
      plain: true, weight: 1.4, line: skin([row(low, 0), row(high, 0)]),
    });
  };
  const bottom = pro ? 14 : 20;
  const top = pro ? 41 : 27;
  const gap = pro ? 37.5 : 23.5;
  const recess = front(gap) - (pro ? 9 : 7);
  const pieces: Piece[] = [
    slab(0, bottom), slab(top, height),
    bar("console-night", width - 13, top - bottom + 1, recess - back(gap) - 6, 2,
      place(0, (top + bottom) / 2, (recess + back(gap) + 6) / 2), { weight: 0.7, plain: true }, 1),
  ];
  if (pro) pieces.push(slab(20.5, 34.5));
  const drive = pro ? -76 : -63;
  const usb = pro ? [99, 132] : [31, 121];
  const openings = [well(drive, 0, 128, 2.4, 1.1), ...usb.map((x) => well(x, 0, 14.6, 6.1, 0.6))];
  const at = facing.front(0, gap, recess + 1.8);
  pieces.push(
    face("console-soot", roundRect(width - 16, 6.9, 1, 2), 1.8, openings, at, 0.3),
    sheet("hole", roundRect(128, 2.4, 1.1, 2), facing.front(drive, gap, recess), { weight: 0.65 }),
    ...usb.flatMap((x) => usbSocket(facing.front(x, gap, recess))),
  );
  if (pro) {
    for (const [i, name] of ["power", "eject"].entries()) {
      const x = i ? 46 : -133;
      const key = facing.front(x, 18, front(18) - 1);
      const mark = facing.front(x, 18, front(18) + 0.4);
      const ink = { ...detail, mat: "console-silver" as const, press: { names: [name], travel: 0.5 } };
      pieces.push(cap(name, key, 26, 2.3, "console-slate"));
      if (i) pieces.push(seam([[-1, -0.4], [0, 0.6], [1, -0.4], [-1, -0.4]], 0.22, mark, ink));
      else pieces.push(seam([[-0.4, 0.4], [-0.65, 0], [-0.4, -0.5], [0.4, -0.5], [0.65, 0], [0.4, 0.4]], 0.22, mark, ink),
        seam([[0, 0.1], [0, 0.8]], 0.22, mark, ink));
    }
  } else {
    const power = facing.top(-124, bottom, 123);
    const eject = facing.top(-104, bottom, 123);
    pieces.push(sheet("hole", roundRect(18, 7, 3, 3), power, detail),
      cap("power", power, 16, 5.8, "console-cinder"),
      ...button("eject", 0.5, "console-cinder", 3.3, 1.2, eject, { seg: 14, edge: 0.45 }),
      seam([[-1.5, -0.6], [0, 1], [1.5, -0.6], [-1.5, -0.6]], 0.35, facing.top(-104, 21.2, 123),
        { ...detail, mat: "console-silver", press: { names: ["eject"], travel: 0.5 } }));
  }
  const rear = back(gap) + 4;
  const socket = (x: number) => facing.back(x, 9, back(9) - 1.6).multiply(place(0, 0, 0, Math.atan(lean) * 180 / Math.PI));
  const deck = facing.back(0, gap, rear).multiply(place(0, 0, 0, Math.atan(lean) * 180 / Math.PI));
  const vents = Array.from({ length: 28 }, (_, i) => well((i - 13.5) * 4.7, 0, 2.4, 4.6, 0.55));
  pieces.push(
    face("console-cinder", roundRect(138, 6.1, 1, 2), 2, vents, deck, 0.4),
    sheet("hole", roundRect(136, 5.1, 0.8, 2), deck, { ...detail, lift: -1.95 }),
    ...port("power", socket(103)),
    ...port("net", socket(-89)),
    ...port("hdmi", socket(-57)),
    // the camera's own socket, not one of the shared kinds
    ...slot(socket(-73), 11, 4.4),
  );
  // the Pro has an optical sound output and a third USB socket at the back; the Slim has neither
  if (pro) pieces.push(...port("usb", socket(-122)), ...slot(socket(-35), 8.6, 8.4));
  return { pieces };
}

export const ps4Slim = () => stack(false);
export const ps4Pro = () => stack(true);
