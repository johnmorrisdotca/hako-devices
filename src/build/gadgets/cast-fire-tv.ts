import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { atDepth, bar, circle, dots, facing, grid, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud, surface } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { printed } from "./printed.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const drawing = { only: "drawing", weight: 0.5 } as const;
type Frame = ReturnType<typeof place>;

function hdmiPlug(at: Frame): Piece[] {
  const length = 9.5;
  const half = 2.275;
  const shell: Point[] = [
    [5.3, -half],
    [5.53, -2.2],
    [6.92, -0.65],
    [7, -0.42],
    [7, 1.95],
    [6.91, 2.18],
    [6.68, half],
    [-6.68, half],
    [-6.91, 2.18],
    [-7, 1.95],
    [-7, -0.42],
    [-6.92, -0.65],
    [-5.53, -2.2],
    [-5.3, -half],
  ];
  const inside = inset(shell, 0.3);
  const windows = [-2.65, 2.65].map((x) => roundRect(1.7, 1.7, 0.3, 1).map(([u, v]): Point => [x + u, v + 0.3]));
  const underside = at.clone().multiply(facing.bottom(0, -half, length / 2));
  const tip = at.clone().multiply(place(0, 0, length));
  return [
    solid("steel", surface([atDepth(shell, 0), atDepth(shell, length), atDepth(inside, length), atDepth(inside, 0)]), at, {
      weight: 1,
      line: skin([atDepth(shell, 0), atDepth(shell, length)]),
    }),
    solid("steel", layer(roundRect(10.6, length, 0.3, 1), 0, 0.3, windows), underside, mesh),
    ...windows.map((window) => sheet("hole", window, underside, { ...drawing, lift: 0.02 })),
    sheet("hole", inside, tip, { ...drawing, lift: 0.02 }),
    bar("bezel", 10.5, 3.7, length - 1, 0.3, at.clone().multiply(place(0, 0, (length - 1) / 2)), mesh, 1),
    bar("plastic-black", 10.4, 1.45, 0.65, 0.3, at.clone().multiply(place(0, 0, length - 0.8)), { weight: 0.4 }, 1),
    dots("gold", 0.19, [grid(10, 2, 1, 0.92)[0], grid(9, 2, 1, 0.92)[1]], at.clone().multiply(place(0, 0, length - 0.48)), { seg: 6, only: "mesh" }),
  ];
}

interface Socket {
  x: number;
  y: number;
  mouth: Point[];
  fittings: Piece[];
}

function sockets(at: Frame, width: number, height: number, ports: readonly Socket[]): Piece[] {
  const holes = ports.map(({ x, y, mouth }) => mouth.map(([u, v]): Point => [x + u, y + v]));
  return [
    sheet("plastic-black", roundRect(width, height, 0), at, { ...mesh, holes, lift: 0 }),
    ...ports.flatMap(({ x, y, mouth, fittings }) => {
      const frame = at.clone().multiply(place(x, y));
      const rim = [...mouth, mouth[0]];
      const inner = inset(mouth, 0.3);
      const well = [...inner, inner[0]];
      return [
        solid("bezel", surface([atDepth(rim, 0), atDepth(well, -0.3), atDepth(well, -3.4)]), frame, mesh),
        sheet("hole", inner, frame, { ...mesh, lift: -3.39 }),
        sheet("hole", mouth, frame, { ...drawing, lift: 0.03 }),
        ...fittings.map((piece) => ({ ...piece, at: frame.clone().multiply(piece.at) })),
      ];
    }),
  ];
}

const microUsb: Socket = {
  x: 0,
  y: 0,
  mouth: [
    [3.95, -0.35],
    [3.95, 1.3],
    [3.65, 1.6],
    [-3.65, 1.6],
    [-3.95, 1.3],
    [-3.95, -0.35],
    [-2.95, -1.6],
    [2.95, -1.6],
  ],
  fittings: [bar("steel", 6, 0.6, 2.9, 0.3, place(0, 0.5, -1.94), mesh, 1)],
};

/** `maker` prints the maker's name on the top, where a photograph shows it; the arrow under it is a picture and is left out. */
function stick(length: number, width: number, height: number, radius: number, face: Material, maker = false): Making {
  return () => {
    const end = length / 2;
    const half = height / 2;
    const section = roundRect(width, height, radius, 3);
    const rail = width / 2 - radius;
    const body: Point[] = [
      ...section.slice(0, 12),
      [-rail + 0.35, -half + 0.35],
      [rail - 0.35, -half + 0.35],
      ...section.slice(12),
    ];
    const inside = end - 1.35;
    const nose = facing.right(end, half, 0);
    return {
      pieces: [
        solid(face, surface([atDepth(body, -inside), atDepth(body, inside)]), facing.left(0, half, 0), {
          weight: 1.8,
          line: skin([atDepth(section, end), atDepth(section, -end)]),
        }),
        ...sockets(facing.front(0, half, width / 2), inside * 2, height - radius * 2, [microUsb]),
        ...[-1, 1].flatMap((side) => {
          const cap = place(side * inside, half, 0, 0, side * 90, 0);
          return [
            pushed("bezel", inset(section, 0.35), 0.35, 0.1, cap, mesh, 1),
            pushed(face, section, 1, 0.4, cap.clone().multiply(place(0, 0, 0.35)), mesh, 2),
          ];
        }),
        ...(maker ? printed("grey-shade", "amazon", 6, facing.top(0, height, 0), { wide: 25, weight: 0.16 }) : []),
        ...hdmiPlug(nose),
      ],
    };
  };
}

const power: Socket = {
  x: -43,
  y: 0,
  mouth: circle(4.2, 16),
  fittings: [stud("steel", 0.85, 2.9, 0.3, place(0, 0, -3.4), mesh, 10)],
};
const hdmi: Socket = {
  x: -21,
  y: 0,
  mouth: [
    [7.6, -1],
    [7.6, 2.8],
    [-7.6, 2.8],
    [-7.6, -1],
    [-5.6, -3.2],
    [5.6, -3.2],
  ],
  fittings: [bar("plastic-char", 10.4, 1.2, 2.7, 0.3, place(0, 0.2, -2), mesh, 1)],
};
const optical: Socket = {
  x: -2,
  y: 0,
  mouth: roundRect(10, 9, 0.7, 2),
  fittings: [bar("plastic-char", 8.4, 7.4, 1.2, 0.45, place(0, 0, -2.8), mesh, 1)],
};
const ethernet: Socket = {
  x: 19,
  y: 0,
  mouth: [
    [7.4, -2.8],
    [7.4, 6.3],
    [-7.4, 6.3],
    [-7.4, -2.8],
    [-3.4, -2.8],
    [-3.4, -6.3],
    [3.4, -6.3],
    [3.4, -2.8],
  ],
  fittings: [dots("gold", 0.26, grid(8, 1, 1.1, 1), place(0, 4.7, -3.35), { seg: 6, only: "mesh" })],
};
const usb: Socket = {
  x: 42,
  y: 0,
  mouth: roundRect(14.4, 6.8, 0.6, 2),
  fittings: [bar("plastic-char", 11.8, 1.8, 2.8, 0.3, place(0, 0.9, -1.95), mesh, 1)],
};
const card: Socket = { x: 19, y: 0, mouth: roundRect(12, 2.2, 0.55, 2), fittings: [] };

function box(ports: readonly Socket[], maker = false): Making {
  return () => {
    const width = 115;
    const height = 18;
    const plan = roundRect(width, width, 1.5, 3);
    const walls = [...plan.slice(4), ...plan.slice(0, 4)];
    const base = 1.6;
    const lid = 1.2;
    const band = height - base - lid;
    return {
      pieces: [
        stood("plastic-black", plan, base, 0.7, place(), mesh, 2),
        solid("plastic-gloss", surface([atDepth(walls, 0), atDepth(walls, band)]), facing.top(0, base, 0), {
          weight: 1.8,
          line: skin([atDepth(plan, -base), atDepth(plan, height - base)]),
        }),
        stood("plastic-black", plan, lid, 0.55, place(0, height - lid, 0), mesh, 2),
        ...sockets(facing.back(0, base + band / 2, -width / 2), width - 3, band, ports),
        ...(maker ? printed("grey-shade", "amazon", 9, facing.top(0, height, 0), { wide: 36, weight: 0.15 }) : []),
        sheet("bezel", roundRect(6, 0.65, 0.3, 2), facing.front(0, 4, width / 2), { weight: 0.3, lift: 0.02 }),
      ],
    };
  };
}

const third = stick(76.5, 30, 13, 1.8, "plastic-black");
const fourK = stick(89.5, 30, 14, 1.8, "plastic-black");

export const FIRE_TV_GADGETS: Record<string, Making> = {
  "amazon-fire-tv-stick-1st-generation": stick(75.5, 25.4, 11.8, 1.6, "plastic-char", true),
  "amazon-fire-tv-stick-2nd-generation": stick(76.5, 30, 12.6, 1.7, "plastic-char", true),
  "amazon-fire-tv-stick-3rd-generation": third,
  "amazon-fire-tv-stick-lite": third,
  "amazon-fire-tv-stick-4k": fourK,
  "amazon-fire-tv-stick-4k-max": fourK,
  "amazon-fire-tv-1st-generation": box([power, hdmi, optical, ethernet, usb], true),
  "amazon-fire-tv-2nd-generation": box([power, hdmi, { ...ethernet, x: -1 }, card, usb]),
};
