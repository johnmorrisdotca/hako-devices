// Projectors: one for a home cinema, one for 16 mm film with two reels, one for slides in a round tray, a school's overhead projector and one that fits a pocket. Our own designs of ordinary
// kinds, for no maker in particular; data/drawn-from.json says which followed a photograph. Millimetres: x across from the middle, y up from the table, z towards the reader.
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { cut, on, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import { turning } from "../moving-nodes.ts";
import { port } from "../ports.ts";
import { bar, circle, dots, facing, grid, type Piece, place, type Point, pushed, rod, roundRect, sheet, skin, solid, stood, stud, turned, wire } from "../solid.ts";
import { printed } from "./printed.ts";
import { back, chip, film, lens, louvres, lying, quiet, reel } from "./projector-parts.ts";

const feet = (x: number, z: number, high: number, r = 12): Piece[] => [-1, 1].flatMap((i) => [-1, 1].map((k) => turned("rubber", [[r * 0.8, 0], [r, 1], [r, high]], place(i * x, 0, k * z), { weight: 0.7, plain: true }, 20, 10)));

export const cinemaProjector: Making = () => {
  const plan = roundRect(470, 400, 46, 10);
  const front = facing.front(0, 92, 200);
  return {
    pieces: [
      ...feet(190, 155, 14, 17),
      stood("projector-shell", plan, 118, 9, place(0, 12, 0), { weight: 2 }), stood("projector-shell", roundRect(462, 392, 44, 10), 30, 12, place(0, 132, 0), { weight: 1.6 }),
      // the dark seam round the middle, and the slats either side of the lens
      stood("plastic-black", roundRect(463, 393, 44, 10), 4, 0, place(0, 129, 0), { weight: 0.6 }),
      ...[-1, 1].flatMap((side) => louvres("projector-shell", 98, 86, 12, on(front, side * 131, -18), { out: 5 })),
      // the lens in its shallow round well
      lying("projector-shell", [[84, 0], [84, 5], [80, 9], [70, 9], [64, 3], [63, 1]], on(front, 0, -14), { weight: 1.4 }), sheet("plastic-gloss", circle(64, 48), on(front, 0, -14), { weight: 0.5, lift: 1.2 }),
      ...lens(on(front, 0, -14, 1), 54, 27, { ribs: 60 }),
      // the lights that say it is on, and the window of the remote control
      ...[0, 1].map((k) => sheet(k ? "led-green" : "led-power", circle(1.7, 12, 186 + 9 * k, 55), front, { weight: 0.3, lift: 0.5, tint: true })), sheet("black-glass", circle(6, 24, -188, 50), front, { weight: 0.4, lift: 0.4 }),
      // the pad and buttons on top, and the lid of the lens shift
      ...[[0, 0], [15, 0], [-15, 0], [0, 15], [0, -15]].map(([x, z], k) => stud("plastic-black", k ? 4.4 : 6, 1.8, 0.6, facing.top(150 + x, 162, 90 + z), { weight: 0.5 }, 20)), ...[-28, 28].map((x) => stud("plastic-black", 4, 1.4, 0.5, facing.top(150 + x, 162, 116), { weight: 0.5 }, 18)),
      chip("projector-shell", roundRect(120, 56, 8), 1.2, 0.5, facing.top(0, 162, 128), { weight: 0.7 }),
      // the hot air's way out on both sides
      ...louvres("projector-shell", 210, 78, 11, facing.right(235, 72, 0), { out: 5 }), ...louvres("projector-shell", 210, 78, 11, facing.left(-235, 72, 0), { out: 5 }),
      // the sockets on the back
      sheet("plastic-black", roundRect(330, 66, 6), facing.back(0, 72, -200), { weight: 0.7, lift: 0.3 }),
      ...([["hdmi", -118], ["hdmi", -88], ["usb-a", -54], ["ethernet", -18], ["audio", 14]] as const).flatMap(([kind, x]) => port(kind, facing.back(x, 76, -200.4))),
      pushed("plastic-black", roundRect(32, 25, 3), 2.6, 0.6, facing.back(122, 72, -200), { weight: 0.6 }), ...port("mains-c14", facing.back(122, 72, -202.7)),
    ],
  };
};

export const filmProjector: Making = () => {
  // the works are on the side that faces the reader; the light leaves to the left
  const [feed, take] = [place(-62, 344, 18), place(150, 178, 18)];
  const [upper, lower] = [place(-104, 232, 4), place(-104, 84, 4)];
  const wheel = (name: string, at: THREE.Matrix4) => turning(name, at, [
    lying("clock-steel", [[4, 0], [4, 2], [13, 2], [13, 5], [11, 6], [11, 18], [13, 19], [13, 22], [4, 22]], at, { weight: 0.7 }, 24, 14),
    solid("clock-steel", mergeGeometries(upTo(12).map((k) => new THREE.BoxGeometry(1, 2.4, 1.6).translate(0, 13.4, 20.4).rotateZ((Math.PI * k) / 6))), at, { only: "mesh" }), stud("plastic-black", 5, 5, 1, on(at, 0, 0, 22), { weight: 0.5 }, 18),
    bar("clock-steel", 1.2, 8, 0.6, 0, on(at, 0, 0, 27), { only: "mesh" }),
  ]);
  const arm = (a: Point, b: Point, wide: number, z: number): Piece => {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    return chip("film-paint", roundRect(wide, Math.hypot(dx, dy) + wide, wide / 2, 6), 12, 3, place((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z, 0, 0, (Math.atan2(-dx, dy) * 180) / Math.PI), { weight: 1.4 });
  };
  const roller = (x: number, y: number): Piece[] => [lying("plastic-black", [[3, 0], [7, 1], [7, 4], [5.4, 5], [5.4, 18], [7, 19], [7, 22], [3, 23]], place(x, y, 4), { weight: 0.6, plain: true }, 12, 10)];
  const vent = Array.from({ length: 7 }, (_, k) => k);
  return {
    pieces: quiet([
      // the base, the case of the works and the lamp house behind it
      ...feet(120, 70, 8, 11).map((piece) => ({ ...piece, at: place(-30, 0, -46).multiply(piece.at) })),
      stood("film-paint-dark", roundRect(288, 180, 14, 5), 34, 5, place(-30, 7, -46), { weight: 1.8 }),
      pushed("film-paint", roundRect(216, 218, 16, 6), 112, 6, place(-34, 148, -110), { weight: 2 }), chip("film-paint-dark", roundRect(196, 198, 10, 5), 2.4, 1, place(-34, 148, 1.2), { weight: 0.8 }),
      // the lamp house: a finned box on the works, light in its slits
      pushed("film-paint", roundRect(78, 92, 8, 5), 26, 4, place(22, 158, 3), { weight: 1.4 }), ...vent.flatMap((k) => [sheet("lamp-slit", roundRect(50, 3, 1.4, 3), place(22, 132 + 9 * k, 29), { weight: 0.4, tint: true }), bar("film-paint-dark", 54, 2, 5, 0, place(22, 136.6 + 9 * k, 30), { only: "mesh" })]),
      ...louvres("film-paint-dark", 120, 70, 9, facing.back(-34, 170, -110), { out: 4 }),
      // the gate and the lens in its sliding mount
      chip("clock-steel", roundRect(22, 74, 3), 24, 1.4, place(-92, 158, 3), { weight: 1 }), bar("lamp-slit", 1, 10, 10, 0, place(-103.4, 158, 16), { only: "mesh" }), chip("film-paint-dark", roundRect(40, 44, 5), 30, 2, place(-124, 158, 1), { weight: 1.1 }),
      ...lens(place(-140, 158, 16, 0, -90, 0), 21, 62, { barrel: "clock-steel", light: "lens-warm", ribs: 20, seg: 28 }), stud("plastic-black", 7, 9, 1.4, place(-124, 172, 31), { weight: 0.6 }, 20),
      // the arms, the reels and the film from one to the other
      arm([-62, 344], [-40, 240], 26, -8), arm([150, 178], [54, 100], 26, -8), rod("clock-steel", 4, 24, feed.clone().multiply(place(0, 0, -6, 90, 0, 0)), { only: "mesh" }), rod("clock-steel", 4, 24, take.clone().multiply(place(0, 0, -6, 90, 0, 0)), { only: "mesh" }),
      ...turning("reel-feed", feed, reel(130, 98, 17, feed)), ...turning("reel-take-up", take, reel(130, 58, 17, take)),
      ...wheel("sprocket-upper", upper), ...wheel("sprocket-lower", lower), ...roller(-120, 214), ...roller(-84, 104), ...roller(-60, 62), ...roller(12, 60),
      film("film-strip", [[-159, 326], [-150, 280], [-122, 244], [-113, 226], [-120, 207], [-128, 200], [-126, 190], [-108, 186], [-104, 176], [-104, 158], [-104, 138], [-110, 128], [-124, 122], [-126, 108], [-114, 96], [-108, 71], [-92, 66], [-60, 55], [12, 53], [80, 82], [122, 128]], 16, place(0, 0, 7)),
      // the knobs, the plate that says which way it runs, the handle and the lead
      ...[[-10, 78], [22, 78], [54, 78]].flatMap(([x, y], k) => [stud("plastic-black", k ? 9 : 12, 11, 1.6, place(x, y, 3.4), { weight: 0.8 }, 24), bar("clock-steel", 1.4, k ? 9 : 12, 0.6, 0, place(x, y + 2, 14.8, 0, 0, k * 40 - 40), { only: "mesh" })]),
      ...printed("dial-grey", "LAMP", 4.4, place(-10, 97, 3.6)), ...printed("dial-grey", "MOTOR", 4.4, place(24, 93, 3.6)), ...printed("dial-grey", "SOUND", 4.4, place(56, 93, 3.6), { only: "mesh" }), ...printed("dial-grey", "16 MM", 7, place(20, 222, 3.6)),
      wire("plastic-black", [[-2, 256, -52], [4, 284, -52], [18, 292, -52], [46, 292, -52], [60, 284, -52], [62, 256, -52]], 6.5, { weight: 1 }, 18, 7),
    ], 1, 0.55),
  };
};

const SLIDES = 80;
export const slideProjector: Making = () => {
  const top = 92;
  const tray = place(0, top + 2, -14, -90, 0, 0);
  const each = (k: number) => (-2 * Math.PI * k) / SLIDES;
  const mount = mergeGeometries(upTo(SLIDES).filter((k) => k % 27 !== 13).map((k) => new THREE.BoxGeometry(1.7, 42, 39 + ((k * 7) % 3) * 0.6).translate(0, 87, 24).rotateZ(each(k))));
  const fins = mergeGeometries(upTo(SLIDES).map((k) => new THREE.BoxGeometry(1, 5, 34).translate(0, 115.4, 18).rotateZ(each(k + 0.5))));
  const panel = place(140, 47, 0, 0, 90, 0).multiply(place(0, 0, 0, -24, 0, 0));
  return {
    pieces: quiet([
      ...feet(104, 100, 9, 10),
      // the case, narrower at the foot, its right side leaning back under the controls
      solid("projector-shell", skin([[8, 0.93], [12, 0.95], [top - 22, 1], [top - 4, 1], [top, 0.985]].map(([y, k]) => roundRect(270 * k, 264 * k, 14, 4).map(([x, z]): [number, number, number] => [x + (x > 0 ? (top - y) * 0.18 - 8 : 0), y, -z])), 30), place(), { weight: 2 }),
      lying("projector-shell", [[128, 0], [128, 1], [124, 3], [121, 3]], tray, { weight: 0.8 }),
      // the lens on the front, the button that puts the slide out, the switch, the focus wheel
      lying("plastic-black", [[36, 0], [36, 2], [33, 4], [29, 4]], facing.front(0, 50, 130), { weight: 0.8 }), ...lens(facing.front(0, 50, 126), 27, 34, { light: "lens-warm", ribs: 36 }), sheet("dial-grey", circle(26, 40), facing.front(0, 50, 160), { holes: [circle(25, 40)], only: "mesh" }),
      chip("plastic-black", roundRect(178, 62, 6), 2, 0.8, panel, { weight: 0.8 }), ...[[-66, 9], [-38, 9]].flatMap(([x, y], k) => [chip("projector-grey", roundRect(19, 15, 2), 3.4, 1, on(panel, x, y, 2), { weight: 0.6 }), sheet("flip-ink", k ? [[-3, -3], [4, 0], [-3, 3]] : [[3, 3], [-4, 0], [3, -3]], on(panel, x, y, 5.4), { weight: 0, tint: true })]),
      chip("projector-grey", roundRect(24, 11, 2), 4, 1, on(panel, -4, 9, 2), { weight: 0.6 }), sheet("led-power", circle(1.8, 12, 16, 9), on(panel, 0, 0, 2), { weight: 0.3, tint: true }),
      stud("projector-grey", 21, 9, 2, on(panel, 54, 0, 2), { weight: 0.9 }, 40), bar("flip-ink", 1.6, 13, 0.4, 0, on(panel, 54, 11, 11), { only: "mesh" }),
      ...printed("flip-ink", "FOCUS", 4, on(panel, 18, -20, 2)), ...printed("flip-ink", "SELECT", 4, on(panel, -52, -12, 2)), ...printed("flip-ink", "FAN  LOW  HIGH", 3, on(panel, -4, -5, 2)),
      ...louvres("projector-shell", 150, 46, 7, facing.left(-129, 46, 0), { out: 4 }), ...louvres("projector-shell", 120, 40, 6, facing.back(0, 46, -128), { out: 4 }),
      // the tray, one step for each slide
      ...turning("tray", tray, [
        lying("slide-tray", [[62, 0], [118.6, 0], [118.6, 7], [117, 8], [117, 36], [115, 36], [115, 5], [63, 5]], tray, { weight: 1.6 }, 80), solid("slide-tray", fins, tray, { only: "mesh" }),
        solid("slide-mount", mount, tray, { only: "mesh" }), lying("slide-mount", [[66, 5], [108, 5], [108, 43], [66, 43]], tray, { only: "drawing", weight: 0.9 }), cut("dial-grey", circle(107, 64), [circle(67, 48)], 0.2, on(tray, 0, 0, 43), { only: "drawing", weight: 0.4 }),
        lying("plastic-black", [[44, 1], [64, 1], [64, 45], [66, 47], [66, 53], [62, 55], [50, 55], [47, 52], [46, 20], [44, 4]], tray, { weight: 1.2 }, 56), lying("slide-tray", [[0.1, 1.2], [44, 1.2], [44, 3]], tray, { weight: 0.5 }, 32),
        ...upTo(8).map((k) => { const a = (k * Math.PI) / 4; return printed("dial-ink", `${k * 10 || 80}`, 5, tray.clone().multiply(place(118.8 * Math.sin(a), 118.8 * Math.cos(a), 3.6, 0, 0, (-k * 180) / 4)).multiply(place(0, 0, 0, -90, 180, 0)), { only: "mesh" }); }).flat(),
      ]),
    ], 0.75),
  };
};

export const overheadProjector: Making = () => {
  const stage = 246;
  const head = place(0, 640, -8);
  const plate: Point[] = [[-62, -96], [62, -96], [62, 96], [-62, 96]];
  const cheek: Point[] = [[-66, -22], [82, -22], [82, 4], [44, 92], [-66, -14]]; // [z, y]
  // the mirror leans over the lens at half a right angle, its face down and forward
  const tilt = place(0, 690, 8, 45, 0, 0);
  return {
    pieces: [
      ...feet(150, 140, 12, 13),
      // the box of the lamp and its fan, and the pale frame round the glass
      stood("projector-grey", roundRect(352, 330, 8, 4), 176, 3, place(0, 10, 0), { weight: 2 }), stood("projector-white", roundRect(380, 356, 7, 4), 6, 1.6, place(0, 184, 0), { weight: 1.2 }), stood("projector-white", roundRect(366, 342, 6, 4), stage - 190, 3, place(0, 190, 0), { weight: 1.8 }),
      sheet("plastic-black", roundRect(306, 294, 3), facing.top(0, stage, 0), { weight: 0.5, lift: 0.3 }), sheet("stage-light", roundRect(294, 284, 40, 1), facing.top(0, stage, 0), { weight: 0.6, lift: 0.7, tint: true }),
      // the rings of the flat lens under the glass
      ...upTo(11).map((k) => sheet("stage-lines", circle(12 + 12.4 * k, 56), facing.top(0, stage, 0), { holes: [circle(11.2 + 12.4 * k, 56)], only: "mesh", lift: 0.95 })), sheet("clock-glass", roundRect(306, 294, 3), facing.top(0, stage, 0), { only: "mesh", lift: 2.4 }),
      ...[-1, 1].map((k) => stud("clock-steel", 3, 0.8, 0.3, facing.front(k * 100, 218, 171), { weight: 0.3 }, 14)),
      // the switch, the vents and the handles let into the sides
      chip("projector-white", roundRect(46, 40, 3), 3, 1, facing.front(-128, 150, 165), { weight: 0.8 }), chip("cooler-white", roundRect(18, 30, 2), 4, 1.2, facing.front(-139, 150, 167).multiply(place(0, 0, 0, 5, 0, 0)), { weight: 0.6 }), sheet("led-green", roundRect(12, 4, 1), facing.front(-117, 158, 168), { weight: 0.3, tint: true }),
      ...printed("dial-ink", "I", 5, facing.front(-139, 156, 171), { only: "mesh" }), ...printed("dial-ink", "O", 5, facing.front(-139, 144, 171), { only: "mesh" }),
      ...([[facing.right, 176], [facing.left, -176]] as const).flatMap(([side, x]): Piece[] => [...louvres("projector-grey", 190, 66, 7, side(x, 72, 0), { out: 6 }), sheet("hole", roundRect(96, 26, 5), side(x, 146, 0), { weight: 0.8, lift: 0.3 }), chip("projector-grey", roundRect(96, 7, 3), 5, 1.4, side(x, 159, 0), { only: "mesh" })]),
      // the post on the back edge, its rack and the knob that lifts the head
      pushed("clock-steel", roundRect(34, 20, 2), 470, 0.6, place(0, 190, -160, -90, 0, 0), { weight: 1.5 }), sheet("hole", roundRect(7, 260, 1), facing.front(0, 500, -150), { weight: 0.4, lift: 0.2 }), solid("clock-steel", mergeGeometries(upTo(52).map((k) => new THREE.BoxGeometry(6, 2, 1.6).translate(0, 375 + 5 * k, -149.6))), place(), { only: "mesh" }),
      bar("plastic-black", 66, 74, 60, 6, place(0, 618, -152), { weight: 1.4 }), ...[-1, 1].map((k) => lying("plastic-black", [[8, 0], [8, 8], [22, 10], [23, 14], [23, 26], [20, 30], [6, 30]], place(k * 33, 610, -152, 0, k * 90, 0), { weight: 0.9 }, 32, 18)), bar("plastic-black", 40, 24, 110, 5, place(0, 612, -96), { weight: 1.1 }),
      // the head: the lens that looks down at the glass, the cheeks and the mirror that turns the light to the wall
      ...([-1, 1] as const).map((k) => pushed("plastic-black", cheek.map(([z, y]): Point => [k * -z, y]), 4, 1, head.clone().multiply(place(k * 66, 0, 0, 0, k * 90, 0)), { weight: 1.2 })),
      bar("plastic-black", 136, 6, 150, 2, place(0, 615, 2), { weight: 1.1 }), ...lens(place(0, 618, 0, 90, 0, 0), 46, 26, { light: "lens-warm" }), lying("plastic-black", [[46, 0], [46, 14], [42, 18], [38, 18], [36, 12]], place(0, 616, 0, -90, 0, 0), { weight: 1 }), sheet("lens-warm", circle(35, 40), facing.top(0, 629, 0), { weight: 0.4, tint: true }), sheet("lens-coat", circle(38, 40), facing.top(0, 632, 0), { only: "mesh" }),
      pushed("plastic-black", plate, 7, 2, on(tilt, 0, 0, -7), { weight: 1.5 }), sheet("mirror-glass", roundRect(112, 180, 2), tilt, { weight: 0.6, lift: 0.3 }),
    ],
  };
};

export const pocketProjector: Making = () => {
  const round = (points: Point[], y: number): [number, number, number][] => points.map(([x, z]) => [x, y, -z]);
  const shell = (y: number, by: number) => round(roundRect(70 - 2 * by, 70 - 2 * by, 22 - by * 0.6, 9), y);
  const front = facing.front(0, 82, 35);
  const ports = facing.back(0, 26, -35);
  const holes = grid(9, 9, 3.4, 3.4, { stagger: true });
  return {
    pieces: [
      solid("rubber", skin([shell(0, 5), shell(1.6, 4)]), place(), { weight: 0.7 }), solid("pocket-shell", skin([shell(1.6, 2.4), shell(3, 0.7), shell(5, 0), shell(112, 0), shell(115.4, 0.6), shell(117.4, 2.2), shell(118, 4)], 40), place(), { weight: 2 }),
      solid("plastic-gloss", skin([shell(118, 5.4), shell(119.2, 5.8), shell(120, 7)]), place(), { weight: 0.8 }),
      // the window of the lens, the lens, the eye that keeps it sharp
      pushed("plastic-gloss", roundRect(46, 54, 10, 6), 1.4, 0.5, on(front, 0, 0, -0.4), { weight: 1.1 }), ...lens(on(front, 0, 5, 0.4), 16, 7, { ribs: 0 }), sheet("black-glass", circle(3, 20, -11, -18), on(front, 0, 0, 1), { weight: 0.4, lift: 0.3 }), sheet("led-power", circle(1.1, 10, 11, -18), on(front, 0, 0, 1), { weight: 0.3, tint: true, lift: 0.3 }),
      // the speaker's holes all round the foot
      ...[facing.front(0, 26, 35), facing.right(35, 26, 0), facing.left(-35, 26, 0)].map((at) => dots("hole", 0.8, holes, on(at, -0.8, 0, 0.06), { seg: 8 })),
      // touch marks and the ring of light on top
      sheet("lens-light", circle(17, 48), facing.top(0, 120, 0), { holes: [circle(16, 48)], weight: 0.3, tint: true }), ...([[0, 9.6, 0], [0, -9.6, 180], [-9.6, 0, 90], [9.6, 0, -90]] as const).map(([x, y, turn]) => sheet("flip-ink", [[-1.8, -1], [1.8, -1], [0, 1.6]], on(facing.top(0, 120, 0), x, y, 0, turn), { weight: 0, tint: true })), sheet("flip-ink", circle(1.4, 14), facing.top(0, 120, 0), { weight: 0, tint: true }),
      // power, picture and the thread of a tripod
      ...port("usb-c", on(ports, -8, 0, 0.1)), ...port("mini-hdmi", on(ports, 9, 0, 0.1)),
      sheet("clock-steel", circle(4.4, 20), facing.bottom(0, 0, 0), { holes: [circle(3.1, 16)], weight: 0.4 }), sheet("hole", circle(3.1, 16), facing.bottom(0, 0, 0), { weight: 0 }),
    ],
  };
};
