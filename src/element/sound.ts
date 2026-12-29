// The small sounds of a device's moving parts: short takes made for this package (data/sounds), none of them a maker's own sound. Loaded only by an element with `sound`, and silent until the reader has
// pressed something on the page: a device that only turns never sounds.
import type { SoundKind } from "../moving.ts";
import type { MoveDetail } from "./moves.ts";
import { CLIPS } from "./sound-clips/index.ts";

/** How loud each kind is beside the others, from 0 to 1. */
const LOUD: Readonly<Record<SoundKind, number>> = {
  "rubber-key": 0.5,
  "click-key": 0.8,
  "flat-key": 0.45,
  "mouse-button": 0.7,
  wheel: 0.35,
  "desk-key": 0.7,
  "spring-key": 0.95,
  "tactile-key": 0.75,
  "dome-key": 0.6,
  "laptop-key": 0.45,
  "thin-key": 0.45,
  "old-laptop-key": 0.55,
  "metal-board-key": 0.45,
  "thumb-key": 0.45,
  "phone-key": 0.4,
  "metal-pad-key": 0.45,
  "calculator-key": 0.55,
  "old-mouse": 0.75,
  "shell-mouse": 0.6,
  "quiet-mouse": 0.4,
  trackpad: 0.5,
  "pad-button": 0.6,
  "slide-switch": 0.6,
  lid: 0.9,
  cartridge: 0.9,
  plug: 0.7,
  disc: 0.5,
  tray: 0.8,
  "tape-key": 0.9,
  flip: 0.8,
  "laptop-lid": 0.8,
  "card-click": 0.6,
  "memory-clip": 0.8,
  "battery-door": 0.7,
  stylus: 0.5,
  magnet: 0.6,
  "usb-plug": 0.7,
  "office-mouse": 0.65,
  "ball-roll": 0.35,
  floppy: 0.85,
  "player-wheel": 0.6,
  "player-select": 0.6,
  "scroll-tick": 0.3,
};

/** How loud the loudest sound is, of all a page's sound can be. */
export const LOUDEST = 0.5;

/** One sound: the take, as an MP3 in base64, how loud it is from 0 to 1, and how fast it is played. */
export interface Take {
  clip: string;
  loud: number;
  rate: number;
}

/** The takes of one kind of part: going down, shutting or going in, and the way back. A part whose way back makes no sound has none for it. */
export interface Takes {
  readonly down: readonly string[];
  readonly up: readonly string[];
}

/** The keys of a keyboard that sound unlike its letters. */
export type BigKey = "space" | "enter" | "backspace" | "shift";

/** The takes of a kind, and of its big keys where it is a keyboard with some. */
export interface KindTakes extends Takes {
  readonly big?: Readonly<Partial<Record<BigKey, Takes>>>;
}

const BIG: readonly (readonly [RegExp, BigKey])[] = [
  [/^space/, "space"],
  [/^(enter|return)/, "enter"],
  [/^(backspace|delete|del|insert-delete|rubout)/, "backspace"],
  [/^(shift|caps|tab|control|ctrl)/, "shift"],
];

/** Which of the big keys a key is, by its name. */
export const bigKeyOf = (name: string): BigKey | undefined => BIG.find(([names]) => names.test(name))?.[1];

/** The sound of one move out of its kind's takes, or null where that way makes none. A key coming up, a lid opening and a thing taken out have takes of their own, and are lighter. `pick`, from 0 to 1, chooses the take, and `vary`, from -1 to 1, makes no two quite the same. */
export function takeOf(from: KindTakes, kind: SoundKind, move: Pick<MoveDetail, "kind" | "name">, pick = 0, vary = 0): Take | null {
  const light = move.kind === "release" || move.kind === "open" || move.kind === "out";
  const big = bigKeyOf(move.name);
  const way = light ? "up" : "down";
  const own = big && from.big?.[big]?.[way];
  const takes = own?.length ? own : from[way];
  if (takes.length === 0) return null;
  return { clip: takes[Math.min(takes.length - 1, Math.floor(pick * takes.length))], loud: LOUD[kind] * (light ? 0.55 : 1) * (1 + 0.1 * vary), rate: 1 + 0.03 * vary };
}

/** A take made ready: its samples, where it starts (an MP3 has a little silence before it) and its highest point. */
interface Ready {
  buffer: AudioBuffer;
  start: number;
  peak: number;
}

let context: AudioContext | null = null;
const ready = new Map<string, Promise<Ready>>();

async function decode(ctx: AudioContext, clip: string): Promise<Ready> {
  const buffer = await ctx.decodeAudioData(Uint8Array.from(atob(clip), (letter) => letter.charCodeAt(0)).buffer);
  const data = buffer.getChannelData(0);
  let peak = 0;
  for (const value of data) peak = Math.max(peak, Math.abs(value));
  const first = data.findIndex((value) => Math.abs(value) > peak * 0.02);
  return { buffer, start: Math.max(0, first / buffer.sampleRate - 0.001), peak: peak || 1 };
}

async function strike(ctx: AudioContext, take: Take): Promise<void> {
  let made = ready.get(take.clip);
  if (!made) {
    made = decode(ctx, take.clip);
    ready.set(take.clip, made);
  }
  const { buffer, start, peak } = await made;
  const out = ctx.createGain();
  out.gain.value = (LOUDEST * take.loud) / peak;
  out.connect(ctx.destination);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = take.rate;
  source.connect(out);
  source.start(0, start);
  source.onended = () => out.disconnect();
}

/** Plays the sound of a move, if it has one and the reader has pressed something on the page by now. */
export function play(detail: MoveDetail): void {
  const { sound } = detail;
  if (!sound || typeof AudioContext === "undefined" || navigator.userActivation?.hasBeenActive === false) return;
  context ??= new AudioContext();
  const ctx = context;
  void Promise.all([CLIPS[sound](), ctx.state === "running" ? undefined : ctx.resume()]).then(([takes]) => {
    const take = takeOf(takes, sound, detail, Math.random(), Math.random() * 2 - 1);
    if (take) return strike(ctx, take);
  });
}
