// Classify the wishlist's own device types. More specific chassis and carrier-board
// tags share only the matching form-factor group, as described by the Intel source
// pages on those rows and the NUC Element models in src/build/nuc/elements.ts.
import { type MachineTag, type MachineTagId, TAGS } from "../src/machine-tags.ts";

const byType: Readonly<Record<string, readonly MachineTagId[]>> = {
  Appliance: ["appliance"],
  "Arcade machine": ["arcade-machine"],
  Board: ["expansion-board"], // The NeXTdimension board in data/wishlist.json.
  Calculator: ["calculator"],
  Camera: ["peripheral"],
  Clock: ["clock"],
  "Compute module": ["compute-module"],
  Computer: ["computer"],
  Desktop: ["desktop"],
  Disc: ["disc"],
  Display: ["display"],
  "E-reader": ["e-reader"],
  Earbuds: ["wearable"],
  "Game accessory": ["game-accessory"],
  "Game cartridge": ["game-cartridge"],
  "Game controller": ["game-controller"],
  "Handheld console": ["handheld-console"],
  Headset: ["wearable"],
  "Home computer": ["home-computer"],
  "Home console": ["home-console"],
  "Hybrid console": ["hybrid-console", "handheld-console", "home-console"],
  Keyboard: ["peripheral"],
  "Keyboard computer": ["desktop"],
  Laptop: ["laptop"],
  "Media player": ["media-player"],
  Record: ["record"],
  "Floppy disk": ["floppy-disk"],
  "Tape cassette": ["tape-cassette"],
  "Game card": ["game-card"],
  "Memory card": ["memory-card"],
  "USB stick": ["usb-stick"],
  "Disc case": ["disc-case"],
  "Open reel": ["open-reel"],
  "Paper media": ["paper-media"],
  "Memory module": ["memory-module"],
  "Storage drive": ["storage-drive"],
  "Battery": ["battery"],
  "Security key": ["security-key"],
  "USB adapter": ["usb-adapter"],
  "Microcontroller board": ["microcontroller-board"],
  "Mini PC": ["mini-pc"],
  Mouse: ["peripheral"],
  "Music player": ["music-player"],
  NAS: ["storage-appliance"],
  Network: ["network-device"],
  Other: ["other-device"],
  PDA: ["pda"],
  Pager: ["pager"],
  Peripheral: ["peripheral"],
  Phone: ["phone"],
  Printer: ["peripheral"],
  Projector: ["projector"],
  Remote: ["peripheral"],
  Scanner: ["peripheral"],
  Server: ["server"],
  "Single-board computer": ["single-board-computer"],
  Speaker: ["speaker"],
  "Streaming device": ["streaming-device"],
  Stylus: ["peripheral"],
  "TV device": ["streaming-device"],
  Tablet: ["tablet"],
  Tabletop: ["tabletop"],
  Tower: ["desktop"],
  Toy: ["toy"],
  Tracker: ["peripheral"],
  Trackpad: ["peripheral"],
  Watch: ["wearable"],
  Workstation: ["workstation"],
};

const nucElements: Readonly<Record<string, readonly MachineTagId[]>> = {
  "nuc-assembly-element": ["carrier-board"],
  "nuc-pro-chassis-element": ["enclosure"],
  "nuc-rugged-chassis-element": ["enclosure"],
};

const definitions: readonly MachineTag[] = TAGS;
const parents = new Map(definitions.map(({ id, parent }) => [id, parent]));

export interface MachineTagRow {
  key: string;
  formFactorGroup: string;
  tags: { type?: readonly string[] };
}

/** Kind IDs supported by the row, with ancestors in the same sorted list. */
export function readMachineTagIds({ key, formFactorGroup, tags }: MachineTagRow): readonly MachineTagId[] {
  if (!tags.type?.length) throw new Error(`${key}: missing machine type`);
  const own = tags.type.flatMap((type) => {
    if (!Object.hasOwn(byType, type)) throw new Error(`${key}: no kind tag for type "${type}"`);
    if (type === "Mini PC" && Object.hasOwn(nucElements, formFactorGroup)) return nucElements[formFactorGroup];
    // The Switch Lite is handheld-only according to the Switch page on its row.
    if (type === "Hybrid console" && key === "nintendo-switch-lite") return ["handheld-console"] as const;
    // The Adventure Vision is a game console that sits on a table.
    if (key === "entex-adventure-vision") return ["tabletop", "game-console"] as const;
    return byType[type];
  });
  const expanded = new Set<MachineTagId>();
  for (const tag of own) {
    for (let id: MachineTagId | undefined = tag; id !== undefined && !expanded.has(id); id = parents.get(id)) expanded.add(id);
  }
  return [...expanded].sort();
}
