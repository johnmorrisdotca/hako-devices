import type { Opening, Place, Pressing } from "./moving.ts";

function battery(at: Opening["hinge"]["at"], slide: Opening["slide"], lift: Opening["lift"]): Opening {
  return {
    hinge: { at, axis: [1, 0, 0] },
    angle: 0,
    angleFrom: null,
    slide,
    lift,
    sound: "battery-door",
  };
}

const gold = { battery: battery([-34, 42.5, -5.75], [0, -5, -1.2], [0, 0, -24]) };
const tabletop = { battery: battery([0, 42, -55], [0, -6, -1.2], [0, 0, -35]) };
const panorama: Record<string, Opening> = {
  lid: {
    hinge: { at: [0, 16, -70.5], axis: [-1, 0, 0] },
    angle: 105,
    angleFrom: null,
    sound: "lid",
  },
  battery: battery([36, 0, -31], [0, -1.2, 5], [0, -24, 0]),
};
const cells: Record<string, Place> = {};
const upright: Record<string, Opening> = {
  battery: battery([-11, 88.5, -6.5], [0, -0.4, -1], [0, -32, -9]),
};
for (const [name, y] of [["cell-1", 82], ["cell-2", 95]] as const) {
  const at: Place["at"] = [-11, y, -0.1];
  cells[name] = {
    at, into: [0, 0, 1], up: [0, 1, 0], takes: ["lr44-battery"],
    own: true, refit: true, behind: true, under: "battery", sound: "plug",
  };
  upright[name] = { hinge: { at, axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -16], after: "battery", sound: "plug" };
}

export const OPENINGS: Record<string, Record<string, Opening>> = {
  "game-and-watch-helmet-cn-07": gold,
  "game-and-watch-manhole-mh-06": gold,
  "game-and-watch-lion-ln-08": gold,
  "game-and-watch-donkey-kong-jr-cj-71": tabletop,
  "game-and-watch-popeye-pg-74": tabletop,
  "game-and-watch-snoopy-sm-73": tabletop,
  "game-and-watch-mario-s-cement-factory-cm-72": tabletop,
  "game-and-watch-donkey-kong-jr-cj-93": panorama,
  "game-and-watch-popeye-pg-92": panorama,
  "game-and-watch-snoopy-sm-91": panorama,
  "game-and-watch-donkey-kong-circus-mk-96": panorama,
  "game-and-watch-mickey-mouse-dc-95": panorama,
  "game-and-watch-mario-s-bombs-away-tb-94": panorama,
  "game-and-watch-spitball-sparky-bu-201": upright,
  "game-and-watch-crab-grab-ud-202": upright,
};

for (const game of ["donkey-kong-3-ak-302", "donkey-kong-hockey-hk-303", "boxing-bx-301"]) {
  OPENINGS[`game-and-watch-${game}`] = { lid: { hinge: { at: [0, 11.6, -36], axis: [-1, 0, 0] }, angle: 112, angleFrom: null, sound: "lid" } };
}

export const PLACES: Record<string, Record<string, Place>> = {
  "game-and-watch-spitball-sparky-bu-201": cells,
  "game-and-watch-crab-grab-ud-202": cells,
};

export const PRESSINGS: Record<string, Pressing> = Object.fromEntries(
  [...Object.keys(OPENINGS), "game-and-watch-balloon-fight-bf-803", "game-and-watch-climber-dr-802", "game-and-watch-super-mario-bros-ym-801", "game-and-watch-super-mario-bros-ym-901-s"].map((key) => [key, { sound: "click-key" as const }]),
);
