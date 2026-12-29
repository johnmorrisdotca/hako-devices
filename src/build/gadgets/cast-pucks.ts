// The round Chromecasts: the second and third generation and the Ultra with their flat cables and HDMI plugs, and the Chromecast Audio with its grooved face.
import type { Material } from "../kit.ts";
import { atHeight, bar, circle, facing, type Gadget, type Piece, place, roundRect, sheet, skin, solid } from "../solid.ts";
import { earphones } from "../bore.ts";

const { cos, PI, sin } = Math;

interface Puck {
  /** across and high, in millimetres */
  across: number;
  high: number;
  /** how far the rim rounds over */
  soft: number;
  side: Material;
  face: Material;
  /** from the rim to the far end of the plug */
  cable?: number;
}

// the rim rounds over in small steps, each as [in from the side, up from the face], in shares of `soft`
const quarter = [[1.6, 0], [0.95, 0.12], [0.45, 0.45], [0.12, 0.75], [0, 1]] as const;

/** The disc, its two faces and the rounded rim between them. */
function disc({ across, high, soft, side, face }: Puck): Piece[] {
  const R = across / 2;
  const ring = (y: number, by: number) => atHeight(circle(R - by, 80), y);
  return [
    solid(side, skin([...quarter.map(([by, y]) => ring(soft * y, soft * by)), ...[...quarter].reverse().map(([by, y]) => ring(high - soft * y, soft * by))], 50), place(), { weight: 1.8 }),
    sheet(face, circle(R - soft * 1.7, 56), facing.top(0, high, 0), { weight: 0.8 }),
  ];
}

/** A port or key let into the rim, `turn` degrees round from the front. */
const onRim = (puck: Puck, turn: number) => {
  const R = puck.across / 2 - 0.15;
  return place(R * sin((turn * PI) / 180), puck.high / 2, R * cos((turn * PI) / 180), 0, turn, 0);
};
const microUsb = (at: ReturnType<typeof place>): Piece[] => [
  sheet("steel", [[-4, -0.4], [-3, -1.6], [3, -1.6], [4, -0.4], [4, 1.6], [-4, 1.6]], at, { weight: 0.5, lift: 0.1 }),
  sheet("hole", roundRect(6.6, 1.7, 0.4, 1), at, { weight: 0, lift: 0.16 }),
];
const key = (at: ReturnType<typeof place>): Piece[] => [sheet("plastic-black", roundRect(8, 3.4, 1.7, 3), at, { weight: 0.5, lift: 0.2 })];

/** The flat cable out of the back of the disc and the plug on its end, lying on the table. */
function lead(puck: Puck): Piece[] {
  if (!puck.cable) return [];
  const from = -puck.across / 2 + 1.5;
  const end = -puck.across / 2 - puck.cable;
  const [shell, housing] = [8, 24];
  const run = from - (end + shell + housing);
  return [
    bar(puck.side, 11, 2.4, run, 0.9, place(0, puck.high / 2, from - run / 2), { weight: 0.9 }),
    bar(puck.side, 20, 9.5, housing, 3, place(0, puck.high / 2, end + shell + housing / 2), { weight: 1.4 }),
    bar("steel", 14, 4.4, shell, 0.8, place(0, puck.high / 2, end + shell / 2), { weight: 0.9 }),
    sheet("hole", roundRect(12, 2.6, 0.4, 1), facing.back(0, puck.high / 2, end), { weight: 0, lift: 0.08 }),
    bar("gold", 9, 0.7, 0.2, 0, place(0, puck.high / 2, end - 0.1), { weight: 0, only: "mesh" }),
  ];
}

// the power socket is on the side away from the cable; where the key sits beside it, as one looks at the socket, is `keyAt` degrees
const cast = (puck: Puck, keyAt = -52): (() => Gadget) => () => ({
  pieces: [...disc(puck), ...microUsb(onRim(puck, 0)), ...key(onRim(puck, keyAt)), ...lead(puck)],
  prints: [{ id: "top", at: [0, puck.high + 0.1, 0], turn: [-90, 0, 0], w: puck.across * 0.55, h: puck.across * 0.3 }],
});

const AUDIO: Puck = { across: 51.9, high: 13.5, soft: 1.4, side: "plastic-mid-grey", face: "plastic-gloss" };
/** Chromecast Audio: a record's grooves round a plain middle, the headphone socket at the front, the key and the power socket side by side behind. */
function audio(): Gadget {
  const R = AUDIO.across / 2;
  const groove = (r: number): Piece => sheet("plastic-char", circle(r + 0.25, 56), facing.top(0, AUDIO.high, 0), { holes: [circle(r - 0.25, 56)], weight: 0, lift: 0.08, only: "mesh" });
  const jack = onRim(AUDIO, 0);
  return {
    pieces: [
      ...disc(AUDIO),
      ...Array.from({ length: 7 }, (_, i) => groove(13 + i * 1.6)),
      sheet("plastic-char", circle(11.5, 40), facing.top(0, AUDIO.high, 0), { weight: 0.6, lift: 0.1 }),
      // the lid's edge round the rim
      sheet("plastic-gloss", circle(R - 0.4, 56), facing.top(0, AUDIO.high - 0.6, 0), { holes: [circle(R - 2.4, 56)], weight: 0.4 }),
      sheet("steel", circle(3, 20), jack, { weight: 0.5, lift: 0.3 }),
      earphones(sheet("hole", circle(2, 16), jack, { weight: 0.3, lift: 0.36 })),
      ...microUsb(onRim(AUDIO, 168)),
      ...key(onRim(AUDIO, 198)),
    ],
    prints: [{ id: "top", at: [0, AUDIO.high + 0.3, 0], turn: [-90, 0, 0], w: 20, h: 12 }],
  };
}

export const CAST_PUCK_GADGETS: Readonly<Record<string, () => Gadget>> = {
  "google-chromecast-2nd-generation": cast({ across: 51.9, high: 13.5, soft: 2.2, side: "plastic-black", face: "plastic-gloss", cable: 106 }),
  "google-chromecast-3rd-generation": cast({ across: 51.9, high: 13.8, soft: 3.6, side: "plastic-char", face: "plastic-char", cable: 88 }, 23),
  "google-chromecast-ultra": cast({ across: 58.2, high: 13.7, soft: 1.8, side: "plastic-black", face: "plastic-gloss", cable: 104 }),
  "google-chromecast-audio": audio,
};
