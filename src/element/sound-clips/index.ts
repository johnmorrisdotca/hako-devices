// Made by scripts/make-sounds.ts from data/sounds. Do not edit.
import type { SoundKind } from "../../moving.ts";
import type { KindTakes } from "../sound.ts";

/** Fetches the takes of a kind. */
export const CLIPS: Readonly<Record<SoundKind, () => Promise<KindTakes>>> = {
  "calculator-key": () => import("./calculator-key.ts").then((file) => file.TAKES),
  "cartridge": () => import("./cartridge.ts").then((file) => file.TAKES),
  "click-key": () => import("./click-key.ts").then((file) => file.TAKES),
  "desk-key": () => import("./desk-key.ts").then((file) => file.TAKES),
  "disc": () => import("./disc.ts").then((file) => file.TAKES),
  "dome-key": () => import("./dome-key.ts").then((file) => file.TAKES),
  "flat-key": () => import("./flat-key.ts").then((file) => file.TAKES),
  "laptop-key": () => import("./laptop-key.ts").then((file) => file.TAKES),
  "lid": () => import("./lid.ts").then((file) => file.TAKES),
  "metal-board-key": () => import("./metal-board-key.ts").then((file) => file.TAKES),
  "metal-pad-key": () => import("./metal-pad-key.ts").then((file) => file.TAKES),
  "mouse-button": () => import("./mouse-button.ts").then((file) => file.TAKES),
  "old-laptop-key": () => import("./old-laptop-key.ts").then((file) => file.TAKES),
  "old-mouse": () => import("./old-mouse.ts").then((file) => file.TAKES),
  "pad-button": () => import("./pad-button.ts").then((file) => file.TAKES),
  "phone-key": () => import("./phone-key.ts").then((file) => file.TAKES),
  "plug": () => import("./plug.ts").then((file) => file.TAKES),
  "quiet-mouse": () => import("./quiet-mouse.ts").then((file) => file.TAKES),
  "rubber-key": () => import("./rubber-key.ts").then((file) => file.TAKES),
  "shell-mouse": () => import("./shell-mouse.ts").then((file) => file.TAKES),
  "slide-switch": () => import("./slide-switch.ts").then((file) => file.TAKES),
  "spring-key": () => import("./spring-key.ts").then((file) => file.TAKES),
  "tactile-key": () => import("./tactile-key.ts").then((file) => file.TAKES),
  "thin-key": () => import("./thin-key.ts").then((file) => file.TAKES),
  "thumb-key": () => import("./thumb-key.ts").then((file) => file.TAKES),
  "trackpad": () => import("./trackpad.ts").then((file) => file.TAKES),
  "tray": () => import("./tray.ts").then((file) => file.TAKES),
  "wheel": () => import("./wheel.ts").then((file) => file.TAKES),
};
