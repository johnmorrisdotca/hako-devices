import { type Gadget, roundRect, sheet } from "../solid.ts";
import { marks, rows, traces } from "./banana-parts.ts";
import { leads } from "./board-components.ts";
import { picoBoard, picoPinNames } from "./pico-2.ts";
import { at } from "./sbc-connectors.ts";
import { can, detail, part, pitch, printBox, silk } from "./sbc-parts.ts";

export function picoWireless(): Gadget {
  const { pieces, top, underside } = picoBoard(true);
  pieces.push(
    ...can(top, [13.1, 10.5, 10.2, 12], 1.65, "alu"),
    sheet("led-power", roundRect(0.55, 0.95, 0.1, 1), at(top, 46.2, 16.15, 0.66), detail),
    ...can(top, [20.55, 15.25, 2.25, 3.25], 0.9),
    printBox(top, [19.85, 7.4, 2.55, 7.8]),
    silk(top, "DEBUG", 22.1, 7.4, 0.85, -90),
    ...leads(top, [32.65, 13.85, 2.3, 3.25], 4, 0.5, 0.8, 2),
    ...leads(top, [39.85, 8.15, 3.25, 4.1], 5, 0.65, 0.95, 2),
    part(top, "plastic-char", [39.85, 4.65, 2.75, 2.35], 1.45),
    part(top, "chip", [44.4, 4.55, 2.9, 1.65], 0.95),
    ...rows(top, [[3.9, 9.25, 3, true], [30.8, 5.1, 4], [32.1, 8.65, 3], [35.5, 4.3, 3, true]]),
    traces(top, 7.8, 14.2, 15, 2.5, 4), traces(top, 7.8, 4, 15, 2.5, 3),
    traces(top, 28.9, 10.6, 8, 5.7, 4), traces(top, 28.9, 8.2, 6, -5.5, 4),
  );
  for (const [i, y] of pitch(4.85, 3, 2.54).entries()) {
    pieces.push(silk(underside, ["SWDIO", "GND", "SWCLK"][i], 23.05, 21 - y, 0.85));
  }
  for (const [i, x] of [49.55, 49.55, 46.3, 42.85, 40.35, 37.85].entries()) {
    const y = [9.5, 11.5, 10.5, 8, 8, 8][i];
    pieces.push(
      part(underside, "contact-gold", [x, y, 1.45, 1.45], 0.06, 0, 0.22, detail),
      silk(underside, `TP${i + 1}`, x - 1.35, y, 0.65, -90),
    );
  }
  picoPinNames(pieces, underside, true);
  pieces.push(
    ...marks(underside, [["1", 49.5, 6.5], ["40", 49.5, 14.5]]),
    traces(underside, 23, 6.8, 9, -3, 3), traces(underside, 27, 12.5, 12, 3.5, 3),
  );
  return { pieces };
}
