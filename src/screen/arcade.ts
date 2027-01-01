export const sizes = { stars: [256, 192], blocks: [192, 256], bats: [256, 192], vectors: [256, 192] } as const;
export type ArcadePicture = keyof typeof sizes;
export const isArcade = (kind: string): kind is ArcadePicture => Object.hasOwn(sizes, kind);

type Point = [number, number];
export interface ArcadeLine {
  kind: "line";
  points: Point[];
  stroke: string;
  width: number;
}

export function rock(x: number, y: number, radius: number, turn: number): Point[] {
  const points = [1, 0.76, 0.92, 0.94, 0.61, 1, 0.86, 0.99, 0.58, 0.88].map((r, i): Point => {
    const a = turn + i * Math.PI / 5;
    return [x + radius * r * Math.cos(a), y + radius * r * Math.sin(a)];
  });
  return [...points, points[0]];
}

const digits: Record<string, Point[]> = {
  "0": [[0, 0], [8, 0], [8, 14], [0, 14], [0, 0]],
  "1": [[4, 0], [4, 14]],
  "2": [[0, 0], [8, 0], [8, 7], [0, 7], [0, 14], [8, 14]],
  "4": [[0, 0], [0, 7], [8, 7], [8, 0], [8, 14]],
  "7": [[0, 0], [8, 0], [8, 14]],
};

export function arcadePicture(kind: ArcadePicture, small = false) {
  const picture: (ArcadeLine | { kind: "rect"; box: [number, number, number, number]; fill: string })[] = [];
  const rect = (fill: string, x: number, y: number, w: number, h: number) =>
    picture.push({ kind: "rect", box: [x, y, w, h], fill });
  if (kind === "bats" || kind === "vectors") {
    const white = "#e3faff";
    const line = (points: Point[], width = 1.15) => picture.push({ kind: "line", points, width, stroke: white });
    const score = (value: string, left: number, width: number) => {
      for (const [i, digit] of [...value].entries()) {
        line(digits[digit].map(([x, y]) => [left + 13 * i + x, y + 13]), width);
      }
    };
    rect(kind === "bats" ? "#101829" : "#000000", 0, 0, 256, 192);
    if (kind === "bats") {
      score("7", 99, 3);
      score("12", 142, 3);
      for (let y = 5; y < 190; y += 10) rect(white, 127, y, 2, 5);
      rect(white, 21, 109, 4, 27);
      rect(white, 231, 56, 4, 27);
      rect(white, 87, 77, 5, 5);
    } else {
      score("1240", 25, 1.15);
      for (const [x, y, r, a] of [[42, 74, 25, 0], [194, 48, 32, 2], [214, 152, 19, 4], [80, 141, 31, 1], [145, 163, 10, 3]]) {
        line(rock(x, y, r, a));
      }
      line([[143, 88], [122, 96], [130, 100], [133, 109], [143, 88]]);
      line([[124, 100], [119, 108], [128, 104]]);
      line([[154, 77], [157, 74]]);
    }
    return picture;
  }
  rect("#060d1b", 0, 0, sizes[kind][0], sizes[kind][1]);
  if (kind === "blocks") {
    for (const [row, colour] of ["#ff845b", "#ffcc70", "#7bf8ad", "#5adeed", "#7093ff"].entries()) {
      for (let col = 0; col < 8; col++) rect(colour, 19 + col * 20, 40 + row * 19, 14, 10);
    }
    for (const x of [29, 85, 141]) rect("#85ff9f", x, 184, 22, 9);
    rect("#9fffee", 62, 218, 17, 6);
    rect("#9fffee", 69, 213, 3, 5);
    rect("#9fffee", 70, 159, 2, 7);
  } else {
    let seed = 71;
    const next = (range: number) => {
      seed = (seed * 16807) % 2147483647;
      return seed % range;
    };
    for (let i = 0; i < (small ? 23 : 154); i++) {
      const side = small ? 3 : i % 7 ? 1 : 2;
      rect(i % 3 ? "#93bcea" : "#e0faff", 8 + next(238), 8 + next(174), side, side);
    }
    const white = "#defaff";
    for (const [x, y] of [[55, 48], [187, 112]]) {
      rect(white, x - 5, y - 5, 10, 4);
      rect(white, x - 11, y - 1, 22, 3);
      rect(white, x - 7, y + 2, 14, 2);
    }
    for (let i = 0; i < 6; i++) rect(white, 99 + i * 3, 131 - i * 2, 4, 11 - i * 2);
    rect(white, 96, 130, 6, 4);
    rect(white, 107, 138, 3, 6);
    rect("#83cfff", 91, 144, 6, 3);
    rect("#83cfff", 87, 149, 4, 2);
  }
  return picture;
}
