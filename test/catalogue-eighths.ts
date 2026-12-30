// The full catalogue in eighths, so that no one test is long: every device and part is in exactly one of them.
import { DEVICES, PARTS } from "../src/index.ts";
import { buildDevice, buildPart } from "../src/build/index.ts";

const CATALOGUE = [...DEVICES.map(({ key }) => ({ name: key, make: () => buildDevice(key) })), ...Object.keys(PARTS).map((id) => ({ name: id, make: () => buildPart(id) }))];
export const EIGHTHS = Array.from({ length: 8 }, (_, eighth) => ({ eighth: eighth + 1, some: CATALOGUE.filter((_, i) => i % 8 === eighth) }));

