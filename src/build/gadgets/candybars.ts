// The phones with keys that are one bar, by their catalogue keys, gathered from their rows.
import type { Making } from "../doors.ts";
import { type Candybar, candybar } from "./candybar.ts";
import { BLACKBERRY_BARS } from "./candybar-blackberry.ts";
import { NOKIA_MORE_BARS } from "./candybar-nokia-more.ts";
import { NOKIA_CLASSIC_BARS } from "./candybar-nokia.ts";

export const CANDYBARS: Readonly<Record<string, Candybar>> = { ...NOKIA_CLASSIC_BARS, ...NOKIA_MORE_BARS, ...BLACKBERRY_BARS };

export const CANDYBAR_GADGETS: Readonly<Record<string, Making>> = Object.fromEntries(Object.entries(CANDYBARS).map(([key, row]) => [key, () => candybar(row)]));
