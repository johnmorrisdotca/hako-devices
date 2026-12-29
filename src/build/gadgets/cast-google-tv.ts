import type { Making } from "../doors.ts";
import { atDepth, atHeight, bar, facing, inset, place, type Point, pushed, roundRect, sheet, skin, solid, surface } from "../solid.ts";

const snow = "snow-plastic";
const height = 16;
const reach = 38.75;
const halfWidth = 30.5;
const mouth = 0.18;

// The long sides bow out a little. The short chord across the front takes the power socket.
const outline = (count: number): Point[] =>
  Array.from({ length: count + 1 }, (_, i): Point => {
    const angle = mouth - Math.PI / 2 + ((2 * Math.PI - 2 * mouth) * i) / count;
    const along = Math.sin(angle);
    return [halfWidth * Math.cos(angle), along * (halfWidth + (reach - halfWidth) * along * along)];
  });

function casework() {
  const plan = outline(48);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  const lower = [ring(0, 11), ring(0.35, 8), ring(1.25, 5), ring(2.6, 2.6), ring(4.2, 0.9), ring(5.8, 0.15), ring(6, 0)];
  const upper = [ring(10, 0), ring(11.8, 0.8), ring(13.4, 2.5), ring(14.75, 5), ring(15.65, 8), ring(height, 11)];
  const drawing = outline(32);
  const line = skin([atHeight(drawing, 0), atHeight(drawing, height)]);
  const front = facing.front(0, height / 2, -plan[0][1]);
  const port = roundRect(8.6, 2.8, 1.35, 5);
  const bore = inset(port, 0.3);
  const surround = roundRect(2 * plan[0][0], 4, 0);
  return [
    solid(snow, skin(lower, 50), place(), { line, weight: 1.8 }),
    solid(snow, skin(upper, 50), place(), { only: "mesh" }),
    solid(snow, surface([ring(6, 0), ring(10, 0)]), place(), { only: "mesh" }),
    sheet(snow, surround, front, { holes: [port], lift: 0, only: "mesh" }),
    solid("hole", surface([atDepth([...port, port[0]], 0), atDepth([...bore, bore[0]], -0.3), atDepth([...bore, bore[0]], -4.2)]), front, { only: "mesh" }),
    sheet("hole", bore, front, { lift: -4.2, only: "mesh" }),
    bar("plastic-char", 6.7, 0.8, 3.6, 0.3, front.clone().multiply(place(0, 0, -2.4)), { only: "mesh" }),
    sheet("hole", port, front, { only: "drawing", weight: 0.6 }),
  ];
}

function lead() {
  const tip = facing.back(0, height / 2, -110);
  const metal = roundRect(14, 4.5, 0.45, 2).map(([x, y]): Point => [x * (1 - Math.max(0, -y - 0.6) * 0.14), y]);
  return [
    bar(snow, 10.3, 2.4, 52, 0.85, facing.back(0, height / 2, -63.5), { weight: 0.9 }),
    bar(snow, 18.5, 9.6, 21.5, 2, facing.back(0, height / 2, -99.25), { weight: 1.2 }),
    pushed("steel", metal, 10.5, 0.3, tip, { weight: 0.9 }, 2),
    sheet("hole", inset(metal, 0.5), tip.clone().multiply(place(0, 0, 10.5)), { weight: 0.4 }),
    bar("gold", 10.2, 0.7, 0.7, 0.3, facing.back(0, height / 2, -120.25), { only: "mesh" }),
  ];
}

export const CAST_GOOGLE_TV_GADGETS: Record<string, Making> = {
  "google-chromecast-with-google-tv-4k-4th-generation": () => ({ pieces: [...casework(), ...lead()] }),
};
