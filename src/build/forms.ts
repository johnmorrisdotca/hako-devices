// Outlines a box cannot make, as plain lists of points: the kit's second drawer. Pure numbers, so a mesh and its drawing can both read them.

/** A corner of an outline: its place, and the radius it is rounded by (none: sharp). */
export type Corner = readonly [number, number, number?];

/** A closed outline with its corners rounded: each corner that names a radius becomes an arc of `seg` steps touching both of its sides. A radius too big for its sides is cut down to fit. */
export function filleted(corners: readonly Corner[], seg = 5): [number, number][] {
  const n = corners.length;
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const [px, py, radius = 0] = corners[i];
    const [ax, ay] = corners[(i - 1 + n) % n];
    const [bx, by] = corners[(i + 1) % n];
    const la = Math.hypot(ax - px, ay - py);
    const lb = Math.hypot(bx - px, by - py);
    const ux = (ax - px) / la;
    const uy = (ay - py) / la;
    const vx = (bx - px) / lb;
    const vy = (by - py) / lb;
    const angle = Math.acos(Math.max(-1, Math.min(1, ux * vx + uy * vy)));
    if (radius <= 0 || angle < 0.02 || angle > Math.PI - 0.02) {
      out.push([px, py]);
      continue;
    }
    const reach = Math.min(radius / Math.tan(angle / 2), la / 2, lb / 2);
    const r = reach * Math.tan(angle / 2);
    const mx = ux + vx;
    const my = uy + vy;
    const ml = Math.hypot(mx, my);
    const cx = px + (mx / ml) * (r / Math.sin(angle / 2));
    const cy = py + (my / ml) * (r / Math.sin(angle / 2));
    const a0 = Math.atan2(py + uy * reach - cy, px + ux * reach - cx);
    let sweep = Math.atan2(py + vy * reach - cy, px + vx * reach - cx) - a0;
    if (sweep > Math.PI) sweep -= 2 * Math.PI;
    if (sweep < -Math.PI) sweep += 2 * Math.PI;
    for (let k = 0; k <= seg; k++) out.push([cx + r * Math.cos(a0 + (sweep * k) / seg), cy + r * Math.sin(a0 + (sweep * k) / seg)]);
  }
  return out;
}

/** The height of an open run of points [along, height] at `along`, between its ends: for placing a part on a slope the outline already has. */
export function heightAt(run: readonly (readonly [number, number])[], along: number): number {
  for (let i = 0; i + 1 < run.length; i++) {
    const [a0, h0] = run[i];
    const [a1, h1] = run[i + 1];
    if ((a0 - along) * (a1 - along) <= 0 && a0 !== a1) return h0 + ((h1 - h0) * (along - a0)) / (a1 - a0);
  }
  return run[run.length - 1][1];
}
