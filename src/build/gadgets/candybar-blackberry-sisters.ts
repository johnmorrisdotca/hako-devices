// The BlackBerries that share another's case, key for key: only their colour differs, or nothing.
import type { Candybar } from "./candybar.ts";
import { BLACKBERRY_BARS } from "./candybar-blackberry.ts";

const wide = BLACKBERRY_BARS["blackberry-7230"] as Candybar;
/** The 6000 series: the 7230's case, a millimetre wider, in the dark navy sampled from that one's photograph. */
const sixes: Candybar = { ...wide, size: [75, 20, 113], shell: "shell-navy", back: { ...wide.back, plates: [["shell-navy", 0.1, 0.22, 0.9, 0.92, 10]] } };

export const BLACKBERRY_SISTERS: Readonly<Record<string, Candybar>> = {
  "blackberry-6210": sixes,
  "blackberry-6230": sixes,
  "blackberry-6280": sixes,
  "blackberry-curve-8320": BLACKBERRY_BARS["blackberry-curve-8310"] as Candybar,
};
