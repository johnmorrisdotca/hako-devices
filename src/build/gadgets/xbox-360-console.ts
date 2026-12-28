import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { place } from "../solid.ts";
import { fitted } from "./organiser-parts.ts";
import { casework, left, memorySlots } from "./xbox-360-case.ts";
import { driveBay, hardDrive } from "./xbox-360-drive.ts";
import { frontPanel, memoryFlap, rearPanel, usbFlap } from "./xbox-360-ports.ts";
import { vents } from "./xbox-360-vents.ts";
import { opticalTray } from "./xbox-360-tray.ts";

export function xbox360(_lay?: Lay, state?: DeviceState): Doored {
  const key = "xbox-360-original";
  const model: Doored = {
    pieces: [...casework(), ...driveBay(), ...frontPanel(state), ...rearPanel(), ...vents()],
    doors: [
      doorOf(key, "tray", state, opticalTray(state)),
      doorOf(key, "usb", state, usbFlap()),
      ...memorySlots.map((x, i) => doorOf(key, `memory-${i + 1}`, state, memoryFlap(x))),
    ],
  };
  const fittedState = state?.with?.drive === "xbox-360-hard-drive" ? { ...state, live: true, with: undefined } : state;
  fitted(model, place(left, 0, 0), hardDrive(), "drive", fittedState, key);
  for (const door of model.doors ?? []) if (door.name === "drive") door.pressed = state?.pressed ?? [];
  return model;
}
