import type { Pressing } from "./moving.ts";

/** The reader's keys on a keyboard laid out for a PC. */
const typed = { ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", ControlRight: "control-right", AltLeft: "alt", AltRight: "alt-right", MetaLeft: "windows", ContextMenu: "menu" };

/** The keys and buttons of what stands on a desk, and how they sound. */
export const DESK_GEAR_PRESSINGS: Record<string, Pressing> = {
  "mechanical-keyboard": { sound: "tactile-key", typed },
  "mechanical-keyboard-compact": { sound: "tactile-key", typed },
  "beige-office-keyboard": { sound: "desk-key", typed },
  "beige-tube-monitor": { sound: "click-key" },
  "gaming-tower": { sound: "click-key" },
};
