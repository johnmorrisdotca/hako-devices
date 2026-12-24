// Small parts several of these machines share: seams, sockets, jacks and the frames of sloping faces.
import type { Material } from "../kit.ts";
import { circle, facing, type Piece, place, type Point, sheet, type Solid, type SolidOptions, stud } from "../solid.ts";

/** A thin line drawn on a face through points: the gap between two parts of a case. */
export function seam(points: readonly Point[], width: number, at: ReturnType<typeof place>, more: SolidOptions & { mat?: Material } = {}): Solid {
  const { mat = "hole", ...rest } = more;
  const side = (sign: number) =>
    points.map((p, i): Point => {
      const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
      const unit = (q: Point, r: Point): Point => {
        const l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1;
        return [(r[0] - q[0]) / l, (r[1] - q[1]) / l];
      };
      const [u, v] = [unit(i === 0 ? p : a, i === 0 ? b : p), unit(i === points.length - 1 ? a : p, i === points.length - 1 ? p : b)];
      const [nx, ny] = [-(u[1] + v[1]), u[0] + v[0]];
      const l = Math.hypot(nx, ny) || 1;
      const reach = Math.max(0.4, (nx / l) * -u[1] + (ny / l) * u[0]);
      return [p[0] + ((nx / l) * sign * width) / 2 / reach, p[1] + ((ny / l) * sign * width) / 2 / reach];
    });
  return sheet(mat, [...side(-1), ...side(1).reverse()], at, { weight: 0.3, ...rest });
}

/** A round pin jack: its collar, its colour and its hole. */
export const pinJack = (colour: Material, r: number, high: number, at: ReturnType<typeof place>): Piece[] => [
  stud(colour, r, high, 0.3, at, { weight: 0.6 }, 20),
  sheet("steel", circle(r * 0.72, 18), at.clone().multiply(place(0, 0, high)), { weight: 0 }),
  sheet("hole", circle(r * 0.36, 14), at.clone().multiply(place(0, 0, high + 0.05)), { weight: 0 }),
];

/** A face of the right side that leans under by `lean` degrees, or outwards at its top when below nothing. */
export const rightSlope = (x: number, y: number, z: number, lean: number) => facing.right(x, y, z).multiply(place(0, 0, 0, lean, 0, 0));
export const leftSlope = (x: number, y: number, z: number, lean: number) => facing.left(x, y, z).multiply(place(0, 0, 0, lean, 0, 0));
