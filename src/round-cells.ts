import type { Place, Plug } from "./moving.ts";

// The four alkaline sizes, in millimetres. The button and plate are diameters.
// AA, C and D follow the dimensional drawings for 3432322, E93 and E95.
export const ROUND_SIZES = {
  aa: { across: 14.5, high: 50.5, button: 5.5, rise: 1.3, plate: 8, band: 0.31, word: 0.59, ja: "単3形" },
  aaa: { across: 10.5, high: 44.5, button: 3.8, rise: 1.1, plate: 5.6, band: 0.3, word: 0.53, ja: "単4形" },
  c: { across: 26.2, high: 50, button: 7.5, rise: 1.6, plate: 14, band: 0.32, word: 0.62, ja: "単2形" },
  d: { across: 34.2, high: 61.5, button: 9.5, rise: 1.8, plate: 18, band: 0.32, word: 0.62, ja: "単1形" },
} as const;

export type RoundSize = keyof typeof ROUND_SIZES;
export const CELL_MAKES = ["duracell", "energizer", "plain"] as const;
export type CellMake = (typeof CELL_MAKES)[number];
export type BrandedMake = Exclude<CellMake, "plain">;
export const [COPPER, SILVER] = CELL_MAKES;

const sizes = Object.keys(ROUND_SIZES) as RoundSize[];
export const BRANDED_CELLS = [COPPER, SILVER].flatMap((make) => sizes.map((size) => {
  const { across, high, ja } = ROUND_SIZES[size];
  const brand = make === COPPER ? "Duracell" : "Energizer";
  const line = make === COPPER ? "Coppertop" : "MAX";
  const japanese = make === COPPER ? "デュラセル" : "エナジャイザー";
  return {
    key: `${make}-${size}`, size, make,
    name: `${brand} ${line} ${size.toUpperCase()} battery`,
    ja: `${japanese} ${line} ${ja}アルカリ乾電池`,
    dimensions: [across, across, high] as const,
  };
}));

export const CELL_ROWS = BRANDED_CELLS.map(({ key, name, dimensions }) => [key, name, "classics", dimensions, {}] as const);

export function roundSize(key: string | undefined): RoundSize | undefined {
  if (key === "quicktake-100-aa" || key === "steam-controller-aa-cell") return "aa";
  return sizes.find((size) => key === `${size}-battery`) ?? BRANDED_CELLS.find((cell) => cell.key === key)?.size;
}

export function cellKeys(size: RoundSize): string[] {
  return [`${size}-battery`, `${COPPER}-${size}`, `${SILVER}-${size}`];
}

export function cellMake(key: string | undefined, choice: CellMake = COPPER): CellMake {
  if (!key) return choice;
  return BRANDED_CELLS.find((cell) => cell.key === key)?.make ?? "plain";
}

export const ROUND_PLUGS: Record<string, Plug> = {
  ...Object.fromEntries(BRANDED_CELLS.map(({ key, size }): [string, Plug] => [
    key, { at: [0, ROUND_SIZES[size].high / 2, 0], into: [0, 0, -1], up: [0, 1, 0] },
  ])),
  // The older loose cell is laid along X, with its centre above the desk.
  "steam-controller-aa-cell": { at: [0, 7.25, 0], into: [0, 1, 0], up: [1, 0, 0] },
};

// These holders travel as a unit. The cell places are measured in the host's frame.
function pack(size: RoundSize, centres: Place["at"][], into: Place["into"], up: Place["up"], under?: string) {
  return Object.fromEntries(centres.map((at, i): [string, Place] => [
    `cell-${i + 1}`, { at, into, up, takes: cellKeys(size), own: true, behind: true, sound: "plug", under },
  ]));
}

function handles(z: number, under?: string) {
  const cells = pack("aa", [[-7.75, 9, z], [7.75, 9, z]], [0, 1, 0], [0, 0, -1], under);
  // The strip across the back joins the positive end of one cell to the negative end of the other.
  cells["cell-2"] = { ...cells["cell-2"], up: [0, 0, 1] };
  return cells;
}
const layers = (x: number, y: number, z: number, under?: string) => pack("aaa",
  [5.35, 16.05].flatMap((depth) => [8.2, 20.8].map((row): Place["at"] => [x, y + row, z + depth])),
  [0, 0, 1], [1, 0, 0], under);

export const ROUND_PACKS: Readonly<Record<string, Record<string, Place>>> = {
  "xbox-360-aa-holder": handles(0),
  "xbox-360-controller": handles(-11, "battery"),
  "messagepad-battery-pack": layers(0, 0, 0),
  "messagepad-original-model": layers(-14.5, 4, -16.3, "battery"),
};

export function roundPlaces(places: Record<string, Place>): Record<string, Place> {
  for (const [name, slot] of Object.entries(places)) {
    const size = roundSize(slot.takes[0]);
    if (!size) continue;
    // The controller’s loose cell lies on its side, with its button along the insertion axis.
    const axes = slot.takes[0] === "steam-controller-aa-cell" ? { up: slot.into, into: [0, -1, 0] as const } : {};
    places[name] = { ...slot, ...axes, takes: [...new Set([...slot.takes, ...cellKeys(size)])] };
  }
  return places;
}

export function hasRoundCells(places: Readonly<Record<string, Place>>): boolean {
  return Object.values(places).some((slot) => roundSize(slot.takes[0]) !== undefined);
}
