// The keyboards of the laptops, row by row, as they are laid out on the real ones: each key's name and its width in key pitches.
// Every row of a laptop is 14.5 pitches wide, of the Pi's keyboard computer and the ThinkPad 15. `name:width` sets a width (1 where left out), `name:width:height` a key taller than its row, `^depth` at the
// start of a row the depth of that row in pitches, `@arrows` is the cursor cluster of three pitches, `@pages` and `@turns` a ThinkPad's cluster of six, `=strip:n` a flush touch strip and `_:n` bare deck.

export type LaptopLayout = "notch" | "magic" | "butterfly" | "touchbar" | "touchbar-escape" | "chiclet" | "chiclet-enter" | "pc" | "surface" | "surface-copilot" | "g4" | "powerbook" | "powerbook-pad" | "thinkpad-classic" | "thinkpad" | "thinkpad-bar" | "thinkpad-clickpad" | "pi400" | "pi500";

export interface LaptopKey {
  name: string;
  /** The middle of the key: x from the middle of the keyboard, z from its back edge, and its size, all in millimetres. */
  x: number;
  z: number;
  w: number;
  d: number;
  /** A flush touch strip: drawn, never pressed. */
  strip?: boolean;
  /** A button of the pointing stick, below the keyboard on the palm rest. */
  below?: boolean;
  /** A filler the colour of the keys, where the case would show between them: never pressed. */
  blank?: boolean;
  /** A button that is not a rectangle: its corners about its middle. */
  outline?: readonly (readonly [number, number])[];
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
// A ThinkPad. The classic one has seven rows: Escape and Delete stand through the two thin rows at the top, and the buttons for sound sit between them. Later ones have six rows of flat keys.
const TOP_ROWS = "tab:1.5 q w e r t y u i o p bracket-left bracket-right backslash:1.5";
const THINK = ["backquote 1 2 3 4 5 6 7 8 9 0 minus equal backspace:2", TOP_ROWS, "caps-lock:1.75 a s d f g h j k l semicolon quote enter:2.25", "shift:2.25 z x c v b n m comma period slash shift-right:2.75"];
const CLASSIC_TOP = "escape:1:1.36 _:0.35 mute:0.65 _:0.17 volume-down:0.58 volume-up:0.58 _:0.4 mic-mute:0.65 _:0.05 thinkvantage:0.87 _:2.1 power:0.7 _:0.57 print-screen:0.89 scroll-lock:0.89 pause:0.89 insert:0.89 _:0.22 delete:0.9:1.36 home:0.83 page-up:0.82";
const CLASSIC_FUNCTIONS = "^0.68 _:1.1 f1:0.89 f2:0.89 f3:0.89 f4:0.89 _:0.24 f5:0.89 f6:0.89 f7:0.89 f8:0.89 _:0.21 f9:0.89 f10:0.89 f11:0.89 f12:0.89 _:1.12 end:0.83 page-down:0.82";
const SIX_TOP = `escape:1.1 ${`${FUNCTIONS} home end insert`.split(" ").map((name) => `${name}:0.87`).join(" ")} delete:0.85`;
const SIX_BOTTOM = "fn control:1.25 meta alt space:5 alt-right print-screen control-right @pages";
/** The three buttons under the space bar, about the middle of it. */
const BUTTONS = "_:4.81 click-left:1.52 click-middle:0.82 click-right:1.52";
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
  /** A row on the palm rest, outside the keyboard and its well. */
  below?: string;
  /** Fillers over the left and right arrows. */
  filled?: boolean;
  /** Buttons of other shapes on the palm rest: their corners across from the middle and back from the keyboard's back edge. */
  buttons?: Readonly<Record<string, readonly (readonly [number, number])[]>>;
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
  // the white iBooks and the titanium and aluminium PowerBook G4s: a gap after F5 with a filler, and fillers over two of the arrows
  g4: { top: "escape:1.5 f1 f2 f3 f4 f5 =blank f6 f7 f8 f9 f10 f11 f12", topDepth: 0.55, rows: [...MAC, ENTERS], filled: true },
  // the PowerBooks of 1991 to 1994: no function keys, every arrow a full key, and two curved buttons about the ball
  powerbook: {
    top: "backquote 1 2 3 4 5 6 7 8 9 0 minus equal delete:1.5", topDepth: 1,
    rows: [...MIDDLE, "control option command:1.75 escape space:4.75 enter arrow-left arrow-right arrow-down arrow-up"],
    buttons: {
      "ball-button": [[-38.5, 104.3], [-20, 99.5], [0, 97.7], [20, 99.8], [38, 105.3], [38, 125], [19.5, 124], [18, 115], [10, 107.5], [0, 105], [-10, 107.5], [-18, 115], [-19.5, 124], [-38, 124]],
      "front-button": [[-32.5, 162], [-17, 160.5], [-8, 164], [0, 165.5], [8, 164], [17, 160.8], [31, 162.5], [30, 177], [18, 184], [0, 187], [-18, 184], [-31.5, 177]],
    },
  },
  // the PowerBook 190 and 5300: thin function keys in three fours, the up arrow beside Shift, and a button under the trackpad
  "powerbook-pad": {
    top: "escape _:0.28 f1:0.93 f2:0.93 f3:0.93 f4:0.93 _:0.28 f5:0.93 f6:0.93 f7:0.93 f8:0.93 _:0.28 f9:0.93 f10:0.93 f11:0.93 f12:0.93 _:0.28 power:1.22", topDepth: 0.7,
    rows: [MAC[0], MIDDLE[0], MIDDLE[1], "shift:2.25 z x c v b n m comma period slash shift-right:1.25 arrow-up", "control:1.25 option:1.5 command:1.75 space:6 enter arrow-left arrow-right arrow-down"],
    buttons: { "front-button": [[-26, 166], [26, 166], [26, 193], [-26, 193]] },
  },
  pc: { top: `escape:1.5 ${FUNCTIONS} delete`, topDepth: 0.55, rows: PC },
  surface: { top: SURFACE_TOP, topDepth: 0.55, rows: [...PC.slice(0, -1), "control:1.25 fn meta alt space:5.25 alt-right menu @arrows"], tallSides: true },
  "surface-copilot": { top: SURFACE_TOP, topDepth: 0.55, rows: [...PC.slice(0, -1), "control:1.25 fn meta alt space:5.25 alt-right copilot @arrows"], tallSides: true },
  "thinkpad-classic": { top: CLASSIC_TOP, topDepth: 0.68, rows: [CLASSIC_FUNCTIONS, ...THINK, "fn control:1.25 meta alt space:5 alt-right menu control-right @turns"], units: 15, below: BUTTONS },
  thinkpad: { top: SIX_TOP, topDepth: 0.62, rows: [...THINK, SIX_BOTTOM], units: 15, below: BUTTONS },
  "thinkpad-bar": { top: "^0.5 _:0.4 mute:0.7 _:0.15 volume-down:0.6 volume-up:0.6 _:0.3 mic-mute:0.7 _:0.1 thinkvantage:0.9 _:9.65 power:0.7", topDepth: 0.5, rows: [SIX_TOP, ...THINK, SIX_BOTTOM], units: 15, below: BUTTONS },
  "thinkpad-clickpad": { top: SIX_TOP, topDepth: 0.62, rows: [...THINK, SIX_BOTTOM], units: 15 },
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
  /** Buttons of another body in place of the layout's own. */
  buttons?: Layout["buttons"];
}

/** Every key of a keyboard, and how deep the whole of it is. */
export function laptopKeys({ u, gap, layout, last = "touch-id", buttons: own }: KeyboardSize): { keys: LaptopKey[]; w: number; d: number } {
  const { top, topDepth, rows, tallSides = false, units = 14.5, below, filled, buttons: usual = {} } = LAYOUTS[layout];
  let blanks = 0;
  const blank = () => `blank-${++blanks}`;
  const keys: LaptopKey[] = [];
  const width = units * u;
  let z = 0;
  let end = 0;
  for (const [index, row] of [top.replace("$last", last), ...rows, ...(below ? [below] : [])].entries()) {
    const under = below !== undefined && index === rows.length + 1;
    const tokens = row.split(" ");
    const own = tokens[0].startsWith("^") ? Number(tokens.shift()?.slice(1)) : index === 0 ? topDepth : 1;
    const depth = own * u;
    // the buttons stand a little way off the space bar
    if (under) z += 0.15 * u;
    const d = depth - gap;
    const middle = z + depth / 2;
    let x = -width / 2;
    for (const token of tokens) {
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
        if (filled) for (const column of [0, 2]) keys.push({ name: blank(), x: x + (column + 0.5) * u, z: middle - d / 2 + half / 2, w: u - gap, d: half, strip: true, blank: true });
        x += 3 * u;
        continue;
      }
      if (token === "@pages" || token === "@turns") {
        // two rows of three, the lower one a little past the keyboard
        const each = (2.75 * u) / 3;
        const [left, right] = token === "@pages" ? ["page-up", "page-down"] : ["page-back", "page-forward"];
        for (const [name, column, lower] of [
          [left, 0, false],
          ["arrow-up", 1, false],
          [right, 2, false],
          ["arrow-left", 0, true],
          ["arrow-down", 1, true],
          ["arrow-right", 2, true],
        ] as const)
          keys.push({ name, x: x + (column + 0.5) * each, z: z + (lower ? 0.96 : 0.33) * u, w: each - gap, d: 0.66 * u - gap });
        x += 2.75 * u;
        continue;
      }
      const [name, wide = "1", tall] = token.split(":");
      const span = Number(wide) * u;
      const deep = tall ? Number(tall) * u - gap : d;
      if (name === "=strip") keys.push({ name: "strip", x: x + span / 2, z: middle, w: span - gap, d, strip: true });
      else if (name === "=blank") keys.push({ name: blank(), x: x + span / 2, z: middle, w: span - gap, d, strip: true, blank: true });
      else if (name !== "_") keys.push({ name, x: x + span / 2, z: tall ? z + gap / 2 + deep / 2 : middle, w: span - gap, d: deep, ...(under ? { below: true } : {}) });
      x += span;
    }
    z += depth;
    if (!under) end = z;
  }
  for (const [name, corners] of Object.entries(own ?? usual)) {
    const [xs, zs] = [corners.map((each) => each[0]), corners.map((each) => each[1])];
    const [x, at] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2];
    keys.push({ name, x, z: at, w: Math.max(...xs) - Math.min(...xs), d: Math.max(...zs) - Math.min(...zs), below: true, outline: corners.map(([px, pz]) => [px - x, pz - at] as const) });
  }
  return { keys, w: width, d: end };
}
