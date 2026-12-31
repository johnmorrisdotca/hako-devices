// Every clock, by its key.
import type { Making } from "../doors.ts";
import { schoolClock, shipClock, tambourClock, twinBell } from "./clocks-hands.ts";
import { flipRadio, lcdClock, ledRadio, nixieClock } from "./clocks-lit.ts";
import { fluorescentClock, kitchenTimer, projectionClock, travelClock, wooden, wordClock } from "./clocks-figures.ts";
import { carriageClock, catClock, cuckooClock, stationClock, sunburstClock, wallPendulum } from "./clocks-walls.ts";

export const CLOCKS: Readonly<Record<string, Making>> = {
  "led-clock-radio": ledRadio,
  "flip-clock-radio": flipRadio,
  "nixie-clock": nixieClock,
  "lcd-desk-clock": lcdClock,
  "twin-bell-alarm-clock": twinBell,
  "tambour-mantel-clock": tambourClock,
  "school-wall-clock": schoolClock,
  "ships-clock": shipClock,
  "cuckoo-clock": cuckooClock,
  "carriage-clock": carriageClock,
  "pendulum-wall-clock": wallPendulum,
  "station-clock": stationClock,
  "sunburst-clock": sunburstClock,
  "cat-clock": catClock,
  "wooden-led-clock": wooden,
  "projection-alarm-clock": projectionClock,
  "kitchen-timer-clock": kitchenTimer,
  "travel-alarm-clock": travelClock,
  "fluorescent-desk-clock": fluorescentClock,
  "word-clock": wordClock,
};
