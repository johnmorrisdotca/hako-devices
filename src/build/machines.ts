// Well-known machines, each one body with marks on its front and top: one description for its mesh and its drawing, placed from its published size. Plain geometry: no mark or logo.
import { CALCULATORS } from "./machines/calculators.ts";
import { CONSOLES } from "./machines/consoles.ts";
import { EARLY } from "./machines/early.ts";
import { PHONES } from "./machines/phones.ts";
import { PLAYERS } from "./machines/players.ts";
import type { MachineSpec } from "./machines/spec.ts";

export { eachMark, machine, smileOutline } from "./machines/geometry.ts";
export { bandPoints, type MachineSpec, type Mark, type MarkKind } from "./machines/spec.ts";

export const MACHINES: Readonly<Record<string, MachineSpec>> = { ...EARLY, ...CALCULATORS, ...CONSOLES, ...PLAYERS, ...PHONES };
