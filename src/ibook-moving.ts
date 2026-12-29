import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

// 1999 clamshell. The hinge centres, swing and travel are estimates.
// The keyboard releases at the back, then turns over onto the palm rest.
const up = [0, 1, 0] as const;
const down = [0, -1, 0] as const;
const back = [0, 0, -1] as const;
const axis = [1, 0, 0] as const;
const origin = [0, 0, 0] as const;
export const ibookHinge = [0, 26, -118] as const;
export const ibookGrip = [0, 25, -139.5] as const;
export const trayCentre = [99, 10.8, -1] as const;
export const ibookJack = [163, 12.5, -105] as const;

const lift = (slide: Opening["slide"], after?: string): Opening => ({
  hinge: { at: origin, axis }, angle: 0, angleFrom: null, slide, after, sound: "plug",
});
const models = ["ibook-1999", "ibook-firewire", "ibook-se"];
const each = <T>(value: T): Record<string, T> => Object.fromEntries(models.map((key) => [key, value]));
export const IBOOK_OPENINGS: Record<string, Record<string, Opening>> = each<Record<string, Opening>>({
    lid: { hinge: { at: ibookHinge, axis }, angle: -115, angleFrom: null, sound: "laptop-lid" },
    handle: { hinge: { at: ibookGrip, axis }, angle: -94, angleFrom: null, sound: "lid" },
    tray: { ...lift([136, 0, 0]), sound: "tray" },
    "battery-door": { ...lift([0, -24, 0]), sound: "lid" },
    battery: lift([0, -16, 0], "battery-door"),
    keyboard: { hinge: { at: [0, 26, 24], axis }, angle: 163, angleFrom: null, after: "lid", sound: "lid" },
    "ram-shield": lift([0, 22, 0], "keyboard"),
});

const part = (key: string, at: Place["at"], below = false): Place => ({
  at, into: below ? up : down, up: back, takes: [key], own: true, refit: true, behind: below, sound: "plug",
});
export const IBOOK_PLACES: Record<string, Record<string, Place>> = each<Record<string, Place>>({
    keyboard: { ...part("ibook-keyboard", [0, 21.7, -31]), under: "lid" },
    "battery-door": part("ibook-battery-door", [0, 0, 94], true),
    battery: { ...part("ibook-battery", [0, 4.4, 98], true), under: "battery-door" },
    "ram-shield": { ...part("ibook-ram-shield", [0, 16.4, -32]), under: "keyboard" },
    airport: { at: [0, 18, -32], into: [0, 0, 1], up, takes: ["ibook-airport-card"], under: "keyboard", sound: "cartridge" },
    disc: { at: trayCentre, into: down, up: [0, 0, 1], takes: ["compact-disc"], under: "tray", carried: true, sound: "disc" },
    power: { at: ibookJack, into: [-1, 0, 0], up, takes: ["ibook-power-adapter"], rest: { at: [311, -115], turn: 0, coil: [289, 57] }, sound: "plug" },
});
const seat = { at: origin, into: down, up: back };
export const IBOOK_PLUGS: Record<string, Plug> = {
  "ibook-keyboard": seat,
  "ibook-battery-door": { ...seat, into: up },
  "ibook-battery": { ...seat, into: up },
  "ibook-ram-shield": seat,
  "ibook-airport-card": { at: origin, into: [0, 0, 1], up },
  "ibook-power-adapter": { at: origin, into: [0, 0, 1], up, wired: true },
};

// The small DC cable winds between the flanges. Both runs and gauges are estimates.
export const IBOOK_WIRES: Record<string, WireFacts> = {
  "ibook-power-adapter": { length: 1800, thick: 3.7, lengthFrom: null, thickFrom: null },
};
const typing: Pressing = {
  sound: "old-laptop-key",
  typed: {
    ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", ControlRight: "control",
    MetaLeft: "command", MetaRight: "command", AltLeft: "option", AltRight: "option-right",
    Enter: "return", NumpadEnter: "enter", ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  },
};
export const IBOOK_PRESSINGS: Record<string, Pressing> = { ...each(typing), "ibook-keyboard": typing };
