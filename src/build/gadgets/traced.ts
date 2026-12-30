// Where a point or a part seen in a top view falls on a board: the picture's board edges are left, top, right and bottom.
export function traced(w: number, d: number, [left, top, right, bottom]: readonly [number, number, number, number]) {
  const sx = w / (right - left);
  const sy = d / (bottom - top);
  const at = (px: number, py: number): [number, number] => [(px - left) * sx, (bottom - py) * sy];
  const box = (x0: number, y0: number, x1: number, y1: number): [number, number, number, number] =>
    [...at((x0 + x1) / 2, (y0 + y1) / 2), Math.abs((x1 - x0) * sx), Math.abs((y1 - y0) * sy)];
  return { at, box };
}
