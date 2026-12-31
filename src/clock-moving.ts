import type { Pressing } from "./moving.ts";

/** The buttons of the clocks, and how they sound. */
export const CLOCK_PRESSINGS: Readonly<Record<string, Pressing>> = Object.fromEntries(["led-clock-radio", "flip-clock-radio", "nixie-clock", "lcd-desk-clock", "wooden-led-clock", "projection-alarm-clock", "kitchen-timer-clock", "travel-alarm-clock", "fluorescent-desk-clock", "word-clock"].map((key) => [key, { sound: "click-key" }]));
