// The keyboards of the laptops, row by row, as they are laid out on the real ones: each key's name and its width in key pitches.
// Every row of a laptop is 14.5 pitches wide, of the Pi's keyboard computer 15. `name:width` sets a width (1 where left out), `@arrows` is the cursor cluster of three pitches, `=strip:n` a flush touch strip
// and `_:n` bare deck.

export type LaptopLayout = "notch" | "magic" | "butterfly" | "touchbar" | "touchbar-escape" | "chiclet" | "chiclet-enter" | "pc" | "surface" | "surface-copilot" | "pi400" | "pi500";

export interface LaptopKey {
  name: string;
  /** The middle of the key: x from the middle of the keyboard, z from its back edge, and its size, all in millimetres. */
  x: number;
  z: number;
  w: number;
  d: number;
  /** A flush touch strip: drawn, never pressed. */
  strip?: boolean;
}

const FUNCTIONS = "f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12";
const MIDDLE = ["tab:1.5 q w e r t y u i o p bracket-left bracket-right backslash", "caps-lock:1.75 a s d f g h j k l semicolon quote return:1.75", "shift:2.25 z x c v b n m comma period slash shift-right:2.25"];
const MAC = [`backquote 1 2 3 4 5 6 7 8 9 0 minus equal delete:1.5`, ...MIDDLE];
const COMMANDS = "fn control option command:1.25 space:5 command-right:1.25 option-right @arrows";
const ENTERS = "fn control option command:1.25 space:5 command-right:1.25 enter @arrows";
const PC = ["backquote 1 2 3 4 5 6 7 8 9 0 minus equal backspace:1.5", MIDDLE[0], "caps-lock:1.75 a s d f g h j k l semicolon quote enter:1.75", MIDDLE[2], "control:1.25 fn meta alt space:5.25 alt-right control-right @arrows"];

const PI = [
  "backquote 1 2 3 4 5 6 7 8 9 0 minus equal backspace:2",
  "tab:1.5 q w e r t y u i o p bracket-left bracket-right backslash:1.5",
  "caps-lock:1.75 a s d f g h j k l semicolon quote enter:2.25",
  "shift:2.25 z x c v b n m comma period slash shift-right:2.75",
  "control:1.25 fn pi:1.25 alt:1.25 space:4.75 alt-right:1.25 control-right:1.25 @arrows",
];
/** Fourteen keys share the fifteen pitches of the top row. */
const spread = (names: string) => names.split(" ").map((name) => `${name}:${15 / 14}`).join(" ");
/** A Surface has fifteen narrower keys along its top. */
const SURFACE_TOP = `escape ${FUNCTIONS} power delete`.split(" ").map((name) => `${name}:${14.5 / 15}`).join(" ");

interface Layout {
  /** How many pitches a row is, where it is not 14.5. */
  units?: number;
  /** The top row, and its depth as a part of a full one. */
  top: string;
  topDepth: number;
  rows: readonly string[];
  /** Left and right arrows as tall as a full key (the butterfly keyboards), or all four half. */
  tallSides?: boolean;
}

/** `$last` is the key at the right end of the top row: Touch ID, power or eject. */
const LAYOUTS: Readonly<Record<LaptopLayout, Layout>> = {
  notch: { top: `escape:1.5 ${FUNCTIONS} $last`, topDepth: 1, rows: [...MAC, COMMANDS] },
  magic: { top: `escape:1.5 ${FUNCTIONS} $last`, topDepth: 0.55, rows: [...MAC, COMMANDS] },
  butterfly: { top: `escape:1.5 ${FUNCTIONS} $last`, topDepth: 0.55, rows: [...MAC, COMMANDS], tallSides: true },
  touchbar: { top: "=strip:13.5 $last", topDepth: 0.55, rows: [...MAC, COMMANDS], tallSides: true },
  "touchbar-escape": { top: "escape:1.25 _:0.25 =strip:11.75 _:0.25 $last", topDepth: 0.55, rows: [...MAC, COMMANDS] },
  chiclet: { top: `escape:1.5 ${FUNCTIONS} $last`, topDepth: 0.55, rows: [...MAC, COMMANDS] },
  "chiclet-enter": { top: `escape:1.5 ${FUNCTIONS} $last`, topDepth: 0.55, rows: [...MAC, ENTERS] },
  pc: { top: `escape:1.5 ${FUNCTIONS} delete`, topDepth: 0.55, rows: PC },
  surface: { top: SURFACE_TOP, topDepth: 0.55, rows: [...PC.slice(0, -1), "control:1.25 fn meta alt space:5.25 alt-right menu @arrows"], tallSides: true },
  "surface-copilot": { top: SURFACE_TOP, topDepth: 0.55, rows: [...PC.slice(0, -1), "control:1.25 fn meta alt space:5.25 alt-right copilot @arrows"], tallSides: true },
  pi400: { top: spread(`escape f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 num-lock print-screen delete`), topDepth: 0.72, rows: PI, units: 15 },
  pi500: { top: spread(`escape f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 print-screen delete power`), topDepth: 0.72, rows: PI, units: 15 },
};

export interface KeyboardSize {
  /** One key pitch, across and from row to row. */
  u: number;
  /** The space between two caps. */
  gap: number;
  layout: LaptopLayout;
  last?: string;
}

/** Every key of a keyboard, and how deep the whole of it is. */
export function laptopKeys({ u, gap, layout, last = "touch-id" }: KeyboardSize): { keys: LaptopKey[]; w: number; d: number } {
  const { top, topDepth, rows, tallSides = false, units = 14.5 } = LAYOUTS[layout];
  const keys: LaptopKey[] = [];
  const width = units * u;
  let z = 0;
  for (const [index, row] of [top.replace("$last", last), ...rows].entries()) {
    const depth = index === 0 ? topDepth * u : u;
    const d = depth - gap;
    const middle = z + depth / 2;
    let x = -width / 2;
    for (const token of row.split(" ")) {
      if (token === "@arrows") {
        const half = (d - 0.8) / 2;
        const front = middle + d / 2 - half / 2;
        const back = middle - d / 2 + half / 2;
        for (const [name, column, tall, at] of [
          ["arrow-left", 0, tallSides, front],
          ["arrow-up", 1, false, back],
          ["arrow-down", 1, false, front],
          ["arrow-right", 2, tallSides, front],
        ] as const)
          keys.push({ name, x: x + (column + 0.5) * u, z: tall ? middle : at, w: u - gap, d: tall ? d : half });
        x += 3 * u;
        continue;
      }
      const [name, units = "1"] = token.split(":");
      const span = Number(units) * u;
      if (name === "=strip") keys.push({ name: "strip", x: x + span / 2, z: middle, w: span - gap, d, strip: true });
      else if (name !== "_") keys.push({ name, x: x + span / 2, z: middle, w: span - gap, d });
      x += span;
    }
    z += depth;
  }
  return { keys, w: width, d: z };
}
