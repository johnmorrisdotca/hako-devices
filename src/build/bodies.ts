import { GALAXY_BODIES } from "./galaxy-bodies.ts";
import { GALAXY_NOTE_BODIES } from "./galaxy-note-bodies.ts";
import { GALAXY_S_EARLY_BODIES } from "./galaxy-s-early-bodies.ts";
import { GALAXY_S_LATE_BODIES } from "./galaxy-s-late-bodies.ts";
import { IPAD_BODIES } from "./ipad-bodies.ts";
import { IPAD_LATE_BODIES } from "./ipad-late-bodies.ts";
import { IPHONE_BODIES } from "./iphone-bodies.ts";
import { IPOD_BODIES } from "./ipod-bodies.ts";
import { MOTOROLA_BODIES } from "./motorola-bodies.ts";
import { NEXUS_BODIES } from "./nexus-bodies.ts";
import { NEXUS_TAB_BODIES } from "./nexus-tab-bodies.ts";
import { NOKIA_BODIES } from "./nokia-bodies.ts";
import { NOKIA_CG_BODIES } from "./nokia-cg-bodies.ts";
import { OTHER_SLAB_BODIES } from "./other-slab-bodies.ts";
import { PIXEL_BODIES } from "./pixel-bodies.ts";
import { PIXEL_EARLY_BODIES } from "./pixel-early-bodies.ts";
import { PIXEL_LATE_BODIES } from "./pixel-late-bodies.ts";
import { SAMSUNG_TAB_A_BODIES } from "./samsung-tab-a-bodies.ts";
import { SAMSUNG_TAB_BODIES } from "./samsung-tab-bodies.ts";
import { SAMSUNG_TAB_HOME_BODIES } from "./samsung-tab-home-bodies.ts";
import { SAMSUNG_TAB_S_BODIES } from "./samsung-tab-s-bodies.ts";
import type { SlabBody } from "./slab-body.ts";
import { SURFACE_BODIES } from "./surface-bodies.ts";
import { WATCH_BODIES } from "./watch-bodies.ts";
import { ZUNE_BODIES } from "./zune-bodies.ts";

// Every phone and tablet that is a row of numbers.
export const SLAB_BODIES: readonly SlabBody[] = [...IPHONE_BODIES, ...IPAD_BODIES, ...IPOD_BODIES, ...WATCH_BODIES, ...GALAXY_BODIES, ...MOTOROLA_BODIES, ...NOKIA_BODIES, ...PIXEL_BODIES, ...IPAD_LATE_BODIES, ...SAMSUNG_TAB_BODIES, ...SURFACE_BODIES, ...NEXUS_TAB_BODIES, ...ZUNE_BODIES, ...PIXEL_EARLY_BODIES, ...PIXEL_LATE_BODIES, ...NEXUS_BODIES, ...GALAXY_S_EARLY_BODIES, ...GALAXY_S_LATE_BODIES, ...GALAXY_NOTE_BODIES, ...OTHER_SLAB_BODIES, ...NOKIA_CG_BODIES, ...SAMSUNG_TAB_HOME_BODIES, ...SAMSUNG_TAB_S_BODIES, ...SAMSUNG_TAB_A_BODIES];
