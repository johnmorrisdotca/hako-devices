// The full catalogue in shares, so that no one test is long: every device and part is in exactly one of them.
import { DEVICES, PARTS } from "../src/index.ts";
import { buildDevice, buildPart } from "../src/build/index.ts";

const CATALOGUE = [...DEVICES.map(({ key }) => ({ name: key, make: () => buildDevice(key) })), ...Object.keys(PARTS).map((id) => ({ name: id, make: () => buildPart(id) }))];
export const SHARES = Array.from({ length: 24 }, (_, share) => ({ share: share + 1, some: CATALOGUE.filter((_, i) => i % 24 === share) }));

