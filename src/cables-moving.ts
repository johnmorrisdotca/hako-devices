import type { Plug, WireFacts } from "./moving.ts";

type SocketKind =
  | "phones" | "audio" | "usb-a" | "usb-b" | "usb-c" | "mini-usb" | "micro-usb" | "micro-usb-3"
  | "micro-usb-a" | "micro-usb-ab" | "lightning" | "dock-30" | "firewire-400" | "firewire-800"
  | "hdmi" | "mini-hdmi" | "micro-hdmi" | "displayport" | "mini-dp" | "ethernet" | "magsafe"
  | "sd" | "microsd" | "barrel"
  | "db-25" | "scsi-50" | "centronics-36" | "vga" | "dvi-i" | "dvi-d" | "adb" | "mini-din-8" | "ps2" | "s-video" | "rca" | "scart" | "toslink" | "mains-c14" | "mains-c13";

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
  ["scsi-cable", "SCSI cable / SCSIケーブル", "db-25", "scsi-50", 1000, 7.8, "plastic-beige"],
  ["vga-cable", "VGA cable / VGAケーブル", "vga", "vga", 1500, 7, "rubber"],
  ["dvi-cable", "DVI cable / DVIケーブル", "dvi-d", "dvi-d", 1500, 7, "rubber"],
  ["dvi-i-cable", "DVI-I cable / DVI-Iケーブル", "dvi-i", "dvi-i", 1500, 7, "rubber"],
  ["adb-cable", "ADB cable / ADBケーブル", "adb", "adb", 1000, 4.5, "plastic-beige"],
  ["round-serial-cable", "Round 8-pin serial cable / 丸型8ピンのシリアルケーブル", "mini-din-8", "mini-din-8", 1500, 5, "plastic-beige"],
  ["ps2-cable", "PS/2 cable / PS/2ケーブル", "ps2", "ps2", 1500, 5, "rubber"],
  ["parallel-printer-cable", "Parallel printer cable / パラレルのプリンターケーブル", "db-25", "centronics-36", 1500, 6, "plastic-beige"],
  ["s-video-cable", "S-Video cable / Sビデオケーブル", "s-video", "s-video", 1500, 6, "rubber"],
  ["rca-cable", "RCA cable / RCAケーブル", "rca", "rca", 1500, 4, "rubber"],
  ["scart-cable", "SCART cable / SCARTケーブル", "scart", "scart", 1500, 7, "rubber"],
  ["optical-cable", "Optical digital cable / 光デジタルケーブル", "toslink", "toslink", 1500, 4, "rubber"],
  ["monitor-mains-cord", "Monitor mains cord / モニター用の電源コード", "mains-c14", "mains-c13", 1500, 7, "rubber"],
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
// a digital-only plug goes into the socket that has the analogue pins too, and not the other way round
takes["dvi-i"] = [...(takes["dvi-i"] ?? []), ...(takes["dvi-d"] ?? [])];
export const CABLE_TAKES: Readonly<Partial<Record<SocketKind, readonly string[]>>> = takes;
const plug: Plug = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true };
export const CABLE_PLUGS: Readonly<Record<string, Plug>> = Object.fromEntries(
  Object.values(takes).flat().map(key => [key, plug]),
);
