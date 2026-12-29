import type { Plug, WireFacts } from "./moving.ts";

type SocketKind =
  | "phones" | "audio" | "usb-a" | "usb-b" | "usb-c" | "mini-usb" | "micro-usb" | "micro-usb-3"
  | "micro-usb-a" | "micro-usb-ab" | "lightning" | "dock-30" | "firewire-400" | "firewire-800"
  | "hdmi" | "mini-hdmi" | "micro-hdmi" | "displayport" | "mini-dp" | "ethernet" | "magsafe"
  | "sd" | "microsd" | "barrel";

// Plugged end first. Cord lengths and gauges in millimetres are estimates.
export const CABLE_ROWS = [
  ["usb-a-to-lightning-cable", "USB-A to Lightning cable / USB-A・Lightningケーブル", "lightning", "usb-a", 1000, 3, "plastic-white"],
  ["usb-c-to-usb-c-cable", "USB-C to USB-C cable / 両端がUSB-Cのケーブル", "usb-c", "usb-c", 1000, 3.5, "plastic-white"],
  ["usb-a-to-micro-usb-cable", "USB-A to Micro-USB B cable / USB-A・Micro-USB Bケーブル", "micro-usb", "usb-a", 1000, 3.5, "rubber"],
  ["usb-a-to-mini-usb-cable", "USB-A to Mini-USB B cable / USB-A・Mini-USB Bケーブル", "mini-usb", "usb-a", 1000, 3.5, "rubber"],
  ["usb-a-to-dock-30-cable", "USB-A to 30-pin dock cable / USB-A・30ピンのドックケーブル", "dock-30", "usb-a", 1000, 3.5, "plastic-white"],
  ["usb-a-to-usb-b-cable", "USB-A to USB-B cable / USB-A・USB-Bケーブル", "usb-b", "usb-a", 1500, 4.5, "rubber"],
  ["hdmi-cable", "HDMI cable / HDMIケーブル", "hdmi", "hdmi", 1500, 6, "rubber"],
  ["ethernet-cable", "Ethernet cable / LANケーブル", "ethernet", "ethernet", 1500, 5.5, "usb-blue"],
  ["firewire-400-cable", "FireWire 400 cable / FireWire 400ケーブル", "firewire-400", "firewire-400", 1500, 5, "rubber"],
] as const;

export type CableEnd = (typeof CABLE_ROWS)[number][2 | 3];
export const CABLE_WIRES: Readonly<Record<string, WireFacts>> = Object.fromEntries(
  CABLE_ROWS.map(([key, , , , length, thick]) => [key, { length, thick, lengthFrom: null, thickFrom: null }]),
);

// A place selects a plug by key. The USB-A end of a mixed cable has its own
// placement key so the same cable can be laid the other way round.
const takes: Partial<Record<SocketKind, string[]>> = {};
for (const [key, , first, second] of CABLE_ROWS) {
  takes[first] = [...(takes[first] ?? []), key];
  if (second !== first) takes[second] = [...(takes[second] ?? []), `${key}-${second}`];
}
export const CABLE_TAKES: Readonly<Partial<Record<SocketKind, readonly string[]>>> = takes;
const plug: Plug = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true };
export const CABLE_PLUGS: Readonly<Record<string, Plug>> = Object.fromEntries(
  Object.values(takes).flat().map(key => [key, plug]),
);
