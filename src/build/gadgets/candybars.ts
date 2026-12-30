// The phones with keys that are one bar, by their catalogue keys, gathered from their rows.
import { motorolaV70 } from "./v70.ts";
import { doorOf, type Making } from "../doors.ts";
import { lateBar } from "./bar-details.ts";
import { type Candybar, candybar } from "./candybar.ts";
import { BLACKBERRY_BARS } from "./candybar-blackberry.ts";
import { BLACKBERRY_SISTERS } from "./candybar-blackberry-sisters.ts";
import { ERICSSON_BARS } from "./candybar-ericsson.ts";
import { NOKIA_MORE_BARS } from "./candybar-nokia-more.ts";
import { NOKIA_CLASSIC_BARS } from "./candybar-nokia.ts";
import { CAMERA_BARS as NOKIA_CAMERA_BARS } from "./candybar-nokia-camera.ts";
import { GAME_BARS } from "./candybar-nokia-games.ts";
import { LATE_BARS } from "./candybar-nokia-late.ts";
import { SHAPED_BARS } from "./candybar-nokia-shapes.ts";
import { SIEMENS_BARS } from "./candybar-siemens.ts";
import { SONY_ERICSSON_BARS } from "./candybar-sony-ericsson.ts";
import { TREO_BARS } from "./candybar-treo.ts";
import { FIRST_BARS } from "./candybar-first.ts";
import { SLAB_BARS } from "./candybar-slabs.ts";
import { HANDHELD_BARS } from "./candybar-handhelds.ts";
import { MOTOROLA_BARS } from "./candybar-motorola.ts";
import { CAMERA_BARS as SONY_ERICSSON_CAMERA_BARS } from "./candybar-cameras.ts";

export const CANDYBARS: Readonly<Record<string, Candybar>> = {
  ...NOKIA_CLASSIC_BARS, ...NOKIA_MORE_BARS, ...BLACKBERRY_BARS, ...BLACKBERRY_SISTERS, ...SONY_ERICSSON_BARS, ...SIEMENS_BARS, ...TREO_BARS, ...FIRST_BARS, ...SLAB_BARS, ...HANDHELD_BARS,
  ...LATE_BARS, ...NOKIA_CAMERA_BARS, ...SHAPED_BARS, ...GAME_BARS, ...SONY_ERICSSON_CAMERA_BARS, ...MOTOROLA_BARS, ...ERICSSON_BARS,
};

export const CANDYBAR_GADGETS: Readonly<Record<string, Making>> = { v70: motorolaV70, ...Object.fromEntries(
  Object.entries(CANDYBARS).map(([key, row]): [string, Making] => [key, (_, state) => {
    if (row.mould) return lateBar(key, row, state);
    const phone = candybar(row);
    if (!row.shutter) return phone;
    const shutter = doorOf(key, "shutter", state, { pieces: row.shutter(-row.size[1] / 2 + (row.rearRise ?? 0)) });
    return { ...phone, doors: [{ ...shutter, behind: true }] };
  }]),
) };
