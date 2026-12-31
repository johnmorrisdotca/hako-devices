// What is written on the keys of a keyboard: each key's own letter, digit, sign or word, found by the key's name and laid flat on its top. Drawn as strokes
// in plain lettering of our own (gadgets/letters.ts), never a maker's.
import * as THREE from "three";
import { written } from "./gadgets/calculator-letters.ts";
import type { Material } from "./kit.ts";
import { MATERIALS } from "./materials.ts";
import type { Point } from "./solid.ts";

/** Which keyboard's words. */
export type LegendSet = "mac" | "mac-full" | "pc" | "surface" | "thinkpad" | "pi" | "compact" | "ibook" | "commodore" | "commodore-128" | "pet" | "amiga" | "phone" | "thumbs" | "reader";

/** A word on a key: its place as a part of the room on the key (-1 left or front, 1 right or back) and its height in millimetres. */
interface Mark {
  /** Letters, or `@` and the name of a sign in the list below. */
  says: string;
  at: readonly [number, number];
  high: number;
}

const arc = (cx: number, cy: number, r: number, from: number, to: number): Point[] =>
  Array.from({ length: 9 }, (_, i): Point => {
    const a = ((from + ((to - from) * i) / 8) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

/** Signs that are not in the lettering, each in a box one high about its middle. */
const SIGNS: Readonly<Record<string, readonly (readonly Point[])[]>> = {
  command: [
    [[-0.2, 0.2], [0.2, 0.2], [0.2, -0.2], [-0.2, -0.2], [-0.2, 0.2]],
    ...([[1, 1, -90], [-1, 1, 0], [-1, -1, 90], [1, -1, 180]] as const).map(([x, y, turn]) => arc(x * 0.35, y * 0.35, 0.15, turn, turn + 270)),
  ],
  option: [[[-0.5, 0.36], [-0.2, 0.36], [0.2, -0.36], [0.5, -0.36]], [[0.12, 0.36], [0.5, 0.36]]],
  control: [[[-0.36, -0.06], [0, 0.34], [0.36, -0.06]]],
  power: [arc(0, -0.04, 0.4, 125, 415), [[0, 0.5], [0, 0.04]]],
  lock: [[[-0.3, 0.02], [0.3, 0.02], [0.3, -0.42], [-0.3, -0.42], [-0.3, 0.02]], [[-0.18, 0.02], [-0.18, 0.28], [-0.06, 0.42], [0.06, 0.42], [0.18, 0.28], [0.18, 0.02]]],
  eject: [[[-0.42, -0.1], [0, 0.42], [0.42, -0.1], [-0.42, -0.1]], [[-0.42, -0.36], [0.42, -0.36]]],
  backspace: [[[0.6, 0], [-0.6, 0]], [[-0.3, 0.28], [-0.6, 0], [-0.3, -0.28]]],
  enter: [[[0.55, 0.4], [0.55, -0.06], [-0.55, -0.06]], [[-0.27, 0.2], [-0.55, -0.06], [-0.27, -0.32]]],
  meta: [[[-0.4, 0.4], [0.4, 0.4], [0.4, -0.4], [-0.4, -0.4], [-0.4, 0.4]], [[-0.4, 0], [0.4, 0]], [[0, 0.4], [0, -0.4]]],
  up: [[[-0.4, -0.25], [0, 0.35], [0.4, -0.25], [-0.4, -0.25]]],
  down: [[[-0.4, 0.25], [0, -0.35], [0.4, 0.25], [-0.4, 0.25]]],
  left: [[[0.25, 0.4], [-0.35, 0], [0.25, -0.4], [0.25, 0.4]]],
  right: [[[-0.25, 0.4], [0.35, 0], [-0.25, -0.4], [-0.25, 0.4]]],
  tilde: [[[-0.36, -0.08], [-0.2, 0.12], [0.18, -0.12], [0.36, 0.08]]],
  backquote: [[[-0.12, 0.46], [0.1, 0.24]]],
  bar: [[[0, 0.54], [0, -0.54]]],
  backslash: [[[-0.2, 0.5], [0.2, -0.5]]],
  underscore: [[[-0.36, -0.46], [0.36, -0.46]]],
  less: [[[0.3, 0.32], [-0.3, 0], [0.3, -0.32]]],
  greater: [[[-0.3, 0.32], [0.3, 0], [-0.3, -0.32]]],
  at: [arc(0, 0, 0.18, 0, 360), [[0.18, 0.18], [0.18, -0.1], [0.3, -0.18], [0.42, -0.04], ...arc(0, 0, 0.46, 10, 305)]],
  dollar: [[[0.3, 0.3], [0.14, 0.4], [-0.14, 0.4], [-0.29, 0.26], [-0.24, 0.1], [0.24, -0.1], [0.3, -0.26], [0.14, -0.4], [-0.16, -0.4], [-0.31, -0.28]], [[0, 0.56], [0, -0.56]]],
  ampersand: [[[0.36, -0.5], [-0.2, 0.2], [-0.16, 0.44], [0.04, 0.5], [0.18, 0.36], [0.12, 0.16], [-0.24, -0.08], [-0.32, -0.3], [-0.14, -0.5], [0.12, -0.44], [0.36, -0.04]]],
  asterisk: [[[0, 0.48], [0, 0]], [[-0.22, 0.36], [0.22, 0.12]], [[0.22, 0.36], [-0.22, 0.12]]],
  pound: [[[0.26, 0.34], [0.12, 0.48], [-0.06, 0.46], [-0.16, 0.28], [-0.12, -0.2], [-0.28, -0.48], [0.3, -0.48]], [[-0.3, 0], [0.12, 0]]],
  shift: [[[0, 0.48], [-0.4, 0.04], [-0.18, 0.04], [-0.18, -0.44], [0.18, -0.44], [0.18, 0.04], [0.4, 0.04], [0, 0.48]]],
  star: [[[0, 0.4], [0, -0.4]], [[-0.35, 0.2], [0.35, -0.2]], [[0.35, 0.2], [-0.35, -0.2]]],
  home: [[[-0.5, 0], [0, 0.45], [0.5, 0]], [[-0.34, 0.1], [-0.34, -0.42], [0.34, -0.42], [0.34, 0.1]]],
  menu: [[[-0.34, 0.44], [0.34, 0.44], [0.34, -0.44], [-0.34, -0.44], [-0.34, 0.44]], [[-0.18, 0.2], [0.18, 0.2]], [[-0.18, 0], [0.18, 0]], [[-0.18, -0.2], [0.18, -0.2]]],
  semicolon: [[[-0.05, 0.12], [0.05, 0.12]], [[0.04, -0.34], [-0.08, -0.62]]],
  // a speaker struck through, a microphone struck through, and a page turned back or on
  mute: [[[-0.4, 0.16], [-0.2, 0.16], [0.06, 0.4], [0.06, -0.4], [-0.2, -0.16], [-0.4, -0.16], [-0.4, 0.16]], [[0.2, 0.18], [0.46, -0.18]], [[0.46, 0.18], [0.2, -0.18]]],
  "mic-mute": [[[-0.14, 0.24], [-0.06, 0.4], [0.06, 0.4], [0.14, 0.24], [0.14, -0.04], [0.06, -0.18], [-0.06, -0.18], [-0.14, -0.04], [-0.14, 0.24]], [[0, -0.18], [0, -0.44]], [[-0.36, 0.36], [0.36, -0.36]]],
  "page-back": [[[0.02, 0.34], [0.46, 0.34], [0.46, -0.34], [0.02, -0.34], [0.02, 0.34]], [[-0.16, 0.2], [-0.46, 0], [-0.16, -0.2], [-0.16, 0.2]]],
  "page-forward": [[[-0.46, 0.34], [-0.02, 0.34], [-0.02, -0.34], [-0.46, -0.34], [-0.46, 0.34]], [[0.16, 0.2], [0.46, 0], [0.16, -0.2], [0.16, 0.2]]],
  // a telephone's receiver as it is lifted, the same laid down over the power sign, and the arrow that turns back
  handset: [[[-0.8, 0.28], [-0.72, -0.12], [-0.38, -0.14], [0.38, -0.14], [0.72, -0.12], [0.8, 0.28]]],
  hangup: [[[-0.8, 0.14], [-0.72, 0.46], [-0.2, 0.52], [0.2, 0.52], [0.72, 0.46], [0.8, 0.14]], arc(0, -0.2, 0.26, 130, 410), [[0, 0.14], [0, -0.16]]],
  uturn: [[[-0.6, 0.22], [0.2, 0.22], ...arc(0.2, -0.04, 0.26, 90, -90), [-0.34, -0.3]], [[-0.32, 0.44], [-0.6, 0.22], [-0.32, 0]]],
};

/** The two signs of a key that has two, the one had with Shift first. */
const PAIRS: Readonly<Record<string, readonly [string, string]>> = {
  backquote: ["@tilde", "@backquote"], 1: ["!", "1"], 2: ["@at", "2"], 3: ["#", "3"], 4: ["@dollar", "4"], 5: ["%", "5"], 6: ["∧", "6"], 7: ["@ampersand", "7"], 8: ["@asterisk", "8"], 9: ["(", "9"], 0: [")", "0"],
  minus: ["@underscore", "-"], equal: ["+", "="], "bracket-left": ["{", "["], "bracket-right": ["}", "]"], backslash: ["@bar", "@backslash"], semicolon: [":", "@semicolon"], quote: ['"', "'"],
  comma: ["@less", ","], period: ["@greater", "."], slash: ["?", "/"],
};
const ARROWS: Readonly<Record<string, string>> = { "arrow-left": "left", "arrow-right": "right", "arrow-up": "up", "arrow-down": "down" };

const low = (says: string, side: -1 | 1): Mark => ({ says, at: [side, -1], high: 2.3 });
const middle = (says: string, high = 2.3): Mark => ({ says, at: [0, 0], high });
/** A Mac's word at the front of its key with its sign over it at the other end. */
const signed = (word: string, sign: string, side: -1 | 1): Mark[] => [low(word, side), { says: `@${sign}`, at: [side, 1], high: 3.2 }];

const MAC: Readonly<Record<string, readonly Mark[]>> = {
  lock: [{ says: "@lock", at: [0, 0], high: 3.4 }],
  escape: [low("esc", -1)], tab: [low("tab", -1)], "caps-lock": [low("caps lock", -1)], shift: [low("shift", -1)], fn: [low("fn", -1)],
  control: signed("control", "control", 1), option: signed("option", "option", 1), command: signed("command", "command", 1),
  "command-right": signed("command", "command", -1), "option-right": signed("option", "option", -1), enter: [middle("enter")],
  delete: [low("delete", 1)], return: [low("return", 1)], "shift-right": [low("shift", 1)], power: [middle("@power", 3.4)], eject: [middle("@eject", 3.4)],
};
const PC: Readonly<Record<string, readonly Mark[]>> = {
  escape: [middle("Esc")], tab: [low("Tab", -1)], "caps-lock": [low("Caps Lock", -1)], shift: [low("Shift", -1)], "shift-right": [low("Shift", -1)], enter: [low("Enter", -1), { says: "@enter", at: [1, 0], high: 3 }],
  backspace: [middle("@backspace", 3)], delete: [middle("Del")], control: [middle("Ctrl")], "control-right": [middle("Ctrl")], fn: [middle("Fn")], meta: [middle("@meta", 3.6)], alt: [middle("Alt")], "alt-right": [middle("Alt")],
};
/** A Surface writes its longer words out; the key with its maker's mark is blank. */
const SURFACE: Readonly<Record<string, readonly Mark[]>> = { ...PC, "caps-lock": [low("Caps", -1)], enter: [middle("Enter")], backspace: [middle("Backspace", 2.1)], meta: [], menu: [middle("@menu", 3.2)], power: [middle("@power", 2.6)] };
const PI: Readonly<Record<string, readonly Mark[]>> = { ...PC, "num-lock": [middle("Num", 2.1)], "print-screen": [middle("PrtSc", 2.1)], pi: [], power: [middle("@power", 3.4)] };
/** A ThinkPad's words; its maker's two keys, with its mark and its blue bar, are blank. */
const THINKPAD: Readonly<Record<string, readonly Mark[]>> = {
  ...PC, meta: [], thinkvantage: [], "caps-lock": [low("CapsLock", -1)], enter: [{ says: "@enter", at: [-0.9, 0], high: 2.8 }, middle("Enter")], backspace: [middle("Backspace", 2.2)],
  delete: [middle("Del")], "print-screen": [middle("PrtSc", 2)], "scroll-lock": [middle("ScrLk", 2)], pause: [middle("Pause", 2)], insert: [middle("Ins", 2)], home: [middle("Home", 2)], end: [middle("End", 2)], "page-up": [middle("PgUp", 2)], "page-down": [middle("PgDn", 2)],
  menu: [middle("@menu", 3.2)], power: [middle("@power", 3)], mute: [middle("@mute", 3.4)], "mic-mute": [middle("@mic-mute", 3.4)], "volume-down": [middle("-", 3)], "volume-up": [middle("+", 3)], "page-back": [middle("@page-back", 3.4)], "page-forward": [middle("@page-forward", 3.4)],
};
/** One word over another, or a single one, about the middle of the key. */
const stack = (...words: string[]): Mark[] => words.map((says, i) => ({ says, at: [0, words.length === 1 ? 0 : 0.62 - 1.24 * i], high: words.length === 1 ? 2.6 : 2.2 }));
const pair = (over: string, under: string): Mark[] => [{ says: over, at: [0, 0.85], high: 3.6 }, { says: under, at: [0, -0.85], high: 3.6 }];
const one = (says: string, high = 4.4): Mark[] => [middle(says, high)];
type Words = Readonly<Record<string, readonly Mark[]>>;

const PAD: Words = {
  ...Object.fromEntries([...Array(10).keys()].map((n) => [`numpad${n}`, one(String(n))])),
  ...{ "numpad-add": one("+"), "numpad-subtract": one("-"), "numpad-multiply": one("@asterisk"), "numpad-divide": one("/"), "numpad-decimal": one("."), "numpad-enter": stack("Enter"), "numpad-paren-left": one("("), "numpad-paren-right": one(")"), "numpad-clear": stack("clear"), "numpad-equal": one("="), "numpad-comma": one(",") },
};
/** The first Macintosh's keyboard and the Portable's: words at the back left of their keys. */
/** The keys of a full desk keyboard that a laptop's lacks. */
const DESK: Words = {
  ...PAD, help: stack("help"), home: stack("home"), end: stack("end"), "page-up": stack("page", "up"), "page-down": stack("page", "down"), "forward-delete": stack("del"),
  mute: one("@mute", 3.4), "volume-down": one("-", 3.4), "volume-up": one("+", 3.4), lock: one("@lock", 3.4),
};
const COMPACT: Words = {
  ...DESK, escape: stack("esc"), power: one("@power", 3.4), eject: one("@eject", 3.4),
  esc: stack("Esc"), tab: stack("Tab"), "caps-lock": stack("Caps", "Lock"), shift: stack("Shift"), "shift-right": stack("Shift"), control: stack("Control"), option: stack("Option"), "option-right": stack("Option"),
  command: one("@command", 4), return: stack("Return"), enter: stack("Enter"), delete: stack("Delete"), backspace: stack("Backspace"),
  ...{ reset: stack("Reset"), repeat: stack("Rept"), colon: pair("@asterisk", ":"), at: one("@at"), underscore: one("@underscore"), caret: one("∧", 3.4), "shift-lock": stack("Shift", "Lock"), break: stack("Break"), copy: stack("Copy"), newline: stack("New", "Line"), "numpad-hash": one("#"), "numpad-delete": stack("Delete") },
  ...{ "true-video": stack("True", "Video"), "inverse-video": stack("Inv", "Video"), graph: stack("Graph"), extend: stack("Extend", "Mode"), edit: stack("Edit"), "caps-shift": stack("Caps", "Shift"), "caps-shift-right": stack("Caps", "Shift"), "symbol-shift": stack("Symbol", "Shift"), "symbol-shift-right": stack("Symbol", "Shift") },
};
const IBOOK: Words = { ...MAC, backspace: [low("delete", 1)], left: one("@left", 2.4), right: one("@right", 2.4), up: one("@up", 2.4), down: one("@down", 2.4), command: one("@command", 4), option: [low("option", -1)], control: [low("ctrl", -1)] };
const COMMODORE: Words = {
  ...PAD,
  ...{ 1: pair("!", "1"), 2: pair('"', "2"), 3: pair("#", "3"), 4: pair("@dollar", "4"), 5: pair("%", "5"), 6: pair("@ampersand", "6"), 7: pair("'", "7"), 8: pair("(", "8"), 9: pair(")", "9"), 0: one("0") },
  ...{ "arrow-left": one("←"), "arrow-up": one("↑"), plus: one("+"), minus: one("-"), pound: one("@pound"), at: one("@at"), asterisk: one("@star", 3.6), equal: one("=") },
  ...{ colon: pair("[", ":"), semicolon: pair("]", "@semicolon"), comma: pair("@less", ","), period: pair("@greater", "."), slash: pair("?", "/") },
  ...{ "clear-home": stack("CLR", "HOME"), "insert-delete": stack("INST", "DEL"), control: stack("CTRL"), restore: stack("RESTORE"), "run-stop": stack("RUN", "STOP"), "shift-lock": stack("SHIFT", "LOCK"), return: stack("RETURN"), shift: stack("SHIFT"), "shift-right": stack("SHIFT") },
  ...{ "cursor-down": stack("↑", "↓"), "cursor-right": one("⇄", 4), "crsr-down": stack("CRSR", "↓"), "crsr-right": stack("CRSR", "→"), commodore: [] },
  ...{ escape: stack("ESC"), tab: stack("TAB"), alt: stack("ALT"), "caps-lock": stack("CAPS", "LOCK"), help: stack("HELP"), "line-feed": stack("LINE", "FEED"), "display-40-80": stack("40/80"), "no-scroll": stack("NO", "SCROLL"), "cursor-up": one("↑"), "cursor-left": one("←") },
};
/** The 128 has its four cursor keys apart from each other, and its function keys in capitals. */
const C128: Words = {
  ...COMMODORE, control: stack("CONTROL"), "cursor-up": one("↑"), "cursor-down": one("↓"), "cursor-left": one("←"), "cursor-right": one("→"), "numpad-enter": stack("ENTER"),
  ...Object.fromEntries(["F1", "F3", "F5", "F7"].map((name) => [name.toLowerCase(), one(name, 2.8)])),
};
/** The PET has a key for each sign, and its digits on the pad. */
const PET: Words = {
  ...Object.fromEntries([...Array(10).keys()].map((n) => [String(n), one(String(n))])),
  ...{ exclamation: one("!"), quote: one('"'), "number-sign": one("#"), dollar: one("@dollar"), percent: one("%"), apostrophe: one("'"), ampersand: one("@ampersand"), backslash: one("@backslash"), "paren-left": one("("), "paren-right": one(")") },
  ...{ "arrow-left": one("←"), "arrow-up": one("↑"), colon: one(":"), semicolon: one("@semicolon"), comma: one(","), question: one("?"), at: one("@at"), "bracket-left": one("["), "bracket-right": one("]"), "less-than": one("@less"), "greater-than": one("@greater") },
  ...{ divide: one("/"), multiply: one("@star", 3.6), plus: one("+"), minus: one("-"), equal: one("="), point: one(".") },
  ...{ return: stack("RETURN"), shift: stack("SHIFT"), "shift-right": stack("SHIFT"), reverse: stack("OFF", "RVS"), "run-stop": stack("RUN", "STOP"), "clear-home": stack("CLR", "HOME"), "cursor-down": stack("↑", "↓"), "cursor-right": one("⇄", 4), "insert-delete": stack("INST", "DEL") },
  ...{ "tape-record": stack("REC"), "tape-rewind": stack("REW"), "tape-forward": stack("F.FWD"), "tape-play": stack("PLAY"), "tape-stop": stack("STOP") },
};
const AMIGA: Words = {
  ...PAD, escape: stack("Esc"), tab: one("⇄", 4), control: stack("Ctrl"), "caps-lock": stack("Caps", "Lock"), shift: one("@shift", 4), "shift-right": one("@shift", 4), alt: stack("Alt"), "alt-right": stack("Alt"), amiga: one("A", 3.6), "amiga-right": one("A", 3.6),
  backspace: one("←"), return: one("@enter"), delete: stack("Del"), help: stack("Help"), "arrow-left": one("←"), "arrow-right": one("→"), "arrow-up": one("↑"), "arrow-down": one("↓"), "number-sign": [], "less-than": [],
};
/** A telephone's keys: a digit and its letters beside it. */
const digit = (says: string, letters: string): Mark[] => [{ says, at: [-0.8, 0], high: 3.4 }, { says: letters, at: [0.9, 0], high: 1.7 }];
const PHONE: Words = {
  1: one("1", 3.4), 2: digit("2", "abc"), 3: digit("3", "def"), 4: digit("4", "ghi"), 5: digit("5", "jkl"), 6: digit("6", "mno"), 7: digit("7", "pqrs"), 8: digit("8", "tuv"), 9: digit("9", "wxyz"), 0: one("0", 3.4), star: one("@star", 3), hash: one("#", 3.2),
  c: one("C", 3), up: one("∧", 3.4), down: one("∨", 3.4), clear: one("C", 2),
  ...Object.fromEntries(["rcl", "clr", "sto", "fcn", "end", "pwr", "lock", "vol", "snd", "send"].map((word) => [word, one(word.toUpperCase(), 2.4)])),
};
/** The keys for two thumbs: a letter, and over it the digit or sign had with alt. */
const THUMB_SIGNS = { q: "#", w: "1", e: "2", r: "3", t: "(", y: ")", u: "@underscore", i: "-", o: "+", p: "@at", a: "@asterisk", s: "4", d: "5", f: "6", g: "/", h: ":", j: "@semicolon", k: "'", l: '"', z: "7", x: "8", c: "9", v: "?", b: "!", n: ",", m: "." };
const THUMBS: Words = {
  ...Object.fromEntries(Object.entries(THUMB_SIGNS).map(([name, sign]) => [name, [{ says: name.toUpperCase(), at: [0.55, -0.75], high: 2.5 }, { says: sign, at: [-0.75, 0.9], high: 1.6 }] satisfies Mark[]])),
  delete: one("DEL", 1.7), alt: one("ALT", 1.7), dollar: one("@dollar", 2.6), enter: one("@enter", 2.4), shift: one("@shift", 2.6), "shift-right": one("@shift", 2.6), sym: one("SYM", 1.6), 0: one("0", 2.6), back: one("@uturn", 2.6), call: one("@handset", 2.8), end: one("@hangup", 2.8),
};
/** The first Kindle's small keys. */
const READER: Words = {
  shift: one("@shift", 4.2), delete: one("@backspace", 3.4), period: one(".", 4.4), enter: one("@enter", 3.6), alt: one("ALT", 3.6), space: one("⎵", 4.4), at: one("@at", 4), slash: one("/", 4), home: one("@home", 4.4), sym: one("SYM", 3.6), search: one("SEARCH", 3.6), size: one("aA", 4),
  ...Object.fromEntries([...Array(10).keys()].map((n) => [String(n), one(String(n), 3.4)])),
};
const SETS: Readonly<Record<LegendSet, Words>> = { mac: MAC, "mac-full": { ...MAC, ...DESK }, pc: PC, surface: SURFACE, thinkpad: THINKPAD, pi: PI, compact: COMPACT, ibook: IBOOK, commodore: COMMODORE, "commodore-128": C128, pet: PET, amiga: AMIGA, phone: PHONE, thumbs: THUMBS, reader: READER };

/** The keyboards that write at the back left of each key, not in its middle. */
const CORNER: ReadonlySet<LegendSet> = new Set<LegendSet>(["amiga", "commodore-128", "compact"]);

/** What is written on a key `d` deep, by its name, each where it stands on this keyboard. */
export function legendOf(name: string, d: number, set: LegendSet): readonly Mark[] {
  const marks = marksOf(name, d, set);
  const alone = marks.length === 1;
  if (!CORNER.has(set) || (alone && /^[←→↑↓@]./u.test(`${marks[0].says} `) && marks[0].high > 3.8)) return marks;
  return marks.map((mark) => (mark.at[0] === 0 ? { ...mark, at: [-0.8, alone ? 0.75 : mark.at[1]] } : mark));
}

/** Nothing for the space bar and for a key that carries only a maker's mark. */
function marksOf(name: string, d: number, set: LegendSet): readonly Mark[] {
  const own = SETS[set][name];
  if (own) return own;
  // a telephone has no key for a single letter
  if (set === "phone" || set === "thumbs") return [];
  if (/^[a-z]$/.test(name)) return [middle(name.toUpperCase(), 4.4)];
  if (/^f\d+$/.test(name)) return [middle(set === "commodore" ? name : name.toUpperCase(), Math.min(2.8, d * 0.34))];
  const signs = PAIRS[name];
  if (signs) return [{ says: signs[0], at: [0, 0.75], high: 3.3 }, { says: signs[1], at: [0, -0.75], high: 3.3 }];
  return ARROWS[name] ? [middle(`@${ARROWS[name]}`, 2.4)] : [];
}

/** Dark writing on a pale cap and pale writing on a dark one. */
export function inkOn(cap: Material): Material {
  const { color } = MATERIALS[cap];
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(color.slice(i, i + 2), 16));
  // a grey metal looks darker than its colour
  return 0.3 * r + 0.59 * g + 0.11 * b > (MATERIALS[cap].metal > 0.5 ? 118 : 84) ? "case-ink" : "calc-print-white";
}

/** What a key that goes down says about its writing in the file: its ink and how many triangles. */
export const inked = (cap: Material, writing: THREE.BufferGeometry | null | undefined | false) => (writing ? { ink: [inkOn(cap), writing.getAttribute("position").count / 3] as const } : {});

/** A stroke cut at its sharp corners, where a mitre would run far out. */
function bends(line: readonly Point[]): Point[][] {
  const out: Point[][] = [[line[0]]];
  for (let i = 1; i < line.length; i++) {
    out[out.length - 1].push(line[i]);
    if (i + 1 === line.length) break;
    const [a, b, c] = [line[i - 1], line[i], line[i + 1]];
    const turn = (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]);
    if (turn < -0.25 * Math.hypot(b[0] - a[0], b[1] - a[1]) * Math.hypot(c[0] - b[0], c[1] - b[1])) out.push([line[i]]);
  }
  return out;
}

/** The points of a stroke without those that stand less than `fine` off the line between their neighbours. */
function eased(line: readonly Point[], fine: number): Point[] {
  const out: Point[] = [line[0]];
  for (let i = 1; i + 1 < line.length; i++) {
    const [a, b, c] = [out[out.length - 1], line[i], line[i + 1]];
    const off = Math.abs((c[0] - a[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (c[1] - a[1])) / (Math.hypot(c[0] - a[0], c[1] - a[1]) || 1);
    if (off > fine || Math.hypot(c[0] - a[0], c[1] - a[1]) < fine) out.push(b);
  }
  return line.length > 1 ? [...out, line[line.length - 1]] : out;
}

/** A stroke as a flat ribbon `thick` wide, its corners mitred and its ends square past the last point. */
function ribbon(points: readonly Point[], thick: number, out: number[]) {
  const r = thick / 2;
  const line = points.filter(([x, y], i) => i === 0 || Math.hypot(x - points[i - 1][0], y - points[i - 1][1]) > 1e-4);
  const n = line.length;
  const closed = n > 3 && Math.hypot(line[0][0] - line[n - 1][0], line[0][1] - line[n - 1][1]) < 1e-3;
  const way = (i: number): Point => {
    const [a, b] = [line[i], line[i + 1]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[0] - a[0]) / long, (b[1] - a[1]) / long];
  };
  const sides = line.map(([x, y], i) => {
    const before = i > 0 ? way(i - 1) : closed ? way(n - 2) : way(0);
    const after = i < n - 1 ? way(i) : closed ? way(0) : way(n - 2);
    const [mx, my] = [-(before[1] + after[1]), before[0] + after[0]];
    const long = Math.hypot(mx, my) || 1;
    const reach = Math.min(1.8, 1 / Math.max(0.2, (mx * -after[1] + my * after[0]) / long)) * r;
    const past = closed ? 0 : i === 0 ? -r * 0.6 : i === n - 1 ? r * 0.6 : 0;
    const [ex, ey] = [x + after[0] * past, y + after[1] * past];
    return [[ex + (mx / long) * reach, ey + (my / long) * reach], [ex - (mx / long) * reach, ey - (my / long) * reach]];
  });
  for (let i = 0; i + 1 < n; i++) {
    const [[a, b], [c, d]] = [sides[i], sides[i + 1]];
    for (const [x, y] of [a, b, d, a, d, c]) out.push(x, y, 0);
  }
}

export interface LegendPlace {
  /** The margin kept clear round the writing. */
  pad?: number;
  /** A keyboard drawn smaller than life has its writing smaller too. */
  scale?: number;
  /** How high the top of the cap stands at a place on it. Left out: flat, at nothing. */
  top?: (x: number, y: number) => number;
}

/** The writing of a key whose top is `w` by `d`, lying on it about its middle, facing +Z with +Y towards the back row. Null where the key has none. */
export function legendGeometry(name: string, w: number, d: number, set: LegendSet, { pad = 1.7, scale = 1, top }: LegendPlace = {}): THREE.BufferGeometry | null {
  const at: number[] = [];
  for (const mark of legendOf(name, d / scale, set)) {
    const high = Math.min(mark.high * scale, d * 0.62);
    const sign = mark.says.length > 1 && mark.says.startsWith("@") ? SIGNS[mark.says.slice(1)] : undefined;
    let lines = sign ? sign.map((line) => line.map(([x, y]): Point => [x * high, y * high])) : written(mark.says, high);
    const wide = (list: readonly (readonly Point[])[]) => Math.max(...list.flat().map(([x]) => Math.abs(x))) * 2;
    const room = w - 2 * pad;
    // a long word on a narrow key is drawn smaller
    const fit = Math.min(1, room / Math.max(0.01, wide(lines)));
    lines = lines.map((line) => line.map(([x, y]): Point => [x * fit, y * fit]));
    const [mx, my] = [mark.at[0] * Math.max(0, (room - wide(lines)) / 2), mark.at[1] * Math.max(0, d / 2 - pad - (high * fit) / 2)];
    for (const line of lines.map((each) => eased(each, 0.12 * scale)).flatMap(bends)) ribbon(line.map(([x, y]): Point => [x + mx, y + my]), Math.max(0.28 * scale, high * fit * 0.125), at);
  }
  if (at.length === 0) return null;
  if (top) for (let i = 0; i < at.length; i += 3) at[i + 2] = top(at[i], at[i + 1]);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  // one way for the whole word: writing has no shape of its own, and its points can then be shared
  g.setAttribute("normal", new THREE.Float32BufferAttribute(at.map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
  return g;
}
