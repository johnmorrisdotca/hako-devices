// What a row of a one-piece phone may say: its outline, its keys and its board, in the pixels of its photograph.
import type { Material } from "../kit.ts";
import type { Piece, Point } from "../solid.ts";
import type { Says } from "./phone-parts.ts";
import type { Mould } from "./bar-shell.ts";

/** A box of the photograph: left, top, right and foot, and the radius of its corners, in pixels. */
export type Box4 = readonly [x0: number, y0: number, x1: number, y1: number, r?: number];

/** The signs of the keys, each drawn here: the two handsets, the dash and dots of the keys under the screen, arrows, and the rest. */
export type Sign = "send" | "end" | "c" | "dash" | "dot" | "up" | "down" | "left" | "right" | "power" | "menu" | "slash" | "backslash" | "back" | "enter" | "shift" | "space" | "home" | "calendar" | "book" | "letter" | "camera" | "speaker";

export interface Cap {
  /** Its middle, width and height in the photograph, or its outline. */
  at?: readonly [x: number, y: number, w: number, h: number];
  poly?: readonly Point[];
  /** The corners, as a part of the shorter side: 0.5 is a pill or an oval. */
  r?: number;
  turn?: number;
  sign?: Sign;
  word?: string;
  says?: readonly Says[];
  ink?: Material;
  mat?: Material;
  high?: number;
}

export interface Numbers {
  accents?: Readonly<Record<string, readonly [Material, Material]>>;
  legends?: Readonly<Record<string, readonly Says[]>>;
  /** The middles of the three columns, and of the four rows as they stand in the middle column. */
  x: readonly [number, number, number];
  y: readonly [number, number, number, number];
  w: number;
  h: number;
  /** How much lower the two outer columns stand (one figure, or one for each row), and how far they lean, in pixels and degrees. */
  drop?: number | readonly [number, number, number, number];
  lean?: number;
  r?: number;
  /** The letters of an older phone, from 0 to 9, where they are not the present ones. */
  abc?: readonly string[];
  /** Letters beside the digit, under it, over it or none. */
  letters?: "beside" | "under" | "over" | "none";
  /** Letters too fine for a drawing that has two halves to show: in the model only. */
  fine?: boolean;
  /** Outlines for keys that are not ovals, in pixels: four for the left column and four for the middle, the right column being the left one turned over; or one for each key. */
  shapes?: { left: readonly (readonly Point[])[]; middle: readonly (readonly Point[])[] } | { each: readonly (readonly Point[])[] };
  mat?: Material;
  ink?: Material;
  high?: number;
  /** The height of a digit in millimetres. */
  print?: number;
  /** The small signs on the four keys without an alphabet. */
  symbols?: "phone" | "metal";
  stripe?: Material;
  firstMiddle?: readonly Point[];
}

/** A keyboard of letters. Each entry of `rows` is [y, x of its first key, x of its last, keys]; a key is `name`, `name:sign above it`, and `*3` for one three keys wide. */
export interface Board {
  w: number;
  h: number;
  r?: number;
  mat?: Material;
  ink?: Material;
  /** The colour of the second sign, over the letter, and of it where it is a digit. */
  alt?: Material;
  num?: Material;
  /** How much lower the keys at the ends of a row stand than the middle ones, in pixels, and how far they lean, in degrees. */
  bow?: number;
  lean?: number;
  high?: number;
  /** Keys in another colour: the cap, its writing and their names. */
  other?: readonly [mat: Material, ink: Material, names: string];
  /** The height of a letter in millimetres. */
  print?: number;
  rows: readonly (readonly [y: number, x0: number, x1: number, keys: string, bow?: number])[];
  signs?: Readonly<Record<string, Sign>>;
  blankSpace?: boolean;
  footHeight?: number;
}

export interface Candybar {
  /** A word printed on the face: it, the middle of it as the photograph has it, its colour and its width in the photograph. */
  word?: readonly [word: string, x: number, y: number, material: Material, wide: number];
  mould?: Mould;
  board?: Board;
  /** Width, depth and height of the body, in millimetres. */
  size: readonly [number, number, number];
  /** The photograph: the pixel of the middle line, of the top and foot of the body, and its widest width in pixels. */
  from: readonly [middle: number, top: number, foot: number, wide: number];
  /** The right half of the outline, from the middle of the top to the middle of the foot, in pixels. */
  half: readonly Point[];
  shell: Material;
  /** The back half, when it is not the shell's colour. */
  rear?: Material;
  cap?: Material;
  ink?: Material;
  /** How far the front and the back are rounded, in millimetres. */
  round?: readonly [front: number, back: number];
  /** A shallow face with a flush window and smaller outlines for the drawing. */
  compact?: boolean;
  /** Depth reserved for the lens and its cover. */
  rearRise?: number;
  /** A second bezel, a key surround or a strip of trim, in the same coordinates as the window. */
  trim?: readonly (readonly [mat: Material, box: Box4, high: number])[];
  /** Raised covers on the face: a material and an outline in pixels (a right half when it starts and ends on the middle line), and how high it stands. */
  plates?: readonly (readonly [mat: Material, points: readonly Point[], high?: number])[];
  window?: readonly [mat: Material, box: Box4];
  /** The screen: a grey display of its own colour, or a lit colour screen. Left out on a half with none. */
  lcd?: Box4;
  screen?: Material | "lit";
  /** Openings over the ear. */
  holes?: readonly Box4[];
  /** Flat marks on the face: a material and a box. */
  marks?: readonly (readonly [mat: Material, box: Box4])[];
  keys: Readonly<Record<string, Cap>>;
  numbers?: Numbers;
  /** The key that moves the choice: a bar, a rocker up and down, or a pad of four with a key in its middle. */
  nav?: {
    kind: "bar" | "rocker" | "pad" | "stick";
    at: readonly [x: number, y: number, w: number, h: number];
    poly?: readonly Point[];
    r?: number;
    mat?: Material;
    mid?: Material;
    ink?: Material;
    click?: boolean;
    media?: boolean;
    /** A mark on the centre key or its size as a fraction of the pad. */
    centre?: Says | number;
    marks?: readonly Says[];
  };
  /** Keys on the sides: the side, the name, and its middle and length down the photograph. */
  sides?: readonly (readonly [side: "left" | "right", name: string, y: number, long: number])[];
  /** A key on the top: its middle across and its width. */
  power?: readonly [x: number, w: number, round?: boolean];
  /** Curves cut more coarsely, where the model or the drawing is near its limit: how many times. */
  coarse?: number;
  /** A half of a folding or sliding phone that has no sockets of its own. */
  blind?: boolean;
  /** The back and edge fittings, measured in millimetres. */
  fittings?: (rear: number) => Piece[];
  shutter?: (rear: number) => Piece[];
  /** The antenna's stub over the top: its middle across, its width and how far it stands over the top. */
  antenna?: readonly [x: number, w: number, over: number, mat?: Material];
  /** The back, in parts of the width from the left as seen from behind and of the height from the top: a camera, a flash, a speaker, the seam of the cover. */
  back?: {
    camera?: readonly [x: number, y: number, r: number];
    flash?: readonly [x: number, y: number, r: number];
    speaker?: readonly [x: number, y: number, holes: number];
    seam?: number;
    plates?: readonly (readonly [mat: Material, x0: number, y0: number, x1: number, y1: number, r: number])[];
  };
}
