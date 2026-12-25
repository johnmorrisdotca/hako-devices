// The small sounds of a device's moving parts: short takes made for this package (data/sounds), none of them a maker's own sound. Loaded only by an element with `sound`, and silent until the reader has
// pressed something on the page: a device that only turns never sounds.
import type { SoundKind } from "../moving.ts";
import type { MoveDetail } from "./moves.ts";
import { CLIPS } from "./sound-clips.data.ts";

/** How loud each kind is beside the others, from 0 to 1. */
const LOUD: Readonly<Record<SoundKind, number>> = {
  "rubber-key": 0.5,
  "click-key": 0.8,
  "flat-key": 0.45,
  "mouse-button": 0.7,
  wheel: 0.35,
  "pad-button": 0.6,
  "slide-switch": 0.6,
  lid: 0.9,
  cartridge: 0.9,
  plug: 0.7,
  disc: 0.5,
  tray: 0.8,
};

/** How loud the loudest sound is, of all a page's sound can be. */
export const LOUDEST = 0.5;

/** One sound: the take, as an MP3 in base64, how loud it is from 0 to 1, and how fast it is played. */
export interface Take {
  clip: string;
  loud: number;
  rate: number;
}

/** The sound of one move. A key coming up, a lid opening and a thing taken out have takes of their own, and are lighter. `pick`, from 0 to 1, chooses the take, and `vary`, from -1 to 1, makes no two quite the same. */
export function takeOf(kind: SoundKind, move: MoveDetail["kind"], pick = 0, vary = 0): Take {
  const light = move === "release" || move === "open" || move === "out";
  const takes = CLIPS[kind][light ? "up" : "down"];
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
  if (!detail.sound || typeof AudioContext === "undefined" || navigator.userActivation?.hasBeenActive === false) return;
  context ??= new AudioContext();
  const ctx = context;
  const take = takeOf(detail.sound, detail.kind, Math.random(), Math.random() * 2 - 1);
  if (ctx.state === "running") void strike(ctx, take);
  else void ctx.resume().then(() => strike(ctx, take));
}
