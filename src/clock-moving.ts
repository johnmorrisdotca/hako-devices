import type { Pressing } from "./moving.ts";

/** The buttons of the clocks, and how they sound. */
export const CLOCK_PRESSINGS: Readonly<Record<string, Pressing>> = Object.fromEntries(["led-clock-radio", "flip-clock-radio", "nixie-clock", "lcd-desk-clock"].map((key) => [key, { sound: "click-key" }]));
