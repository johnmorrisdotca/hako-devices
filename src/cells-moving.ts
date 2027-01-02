// The battery doors of the small things, and the cells behind them. How far each door goes is an estimate: nobody states it.
import type { Opening, Place, Plug } from "./moving.ts";

/** A thing that lies or stands as its host does: its own origin goes to the point named for it. */
const flat: Plug = { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, 1] };
const seat = (at: Place["at"], takes: string, sound: Place["sound"], more: Partial<Place> = {}): Place => ({ ...flat, at, takes: [takes], own: true, refit: true, sound, ...more });

export const CELL_PLUGS: Record<string, Plug> = {
  "cr1616-battery": flat,
  "cr2032-battery": flat,
  "sr44sw-battery": flat,
  "lr44-battery": flat,
  "amazon-kindle-battery": flat,
  "apple-airtag-battery-cover": flat,
  // the drawer lies on its back on its own, so its point turns with it
  "apple-remote-battery-drawer": { at: [0, 2.9, 11], into: [0, 0, 1], up: [0, 1, 0] },
};

// The two calculators have a screw cover for the backup cell under the main lid.
const backup = (y: number, z: number, kind: string): Place =>
  seat([6, y, z], kind, "plug", { into: [0, 0, 1], up: [0, 1, 0], behind: true, under: "backup-cover" });

// The three cells in the Voyager case lie in a stack with their caps towards the spring.
const voyager: Record<string, Place> = Object.fromEntries([30.7, 36.1, 41.5].map((x, i) => [
  `cell-${i + 1}`, seat([x, 6, -29.4], "lr44-battery", "plug", { into: [-1, 0, 0], up: [0, 0, 1], behind: true, under: "battery" }),
]));

const AIR_TAG_PLACES: Readonly<Record<string, Place>> = {
  back: seat([0, 4.9, 0], "apple-airtag-battery-cover", "lid"),
  battery: seat([0, 2.65, 0], "cr2032-battery", "plug", { under: "back" }),
};

export const CELL_PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = {
  "hp-12c": voyager,
  "hp-15c": voyager,
  "amazon-kindle": {
    pack: seat([-13.5, 0.6, 21], "amazon-kindle-battery", "plug", { under: "battery", behind: true }),
  },
  "ti-83": { backup: backup(80, -14.2, "cr1616-battery") },
  "ti-84-plus": { backup: backup(80, -11.5, "sr44sw-battery") },
  "apple-airtag-1st-generation": AIR_TAG_PLACES,
  "apple-airtag-2nd-generation": AIR_TAG_PLACES,
  "apple-remote-1st-generation": {
    drawer: seat([0, 0, 0], "apple-remote-battery-drawer", "lid"),
    battery: { at: [0, 13, -1.6], into: [0, 0, -1], up: [0, -1, 0], takes: ["cr2032-battery"], own: true, refit: true, under: "drawer", sound: "plug" },
  },
};

const AIR_TAG_OPENINGS: Readonly<Record<string, Opening>> = {
  back: { hinge: { at: [0, 6, 0], axis: [0, 1, 0] }, angle: 40, angleFrom: null, slide: [26, 13, -4], sound: "lid" },
  battery: { hinge: { at: [0, 4, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [-24, 12, 6], after: "back", sound: "plug" },
};

const calculatorDoors = (foot: number, z: number): Record<string, Opening> => ({
  battery: { hinge: { at: [0, foot, z], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -12], lift: [-67, 0, -10], sound: "battery-door" },
  "backup-cover": { hinge: { at: [-7, 80, z], axis: [0, 0, 1] }, angle: 0, angleFrom: null, slide: [0, 0, -12], lift: [38, 0, -8], after: "battery", sound: "lid" },
  backup: { hinge: { at: [6, 80, z], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -29], after: "backup-cover", sound: "plug" },
});

const voyagerDoors: Record<string, Opening> = {
  battery: { hinge: { at: [37.8, 0, -29.4], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -16], lift: [0, -15, -10], sound: "battery-door" },
  ...Object.fromEntries(Object.entries(voyager).map(([name, slot]): [string, Opening] => [name, {
    hinge: { at: slot.at, axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, -18, 0], after: "battery", sound: "plug",
  }])),
};

export const CELL_OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = {
  "game-boy-pocket-mgb-001": {
    battery: { hinge: { at: [0, 52.6, -12.65], axis: [1, 0, 0] }, angle: 22, angleFrom: null, slide: [0, -43, -16], sound: "battery-door" },
  },
  "game-boy-color-cgb-001": {
    battery: { hinge: { at: [0, 52, -14], axis: [1, 0, 0] }, angle: 22, angleFrom: null, slide: [0, -47, -16], sound: "battery-door" },
  },
  "hp-12c": voyagerDoors,
  "hp-15c": voyagerDoors,
  "amazon-kindle": {
    battery: { hinge: { at: [-10, 0, 7], axis: [0, 0, 1] }, angle: 0, angleFrom: null, slide: [6, 0, 0], lift: [116, -24, 0], sound: "battery-door" },
    pack: { hinge: { at: CELL_PLACES["amazon-kindle"].pack.at, axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, -30, 0], after: "battery", sound: "plug" },
  },
  "ti-83": calculatorDoors(17.2, -17.9),
  "ti-84-plus": calculatorDoors(10.1, -19),
  // Apple's page: press the steel cover and turn it anticlockwise until it stops (https://support.apple.com/en-us/102600)
  "apple-airtag-1st-generation": AIR_TAG_OPENINGS,
  "apple-airtag-2nd-generation": AIR_TAG_OPENINGS,
  // a pin lets the tray out of the foot (https://en.wikipedia.org/wiki/Apple_Remote)
  "apple-remote-1st-generation": {
    drawer: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, -24, 0], lift: [33, 24, 12], sound: "lid" },
    battery: { hinge: { at: [0, 13, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 24, 4], after: "drawer", sound: "plug" },
  },
};

/** Where the middle of each round cell lies in its machine, and the way its button points. The cells go in along `into`, under the door named battery, and come out by `out`. */
interface Bay {
  cell: "aa-battery" | "aaa-battery";
  into: Place["into"];
  cells: readonly { at: Place["at"]; up: Place["up"]; out: Place["at"]; after?: string }[];
}

const half = { "aa-battery": 25.25, "aaa-battery": 22.25 } as const;
for (const [key, high] of Object.entries(half)) CELL_PLUGS[key] = { at: [0, high, 0], into: [0, 0, -1], up: [0, 1, 0] };

/** Two cells side by side behind a door on the back, their buttons opposite ways unless the maker lays them the same way. */
const pair = (cell: Bay["cell"], x: number, rows: readonly [number, number], z: number, ways: readonly [number, number], out: Place["at"]): Bay => ({
  cell,
  into: [0, 0, 1],
  cells: rows.map((y, i) => ({ at: [x, y, z], up: [ways[i], 0, 0], out: [out[0], out[1] + (i ? 7 : -7), out[2]] })),
});

const four = (z: number): Bay => ({
  cell: "aaa-battery",
  into: [0, 0, 1],
  cells: [-17.25, -5.75, 5.75, 17.25].map((x, i) => ({ at: [x, 48, z], up: [0, i % 2 ? -1 : 1, 0], out: [0, 0, -30] })),
});

const swan = (y: number): Bay => ({
  cell: "aa-battery", into: [0, 0, -1],
  cells: [{ at: [0, y, -3.5], up: [1, 0, 0], out: [0, 0, 22] }],
});

const BAYS: Readonly<Record<string, Bay>> = {
  "atari-lynx": {
    cell: "aa-battery", into: [0, 0, 1],
    cells: Array.from({ length: 6 }, (_, i) => ({
      at: [-26, 38 + (i % 3) * 16, i < 3 ? -11.5 : 3.3],
      up: [i % 2 ? 1 : -1, 0, 0], out: [0, 0, i < 3 ? -48 : -39],
      after: i < 3 ? "battery" : `cell-${i - 2}`,
    })),
  },
  "game-boy-pocket-mgb-001": pair("aaa-battery", 0, [32.4, 44.4], -6, [-1, 1], [0, 0, -26]),
  "game-boy-color-cgb-001": pair("aa-battery", 0, [28.4, 43.6], -5.3, [-1, 1], [0, 0, -30]),
  wonderswan: swan(18),
  "wonderswan-color": swan(17),
  swancrystal: swan(18),
  "neo-geo-pocket-color": {
    cell: "aa-battery", into: [0, 0, 1],
    cells: [38.4, 53.6].map((x, i) => ({ at: [x, 40, -5.8], up: [0, i ? -1 : 1, 0], out: [0, 0, -33] })),
  },
  "ti-83": four(-11.6),
  "ti-84-plus": four(-12.7),
  "game-boy-advance-agb-001": pair("aa-battery", 0, [13.5, 30.3], -9.2, [-1, 1], [0, -34, -24]),
  "palm-iii": pair("aaa-battery", 0, [22.3, 34.3], -9, [-1, 1], [0, -30, -24]),
  "pilot-1000": pair("aaa-battery", -13, [27.1, 39.9], -10, [-1, -1], [0, -6, -30]),
  "visor-deluxe": pair("aaa-battery", 0, [11.1, 23.5], -11, [-1, 1], [0, -30, -22]),
  // the remote's two troughs run along it, under its back
  "wii-remote": { cell: "aa-battery", into: [0, 1, 0], cells: [-1, 1].map((s) => ({ at: [s * 7.55, 8.9, 21.5], up: [0, 0, -s], out: [s * 26, -20, 0] })) },
};

export const BAY_PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = Object.fromEntries(Object.entries(BAYS).map(([key, bay]) => [key,
  Object.fromEntries(bay.cells.map(({ at, up }, i): [string, Place] => [`cell-${i + 1}`, { at, into: bay.into, up, takes: [bay.cell], own: true, refit: true, under: "battery", behind: true, sound: "plug" }])),
]));

export const BAY_OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = Object.fromEntries(Object.entries(BAYS).map(([key, bay]) => [key,
  Object.fromEntries(bay.cells.map(({ at, out, after = "battery" }, i): [string, Opening] => [`cell-${i + 1}`, { hinge: { at, axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: out, after, sound: "plug" }])),
]));
