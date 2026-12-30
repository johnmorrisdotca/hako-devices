// Apple's flat displays of 1998 to 2004 that stand like an easel: a pale front set in a clear frame, two clear legs in front and one strut behind. The 17-inch Studio Display's size is
// the published one; the others' sizes are estimates from their screens. The sockets are on the one cable and are not drawn.
import type { Making } from "../doors.ts";
import { bar, lit, moveAll, type Piece, place, type Point, pushed, roundRect, sheet } from "../solid.ts";

function easel(w: number, d: number, h: number, sw: number, sh: number): Piece[] {
  const clear = h * 0.19;
  const tall = h - clear + 2;
  const middle = clear + tall / 2;
  const tilted = place(0, clear, 0, -5);
  const up = (y: number, z: number) => tilted.clone().multiply(place(0, y - clear, z));
  const panel: Piece[] = [
    pushed("clear-shell", roundRect(w, tall, 26, 8), 18, 4, up(middle, -18), { weight: 1.5 }),
    pushed("tube-ivory", roundRect(w - 30, tall - 26, 16, 8), 24, 2, up(middle + 3, -22), { weight: 1.1 }),
    sheet("black-glass", roundRect(sw + 6, sh + 6, 3, 2), up(middle + 7, 2), { weight: 0.8, lift: 0.1 }),
    lit(sw, sh, up(middle + 7, 2.3), { radius: 1 }),
    bar("tube-frost", w * 0.7, tall * 0.62, 20, 8, up(middle - 4, -31), { weight: 0.8 }),
  ];
  const leg = w * 0.11;
  const out = w / 2 - 4;
  const legs = [-1, 1].map((s) => {
    const shape: Point[] = [[s * (out - leg - 16), clear + 16], [s * (out - leg), clear - 12], [s * (out - leg + 6), 0], [s * out, 0], [s * (out - 10), clear + 16]];
    return pushed("frosted", s > 0 ? shape : [...shape].reverse(), 18, 3, place(0, 0, -17), { weight: 1.1 });
  });
  const top = h * 0.44;
  const reach = d - 44;
  const strut = [
    bar("frosted", w * 0.09, Math.hypot(top, reach), 9, 3, place(0, top / 2, -26 - reach / 2, Math.atan2(reach, top) * 180 / Math.PI), { weight: 1.1 }),
    bar("frosted", w * 0.16, 8, 22, 3, place(0, 4, -26 - reach), { weight: 0.9 }),
  ];
  return moveAll(place(0, 0, d / 2 - 4), [...panel, ...legs, ...strut]);
}

const model = (w: number, d: number, h: number, sw: number, sh: number): Making => () => ({ pieces: easel(w, d, h, sw, sh) });

export const APPLE_EASEL_DISPLAYS: Readonly<Record<string, Making>> = {
  "apple-studio-display-15-inch-lcd": model(392, 165, 385, 304, 228),
  "apple-studio-display-17-inch-lcd": model(447, 176, 439, 338, 270),
  "apple-cinema-display-22-inch-polycarbonate": model(574, 196, 470, 473, 303),
  "apple-cinema-display-20-inch-polycarbonate": model(520, 186, 430, 434, 271),
  "apple-cinema-hd-display-23-inch-polycarbonate": model(590, 196, 470, 497, 311),
};
