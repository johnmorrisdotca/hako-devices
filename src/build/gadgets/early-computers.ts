import type { Making } from "../doors.ts";
import { ibm5150 } from "./ibm-5150.ts";
import { ibmDisplay } from "./ibm-display.ts";
import { ibmKeyboard } from "./ibm-keyboard.ts";
import { ibmPower } from "./ibm-leads.ts";

export const EARLY_COMPUTERS: Record<string, Making> = {
  "ibm-5150": ibm5150,
  "ibm-5150-keyboard": ibmKeyboard,
  "ibm-5151": ibmDisplay,
  "ibm-5150-power-cord": ibmPower,
};
