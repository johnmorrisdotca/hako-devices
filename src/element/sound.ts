// The small sounds of a device's moving parts, made here with Web Audio: a burst of noise through a filter and a short tone under it. No recording, so nothing to download and no licence to check, and no
// sound that belongs to a maker. Loaded only by an element with `sound`, and silent until the reader has pressed something on the page: a device that only turns never sounds.
import type { SoundKind } from "../moving.ts";
import type { MoveDetail } from "./moves.ts";

/** One sound: the noise's filter, where it sits in hertz and how sharp it is, how long the noise and the tone last in seconds, the tone's hertz, and how loud it all is from 0 to 1. */
export interface Voice {
  filter: "lowpass" | "bandpass" | "highpass";
  noise: number;
  q: number;
  hiss: number;
  tone: number;
  ring: number;
  loud: number;
}

const VOICES: Readonly<Record<SoundKind, Voice>> = {
  "rubber-key": { filter: "lowpass", noise: 900, q: 0.7, hiss: 0.03, tone: 150, ring: 0.04, loud: 0.5 },
  "click-key": { filter: "bandpass", noise: 2600, q: 1.4, hiss: 0.022, tone: 210, ring: 0.035, loud: 0.8 },
  "flat-key": { filter: "bandpass", noise: 1700, q: 0.9, hiss: 0.015, tone: 260, ring: 0.02, loud: 0.45 },
  "mouse-button": { filter: "highpass", noise: 3800, q: 0.8, hiss: 0.007, tone: 1900, ring: 0.008, loud: 0.7 },
  wheel: { filter: "bandpass", noise: 3000, q: 3, hiss: 0.006, tone: 900, ring: 0.006, loud: 0.35 },
  "pad-button": { filter: "lowpass", noise: 650, q: 0.9, hiss: 0.04, tone: 120, ring: 0.05, loud: 0.6 },
  "slide-switch": { filter: "bandpass", noise: 1300, q: 1.2, hiss: 0.05, tone: 320, ring: 0.03, loud: 0.6 },
  lid: { filter: "lowpass", noise: 420, q: 0.8, hiss: 0.11, tone: 85, ring: 0.12, loud: 0.9 },
  cartridge: { filter: "lowpass", noise: 700, q: 1, hiss: 0.09, tone: 110, ring: 0.08, loud: 0.9 },
  plug: { filter: "bandpass", noise: 1500, q: 1.2, hiss: 0.03, tone: 170, ring: 0.04, loud: 0.7 },
  disc: { filter: "bandpass", noise: 2100, q: 2, hiss: 0.025, tone: 520, ring: 0.03, loud: 0.5 },
  tray: { filter: "lowpass", noise: 500, q: 0.8, hiss: 0.16, tone: 95, ring: 0.1, loud: 0.8 },
};

/** How loud the loudest sound is, of all a page's sound can be: quiet. */
export const LOUDEST = 0.16;

/** The sound of one move. A key coming up, a lid opening and a thing taken out are lighter and a little higher than a key going down, a lid shutting on its catch and a thing pushed home. `vary`, from -1 to 1,
 * makes no two quite the same. */
export function voiceOf(kind: SoundKind, move: MoveDetail["kind"], vary = 0): Voice {
  const voice = VOICES[kind];
  const light = move === "release" || move === "open" || move === "out";
  const pitch = (light ? 1.22 : 1) * (1 + 0.06 * vary);
  return { ...voice, noise: voice.noise * pitch, tone: voice.tone * pitch, loud: voice.loud * (light ? 0.55 : 1) * (1 + 0.15 * vary) };
}

let context: AudioContext | null = null;
let hiss: AudioBuffer | null = null;

function strike(ctx: AudioContext, voice: Voice): void {
  if (!hiss) {
    hiss = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.5), ctx.sampleRate);
    const data = hiss.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const now = ctx.currentTime + 0.005;
  const out = ctx.createGain();
  out.gain.value = LOUDEST * voice.loud;
  out.connect(ctx.destination);
  const noise = ctx.createBufferSource();
  noise.buffer = hiss;
  const filter = ctx.createBiquadFilter();
  filter.type = voice.filter;
  filter.frequency.value = voice.noise;
  filter.Q.value = voice.q;
  const fade = ctx.createGain();
  fade.gain.setValueAtTime(1, now);
  fade.gain.exponentialRampToValueAtTime(0.001, now + voice.hiss);
  noise.connect(filter).connect(fade).connect(out);
  noise.start(now, Math.random() * 0.3, voice.hiss + 0.01);
  const tone = ctx.createOscillator();
  tone.frequency.setValueAtTime(voice.tone, now);
  tone.frequency.exponentialRampToValueAtTime(voice.tone * 0.6, now + voice.ring);
  const swell = ctx.createGain();
  swell.gain.setValueAtTime(0.7, now);
  swell.gain.exponentialRampToValueAtTime(0.001, now + voice.ring);
  tone.connect(swell).connect(out);
  tone.start(now);
  tone.stop(now + Math.max(voice.ring, voice.hiss) + 0.02);
  tone.onended = () => out.disconnect();
}

/** Plays the sound of a move, if it has one and the reader has pressed something on the page by now. */
export function play(detail: MoveDetail): void {
  if (!detail.sound || typeof AudioContext === "undefined" || navigator.userActivation?.hasBeenActive === false) return;
  context ??= new AudioContext();
  const ctx = context;
  const voice = voiceOf(detail.sound, detail.kind, Math.random() * 2 - 1);
  if (ctx.state === "running") strike(ctx, voice);
  else void ctx.resume().then(() => strike(ctx, voice));
}
