// The names printed on Apple's notebooks, by model, in plain letters: under the picture ("chin", up from the hinge) or on the deck (from the back edge), across from the middle. Every name is one read on a photograph of that
// model, or of one with the same case and the same name; where none was found there is no name. No logo is drawn, and its place is left empty.
import type { LaptopSpec } from "./laptop.ts";
import type { Material } from "./kit.ts";

type Words = NonNullable<LaptopSpec["words"]>;

const chin = (word: string, x: number, at: number, high: number, material: Material = "plastic-white"): Words[number] => ["chin", word, x, at, high, material];
const under = (word: string, material: Material, high = 3.2): Words => [chin(word, 0, 0, high, material)];
// the two plates of the middle PowerBooks: the maker's name of the computer at the left, the model at the right
const plates = (model: string, out: number, at: number, high = 3.6): Words => [chin("Macintosh", -out, at, high), chin(model, out, at, model.length > 16 ? high * 0.8 : high)];
// two lines at the lower left of the older ones
const stacked = (model: string, x: number, at: number): Words => [chin("Macintosh", x, at + 2.8, 4.2), chin(model, x, at - 2.8, 3.2)];

const each = (keys: string, words: Words): Record<string, Words> => Object.fromEntries(keys.split(" ").map((key) => [key, words]));

export const LAPTOP_WORDS: Readonly<Record<string, Words>> = {
  ...each("macbook macbook-air-m1-2020", under("MacBook Air", "band-grey")),
  ...each("macbook-air-early-2008 macbook-air-13-inch-late-2010", under("MacBook Air", "grey-shade", 3.6)),
  ...each("macbook-pro-15-inch-late-2008 macbook-pro-15-inch-mid-2010", under("MacBook Pro", "band-grey", 3.6)),
  ...each("macbook-pro-13-inch-2016-four-thunderbolt-3-ports macbook-pro-13-inch-2016-two-thunderbolt-3-ports macbook-pro-13-inch-2019-two-thunderbolt-3-ports macbook-pro-13-inch-2020-four-thunderbolt-3-ports macbook-pro-13-inch-2020-two-thunderbolt-3-ports macbook-pro-15-inch-2016", under("MacBook Pro", "band-grey")),
  "macbook-13-inch-late-2006": under("MacBook", "band-grey", 3.6),
  "macbook-retina-12-inch-early-2015": under("MacBook", "band-grey", 2.8),
  ...each("ibook-g4-2003-12-inch ibook-g4-2003-14-inch ibook-g4-early-2004-12-inch ibook-g4-early-2004-14-inch ibook-g4-late-2004-12-inch ibook-g4-late-2004-14-inch ibook-g4-mid-2005-12-inch ibook-g4-mid-2005-14-inch", under("iBook G4", "grey-shade", 3.6)),
  "macintosh-powerbook-100": stacked("PowerBook 100", -72, 22),
  "macintosh-powerbook-140": stacked("PowerBook 140", -92, 26),
  "macintosh-powerbook-180c": stacked("PowerBook 180c", -80, 28),
  "macintosh-powerbook-150": [chin("PowerBook 150", 66, 14, 3.8)],
  "macintosh-powerbook-duo-210": [chin("Macintosh", -74, 20, 3.4), chin("PowerBook Duo 210", 62, 20, 3.4)],
  "macintosh-powerbook-duo-230": [chin("Macintosh", -74, 20, 3.4), chin("PowerBook Duo 230", 62, 20, 3.4)],
  "macintosh-powerbook-duo-270c": [chin("PowerBook Duo 270c", 0, 9, 3.6)],
  "macintosh-powerbook-duo-280c": [["deck", "PowerBook Duo 280c", -52, 10, 3.4, "plastic-white"]],
  "macintosh-powerbook-duo-2300c-100": [["deck", "Macintosh PowerBook Duo 2300c", -56, 10, 3, "plastic-white"], ["deck", "PowerPC", 48, 10, 3, "plastic-white"]],
  "macintosh-powerbook-1400cs-117": plates("PowerBook 1400cs", 74, 12),
  "macintosh-powerbook-1400cs-133": plates("PowerBook 1400cs/133", 74, 12),
  "macintosh-powerbook-2400c-180": plates("PowerBook 2400c/180", 34, 15, 3.2),
  ...each("macintosh-powerbook-3400c-180 macintosh-powerbook-3400c-200 macintosh-powerbook-3400c-240", plates("PowerBook 3400c", 62, 13)),
  "macintosh-powerbook-5300cs-100": plates("PowerBook 5300cs", 44, 11, 3),
  "macintosh-powerbook-540c": [chin("PowerBook", 0, 215.6, 3), chin("540c", 0, 210.8, 3)],
  "macintosh-powerbook-550c": [chin("PowerBook 550c", -82, 14, 3.6)],
  "powerbook-g3-series": [chin("Macintosh PowerBook G3", -82, 12, 4)],
};

/** The word "PowerPC" at the top of the lid, on the models whose photographs show it. */
export const POWERPC_LIDS: readonly string[] = "macintosh-powerbook-1400cs-117 macintosh-powerbook-1400cs-133 macintosh-powerbook-3400c-180 macintosh-powerbook-3400c-200 macintosh-powerbook-3400c-240 macintosh-powerbook-5300cs-100 macintosh-powerbook-550c powerbook-g3-series".split(" ");
