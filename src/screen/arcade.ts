export type ArcadePicture = "stars" | "blocks";

export const sizes = { stars: [256, 192], blocks: [192, 256] } as const;

export function arcadePicture(kind: ArcadePicture, small = false) {
  const picture: { kind: "rect"; box: [number, number, number, number]; fill: string }[] = [];
  const rect = (fill: string, x: number, y: number, w: number, h: number) =>
    picture.push({ kind: "rect", box: [x, y, w, h], fill });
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
