// The maker's flat displays, built from a row: the aluminium Cinema Displays, a flat panel with a plain frame, and the LED Cinema and Thunderbolt ones, black glass to the edge before a softly bulging back. Each stands on one bent sheet of aluminium.
// Sizes with the stand as the maker's pages give them; the picture's size from its diagonal. Borders and stands measured from straight photographs, the glass ones' stand and its cable hole from a photograph from behind. The thickness of the panel and how far its back bulges are estimated, and no picture read shows the back of an aluminium one.
import * as THREE from "three";
import { port } from "../ports.ts";
import { atDepth, bar, circle, facing, type Gadget, inset, lit, type Piece, place, type Point, rod, roundRect, shapeOf, sheet, skin, solid } from "../solid.ts";
import type { Vec3 } from "../kit.ts";
import { netSocket, usbSocket } from "./parts.ts";

interface Display {
  key: string;
  /** width, depth of the stand and height with it, and the picture, in millimetres */
  w: number;
  d: number;
  h: number;
  screen: readonly [number, number];
  /** black glass to the edge, with the sockets behind: three USB ones and on the Thunderbolt one more, or the Studio Display's four USB-C on its flat back */
  glass?: "led" | "thunderbolt" | "studio";
}

export const DISPLAYS: readonly Display[] = [
  { key: "apple-cinema-display-20-inch-aluminum", w: 471, d: 174, h: 410, screen: [431, 269] },
  { key: "apple-cinema-hd-display-23-inch-aluminum", w: 536, d: 187, h: 450, screen: [495, 309] },
  { key: "apple-cinema-hd-display-30-inch-aluminum", w: 688, d: 215, h: 543, screen: [646, 404] },
  { key: "led-cinema-display-24-inch", w: 573, d: 197, h: 478, screen: [517, 323], glass: "led" },
  { key: "led-cinema-display-27-inch", w: 650, d: 207, h: 491, screen: [598, 336], glass: "led" },
  { key: "apple-thunderbolt-display", w: 650, d: 207, h: 491, screen: [598, 336], glass: "thunderbolt" },
  { key: "studio-display-2022", w: 623, d: 168, h: 478, screen: [597, 336], glass: "studio" },
];

/** How far behind the glass front the back of a glass one stands, at a distance in from its edge: 11 mm at the rim, swelling to 30. */
const bulge = (inwards: number) => 30 - 19 * Math.exp(-inwards / 30);

/** The soft back: a fine field over the panel's outline, deeper away from the edges, with no ridge at the corners. Its rim is returned with it, for the wall up to the front. */
function dome(W: number, tall: number, mid: number, F: number): { field: THREE.BufferGeometry; rim: Point[] } {
  const [across, up, r] = [36, 28, 14];
  const points: Vec3[] = [];
  for (let j = 0; j <= up; j++)
    for (let i = 0; i <= across; i++) {
      // closer together towards the edges, where the back turns
      let x = (W / 2) * Math.sin((Math.PI / 2) * ((2 * i) / across - 1));
      let y = (tall / 2) * Math.sin((Math.PI / 2) * ((2 * j) / up - 1));
      const [cx, cy] = [Math.abs(x) - (W / 2 - r), Math.abs(y) - (tall / 2 - r)];
      if (cx > 0 && cy > 0) {
        const pull = Math.max(cx, cy) / Math.hypot(cx, cy);
        x = Math.sign(x) * (W / 2 - r + cx * pull);
        y = Math.sign(y) * (tall / 2 - r + cy * pull);
      }
      const [dx, dy] = [Math.max(0, W / 2 - Math.abs(x)), Math.max(0, tall / 2 - Math.abs(y))];
      points.push([x, y + mid, F - bulge(dx && dy ? (dx * dy) / Math.hypot(dx, dy) : 0)]);
    }
  const n = across + 1;
  const faces: number[] = [];
  for (let j = 0; j < up; j++)
    for (let i = 0; i < across; i++) {
      const k = j * n + i;
      faces.push(k, k + n, k + 1, k + 1, k + n, k + n + 1);
    }
  const field = new THREE.BufferGeometry();
  field.setAttribute("position", new THREE.Float32BufferAttribute(points.flat(), 3));
  field.setIndex(faces);
  field.computeVertexNormals();
  const edge = [
    ...Array.from({ length: across }, (_, i) => i),
    ...Array.from({ length: up }, (_, j) => j * n + across),
    ...Array.from({ length: across }, (_, i) => up * n + across - i),
    ...Array.from({ length: up }, (_, j) => (up - j) * n),
  ];
  return { field, rim: edge.map((k): Point => [points[k][0], points[k][1]]) };
}

/** The panel's shell: flat with rounded edges, or thin at the rim and swelling to the middle behind. */
function shell(W: number, tall: number, mid: number, F: number, glass: boolean, thick = 42): Piece[] {
  const outline = (by: number, r: number): Point[] => roundRect(W - 2 * by, tall - 2 * by, r, 6).map(([x, y]): Point => [x, y + mid]);
  if (!glass) return [solid("shell-silver", skin([atDepth(outline(3, 4), F - thick), atDepth(outline(1, 5), F - thick + 1), atDepth(outline(0, 6), F - thick + 3.5), atDepth(outline(0, 6), F - 1.6), atDepth(outline(0.5, 5.5), F - 0.5), atDepth(outline(1.6, 4.5), F)], 45), place(), { weight: 1.8 })];
  const { field, rim } = dome(W, tall, mid, F);
  const wall = skin([atDepth(rim, F - bulge(0)), atDepth(rim, F - 1.6), atDepth(inset(rim, 0.5), F - 0.5), atDepth(inset(rim, 1.6), F)], 45, [false, true]);
  const drawn = skin([atDepth(outline(0, 14), F - bulge(0)), atDepth(outline(0, 14), F)]);
  return [solid("shell-silver", wall, place(), { weight: 1.8, line: drawn }), solid("shell-silver", field, place(), { weight: 0, only: "mesh" })];
}

/** The stand, one sheet 8 mm thick: down and back from the hinge on the panel, bent sharply, and forward along the desk. The glass ones have a round hole for the cables, cut through. */
function stand(width: readonly [top: number, foot: number], hinge: readonly [z: number, y: number], rear: number, front: number, hole: boolean, pro?: { thick: number; opening: Point[] }): Piece[] {
  const [T, R] = [pro?.thick ?? 8, 22];
  const [zh, yh] = hinge;
  const corner: Point = [rear - 4, T / 2];
  const long = Math.hypot(corner[0] - zh, corner[1] - yh);
  const d: Point = [(corner[0] - zh) / long, (corner[1] - yh) / long];
  // the bend: where it leaves the leg, where it meets the desk, and the middle it turns about
  const half = Math.acos(-d[0]) / 2;
  const reach = R / Math.tan(half);
  const from: Point = [corner[0] - d[0] * reach, corner[1] - d[1] * reach];
  const to: Point = [corner[0] + reach, corner[1]];
  const centre: Point = [to[0], to[1] + R];
  const leg = long - reach;
  const at = (s: number) => width[0] + (width[1] - width[0]) * (s / leg);
  // the Pro Stand's plate has rounded top corners
  const top: Point[] = pro ? Array.from({ length: 10 }, (_, i): Point => { const a = Math.PI - (Math.PI / 2) * (i % 5) / 4 - (i < 5 ? 0 : Math.PI / 2); return [(i < 5 ? -1 : 1) * (width[0] / 2 - 10) + 10 * Math.cos(a), -10 + 10 * Math.sin(a)]; }) : [[-at(0) / 2, 0], [at(0) / 2, 0]];
  const flat: Point[] = [[-at(leg + 1) / 2, -leg - 1], [at(leg + 1) / 2, -leg - 1], ...top.reverse()];
  const cut = new THREE.ExtrudeGeometry(shapeOf(flat, pro ? [pro.opening] : hole ? [circle(27, 48, 0, -long * 0.5)] : []), { depth: T - 2.4, bevelThickness: 1.2, bevelSize: 1.2, bevelOffset: -1.2, bevelSegments: 2, curveSegments: 1 });
  cut.deleteAttribute("uv");
  cut.translate(0, 0, 1.2 - T / 2);
  const lean = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, -d[1], -d[0]), new THREE.Vector3(0, d[0], -d[1])).setPosition(0, yh, zh);
  // the bend and the foot, swept with rounded edges, its two front corners rounded
  const section = (z: number, y: number, tz: number, ty: number, wide: number): Vec3[] => roundRect(wide, T, 2.4, 3).map(([x, n]): Vec3 => [x, y + n * tz, z - n * ty]);
  const [a0, a1] = [Math.atan2(from[1] - centre[1], from[0] - centre[0]), -Math.PI / 2];
  const turn = a1 < a0 ? a1 + 2 * Math.PI - a0 : a1 - a0;
  const bend = Array.from({ length: 11 }, (_, i) => {
    const a = a0 + (turn * i) / 10;
    return section(centre[0] + R * Math.cos(a), centre[1] + R * Math.sin(a), -Math.sin(a), Math.cos(a), width[1]);
  });
  const end = Array.from({ length: 7 }, (_, i) => {
    const a = (Math.PI / 2) * (i / 6);
    return section(front - 14 + 14 * Math.sin(a), T / 2, 1, 0, width[1] - 28 + 28 * Math.cos(a));
  });
  return [solid("shell-silver", cut, lean, { weight: 1.4 }), solid("shell-silver", skin([...bend, ...end], 45), place(), { weight: 1.4 })];
}

const body = (row: Display) => (): Gadget => {
  const { w: W, d: D, h: H, screen: [sw, sh], glass } = row;
  const studio = glass === "studio";
  const tall = studio ? sh + 26 : glass ? sh + (W > 600 ? 58 : 49) : sh + 40;
  const [foot, F] = [H - tall, D * 0.2];
  const mid = foot + tall / 2;
  const at = (v: number, out = 0.05) => facing.front(0, mid + v, F + out);
  const face: Piece[] = [
    ...(glass ? [sheet("front-glass", roundRect(W - 4, tall - 4, 12, 5), at(0), { weight: 0.8 })] : []),
    // the picture, black glass under it
    sheet("black-glass", roundRect(sw, sh, 1, 1), at(0, 0.12), { weight: 0.6 }),
    lit(sw, sh, at(0, 0.2)),
    sheet("black-glass", circle(2.2, 16), at(glass ? sh / 2 + (tall - sh) / 4 : -sh / 2 - 10, 0.12), { weight: 0.3 }),
    // the aluminium frame stands a step before its picture
    ...(glass ? [] : [-1, 1].flatMap((s) => [
      bar("shell-silver", sw + 4, 1.6, 2, 0.6, place(0, mid + s * (sh / 2 + 0.9), F + 0.4), { weight: 0, only: "mesh" }, 1),
      bar("shell-silver", 1.6, sh + 4, 2, 0.6, place(s * (sw / 2 + 0.9), mid, F + 0.4), { weight: 0, only: "mesh" }, 1),
    ])),
  ];
  // the sockets, seen from behind at the lower left, on the bulge 40 mm up from the foot of the panel
  const back = (x: number) => facing.back(x, foot + 40, F - bulge(48) - 0.4);
  const sockets: Piece[] = !glass
    ? []
    : studio ? [0, 1, 2, 3].flatMap((i) => port("usb-c", facing.back(W * 0.36 - i * 17, foot + 40, F - 31.1).multiply(place(0, 0, 0, 0, 0, 90))))
    : [
      ...[0, 1, 2].flatMap((i) => usbSocket(back(W * 0.36 - i * 18).multiply(place(0, 0, 0, 0, 0, 90)))),
      ...(glass === "thunderbolt" ? [
        ...netSocket(back(W * 0.36 - 66)),
        ...port("firewire-800", back(W * 0.36 - 88)),
        ...port("mini-dp", back(W * 0.36 - 106)),
      ] : []),
    ];
  const hinge = mid - tall * (glass ? 0.03 : 0.12);
  const behind = F - (studio ? 31 : glass ? bulge(tall / 2 - tall * 0.03) : 42);
  return {
    pieces: [
      ...shell(W, tall, mid, F, Boolean(glass) && !studio, studio ? 31 : 42),
      ...face,
      ...sockets,
      ...stand(glass ? [W * 0.17, W * 0.26] : [W * 0.24, W * 0.34], [behind - 3, hinge], F + D * 0.3 - D, F + D * 0.3, Boolean(glass)),
      // the hinge the leg turns on
      bar("alu-dark", W * (glass ? 0.17 : 0.24), 7, 8, 3, place(0, hinge + 2, behind - 2), { weight: 0.8 }),
    ],
    prints: [{ id: "back", at: [0, foot + tall * 0.75, F - (studio ? 31.4 : glass ? 29.4 : 42.4)], turn: [0, 180, 0], w: 140, h: 40 }],
  };
};

/** The 32 inch one on its Pro Stand, at its lowest: a black glass front with a thin even border, and an aluminium back pierced by two bands of round hollows in a staggered lattice round a smooth middle. The stand's sizes are estimated. */
function lattice(): Gadget {
  const [W, H] = [718.8, 411.5];
  // the glass and, 27.9 behind it, the back
  const [F, B] = [-30, -57.9];
  const mid = 533 - H / 2;
  const outline = (by: number): Point[] => roundRect(W - 2 * by, H - 2 * by, 4 - by / 2, 4).map(([x, y]): Point => [x, y + mid]);
  // seven rows to a band, 31 and 30 by turns
  const holes: Point[] = [1, -1].flatMap((band) => Array.from({ length: 7 }, (_, j) => Array.from({ length: 31 - (j % 2) }, (_, i): Point => [(i - (30 - (j % 2)) / 2) * 23, mid + band * (H / 2 - 13 - j * 19.9)])).flat());
  const bowl = skin([atDepth(circle(5.6, 8), B + 4.2), atDepth(circle(9.5, 8), B)], 80, [false, false]);
  const socket = (x: number) => facing.back(x, mid, B - 0.1);
  const back: Piece[] = [
    sheet("shell-silver", outline(1.4), facing.back(0, 0, B), { holes: holes.map(([x, y]) => circle(9.5, 8, x, y)), weight: 0 }),
    // black behind each band, seen through the hollows
    ...[1, -1].map((band) => sheet("hole", roundRect(W - 10, 142, 1, 1), facing.back(0, mid + band * (H / 2 - 72.7), B + 4.2), { weight: 0, only: "mesh" })),
    ...holes.map(([x, y]) => solid("brushed-silver", bowl, place(x, y, 0), { weight: 0, only: "mesh" })),
    // the four sockets, upright slots in a row
    ...[0, 1, 2, 3].map((i) => sheet("hole", roundRect(3.2, 9, 1.6, 4), socket(-110 - i * 17), { weight: 0.3 })),
    // where the stand takes hold, a shallow ring in the middle
    sheet("rack-alu", circle(21, 40), facing.back(0, mid, B - 0.05), { weight: 0.5 }),
    sheet("shell-silver", circle(17, 40), facing.back(0, mid, B - 0.1), { weight: 0.3 }),
  ];
  return {
    pieces: [
      solid("shell-silver", skin([atDepth(outline(1.4), B), atDepth(outline(0.3), B + 0.5), atDepth(outline(0), B + 1.5), atDepth(outline(0), F - 1.2), atDepth(outline(0.35), F - 0.35), atDepth(outline(1.2), F)], 45, [false, true]), place(), { weight: 1.8 }),
      sheet("front-glass", outline(1.6), facing.front(0, 0, F + 0.05), { weight: 0.8 }),
      sheet("black-glass", roundRect(701, 394, 1, 1), facing.front(0, mid, F + 0.1), { weight: 0.6 }),
      lit(701, 394, facing.front(0, mid, F + 0.2)),
      ...back,
      // the joint the panel takes hold of, the plate with its long opening, and the foot
      rod("shell-silver", 34, 44, place(0, mid, B - 22, 90), { weight: 0.8 }, 40),
      rod("alu-dark", 36, 4, place(0, mid, B - 43, 90), { weight: 0, only: "mesh" }, 40),
      ...stand([165, 165], [B - 51, 418], B - 51, F + 145, false, { thick: 12, opening: roundRect(37, 120, 18.4, 10).map(([x, y]): Point => [x, y - 168]) }),
    ],
    prints: [{ id: "back", at: [220, mid, B - 0.3], turn: [0, 180, 0], w: 140, h: 40 }],
  };
}

export const DISPLAY_GADGETS: Readonly<Record<string, () => Gadget>> = { ...Object.fromEntries(DISPLAYS.map((row) => [row.key, body(row)])), "pro-display-xdr": lattice };
