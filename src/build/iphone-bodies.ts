// The iPhones, one row per body. Every number is read from Apple's dimensional drawing of that model unless its comment says otherwise: the Accessory Design Guidelines of 2017 and 2020 for the iPhones before the
// 12, and the sheets at developer.apple.com/accessories for the rest. The sizes are the drawing's, a hundredth finer than the spec sheets'.
//
// What a drawing does not dimension is measured from it or from Apple's picture of that model, and the row says so. Across on the back runs from the left as seen from behind. A front camera's or a sensor's radius
// is its keepout at the surface where the drawing gives no other. A body's corner radius is read from the corner's profile, where the drawing lists one, as the last value before the straight.
import type { SlabBody } from "./slab-body.ts";
import { IPHONES_2007_2019 } from "./iphone/generations-2007-2019.ts";
import { IPHONES_2020_2023 } from "./iphone/generations-2020-2023.ts";
import { IPHONES_2024_ON } from "./iphone/generations-2024-on.ts";

export const IPHONE_BODIES: readonly SlabBody[] = [...IPHONES_2007_2019, ...IPHONES_2020_2023, ...IPHONES_2024_ON];
