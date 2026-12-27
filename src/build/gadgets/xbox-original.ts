import { BREAKAWAY, DUKE, SMALL, UNIT } from "../../xbox-original-moving.ts";
import type { Making } from "../doors.ts";
import { sockets } from "./xbox-original-bays.ts";
import { breakaway, lead } from "./xbox-original-cable.ts";
import { fittedPad } from "./xbox-original-fitted.ts";
import { memoryUnit } from "./xbox-original-card.ts";
import { consoleBody } from "./xbox-original-console.ts";
import { controls } from "./xbox-original-controls.ts";
import { duke, type Pad, shell, smaller, triggers } from "./xbox-original-shell.ts";

const controller = (pad: Pad): Making => (lay, state) => ({
  pieces: [...lead(pad.key, lay, state), ...lay?.plug ? fittedPad(pad) : [...shell(pad), ...sockets(pad.key), ...triggers(pad), ...controls(pad)]],
});

export const ORIGINAL_XBOX: Record<string, Making> = {
  [DUKE]: controller(duke),
  [SMALL]: controller(smaller),
  [BREAKAWAY]: breakaway,
  [UNIT]: memoryUnit,
  xbox: consoleBody,
};
