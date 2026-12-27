import { bar, facing, type Gadget, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { layer } from "./flat-shell.ts";

// The insert is 36 mm across, tapering into a short five-contact nose.
// It stands on the rounded end when loose, with its label towards the viewer.
const mesh = { only: "mesh", weight: 0 } as const;
const outline: Point[] = [[-18, 6], [-17, 4], [-14, 2.3], [-8, 0.7], [0, 0], [8, 0.7], [14, 2.3], [17, 4], [18, 6], [18, 44], [-18, 44]];
const nose = roundRect(16.8, 5.2, 1.1, 3);
export function memoryUnit(): Gadget {
  return { pieces: [
    solid("plastic-grey", layer(outline, -5.7, 5.7, [], [0.7, 0.7]), place(), { weight: 1.2, plain: true }),
    solid("plastic-char", layer(nose, 0, 5, [roundRect(14, 3.3, 0.65, 2)]), facing.top(0,44,0), { weight: 0.5, plain: true }),
    sheet("hole", nose, facing.top(0,44,0), mesh),
    ...[-2,-1,0,1,2].map(i => bar("pad-gold", 1, 0.7, 3.8, 0, facing.top(i * 2.5,44,0), mesh)),
  ] };
}
