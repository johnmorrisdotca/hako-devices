// Every material a device may use, for the kit (build/kit.ts hands them on): a colour, how much of a metal it is and how rough.
import { CALCULATOR_MATERIALS } from "./calculator-materials.ts";
import { PLAY_MATERIALS } from "./play-materials.ts";
import { PLAYER_MATERIALS } from "./player-materials.ts";

export interface MaterialSpec {
  /** sRGB. */
  color: string;
  metal: number;
  rough: number;
  /** A lit part's glow and its strength. */
  glow?: string;
  strength?: number;
  /** Below 1 the material blends. */
  alpha?: number;
  /** A normal pattern the viewer makes in code. "line" is a fine brush along the face. */
  brush?: "line";
}

/** Every material a device may use. The viewer reads the `led-` names. */
export const MATERIALS = {
  alu: { color: "#c9cdd3", metal: 1, rough: 0.3 },
  "alu-dark": { color: "#5d6168", metal: 1, rough: 0.36 },
  steel: { color: "#a4aab2", metal: 1, rough: 0.26 },
  gold: { color: "#d8ab4e", metal: 1, rough: 0.28 },
  hole: { color: "#030405", metal: 0, rough: 0.95 },
  "black-glass": { color: "#040507", metal: 0, rough: 0.05 },
  "plastic-black": { color: "#111317", metal: 0, rough: 0.55 },
  "plastic-char": { color: "#1d2026", metal: 0, rough: 0.62 },
  "plastic-gloss": { color: "#0a0b0d", metal: 0, rough: 0.14 },
  "plastic-grey": { color: "#3a3f47", metal: 0, rough: 0.5 },
  "plastic-white": { color: "#e9e8e2", metal: 0, rough: 0.48 },
  tray: { color: "#18191c", metal: 0, rough: 0.5 },
  "matte-black": { color: "#141517", metal: 0, rough: 0.72 },
  rubber: { color: "#0c0d0f", metal: 0, rough: 0.92 },
  "pcb-green": { color: "#1f6c40", metal: 0, rough: 0.5 },
  "pcb-blue": { color: "#1f55b8", metal: 0, rough: 0.5 },
  // a display's thin metal frame, silver going beige
  "frame-beige": { color: "#cbc3ad", metal: 0.55, rough: 0.38 },
  "case-matte": { color: "#141517", metal: 0, rough: 0.82 },
  "case-black": { color: "#0e0f11", metal: 0.45, rough: 0.5 },
  "pcb-black": { color: "#0d1014", metal: 0, rough: 0.85 },
  silk: { color: "#e8eee8", metal: 0, rough: 0.7 },
  chip: { color: "#16171a", metal: 0, rough: 0.42 },
  smd: { color: "#9b7a4e", metal: 0, rough: 0.5 },
  "usb-blue": { color: "#2160d8", metal: 0, rough: 0.42 },
  "usb-amber": { color: "#d9a21f", metal: 0, rough: 0.42 },
  "lid-red": { color: "#9d2428", metal: 0, rough: 0.4 },
  key: { color: "#131417", metal: 0, rough: 0.55 },
  // the caps of the early home computers, and the shade of a groove in a beige case
  // and a darker brown, for the ones made again
  "key-brown": { color: "#251b10", metal: 0, rough: 0.8 },
  "key-umber": { color: "#1b120b", metal: 0, rough: 0.8 },
  "key-tan": { color: "#575042", metal: 0, rough: 0.55 },
  "beige-shade": { color: "#5c543f", metal: 0, rough: 0.7 },
  "plastic-tan": { color: "#8f8466", metal: 0, rough: 0.6 },
  // a light grey handheld: its case, the shade of its grooves, the window over its screen, the screen, and its buttons
  "plastic-light-grey": { color: "#8d8a86", metal: 0, rough: 0.6 },
  "grey-shade": { color: "#5c5a57", metal: 0, rough: 0.7 },
  "lens-grey": { color: "#4a4954", metal: 0, rough: 0.3 },
  "lcd-olive": { color: "#5f6a1c", metal: 0, rough: 0.3 },
  "button-magenta": { color: "#8e1648", metal: 0, rough: 0.35 },
  "stripe-blue": { color: "#232a7a", metal: 0, rough: 0.5 },
  "shell-navy": { color: "#18294a", metal: 0, rough: 0.5 },
  "shell-nokia-teal": { color: "#213c4d", metal: 0, rough: 0.42 },
  "shell-nokia-midnight": { color: "#141a33", metal: 0, rough: 0.42 },
  "shell-nokia-navy": { color: "#17224a", metal: 0, rough: 0.42 },
  "shell-nokia-charcoal": { color: "#2e2d2d", metal: 0, rough: 0.42 },
  "shell-nokia-slate": { color: "#323742", metal: 0, rough: 0.42 },
  "shell-nokia-grey": { color: "#35373b", metal: 0, rough: 0.42 },
  "shell-nokia-black": { color: "#29292a", metal: 0, rough: 0.42 },
  "shell-nokia-polar": { color: "#122a4c", metal: 0, rough: 0.42 },
  "rubber-grey": { color: "#444348", metal: 0, rough: 0.85 },
  // a charcoal console and the shade of its hollows
  "plastic-charcoal": { color: "#2b2b2d", metal: 0, rough: 0.72 },
  "charcoal-shade": { color: "#171719", metal: 0, rough: 0.8 },
  "matt-black": { color: "#222224", metal: 0, rough: 0.8 },
  "band-red": { color: "#5c1216", metal: 0, rough: 0.45 },
  "slider-purple": { color: "#4a2e7b", metal: 0, rough: 0.5 },
  "slider-purple-dark": { color: "#3a2463", metal: 0, rough: 0.55 },
  "slider-purple-light": { color: "#5f3e96", metal: 0, rough: 0.5 },
  "plastic-mid-grey": { color: "#767471", metal: 0, rough: 0.62 },
  "plastic-stone-grey": { color: "#646462", metal: 0, rough: 0.62 },
  "stone-shade": { color: "#575755", metal: 0, rough: 0.62 },
  "plastic-dove-grey": { color: "#696b70", metal: 0, rough: 0.6 },
  // the blue-grey of the PowerBook 500
  "plastic-blue-grey": { color: "#464f60", metal: 0, rough: 0.6 },
  // the dark grey of the first PowerBooks
  "shell-slate": { color: "#36383c", metal: 0, rough: 0.68 },
  // a ThinkPad's blue Enter key
  "key-blue": { color: "#3b4a74", metal: 0, rough: 0.55 },
  "button-red": { color: "#a3141a", metal: 0, rough: 0.35 },
  "button-green": { color: "#0e5e30", metal: 0, rough: 0.35 },
  "button-blue": { color: "#1a3a9e", metal: 0, rough: 0.35 },
  "button-yellow": { color: "#c9930a", metal: 0, rough: 0.35 },
  "button-green-shade": { color: "#062a15", metal: 0, rough: 0.5 },
  "button-blue-shade": { color: "#0c1c57", metal: 0, rough: 0.5 },
  "button-yellow-shade": { color: "#7a5805", metal: 0, rough: 0.5 },
  // a keyboard computer's red foot, and its pale deck
  "foot-red": { color: "#b3123f", metal: 0, rough: 0.45 },
  // and the Pi's white, a shade down so that its caps and deck do not wash into each other
  "pi-deck": { color: "#b9b8b3", metal: 0, rough: 0.65 },
  "pi-cap": { color: "#d6d5d0", metal: 0, rough: 0.6 },
  "deck-white": { color: "#ebe9e4", metal: 0, rough: 0.5 },
  "deck-well": { color: "#c9c7c1", metal: 0, rough: 0.6 },
  "band-grey": { color: "#8d9096", metal: 0, rough: 0.46 },
  // shells in their colours
  "shell-dark-blue": { color: "#2d333b", metal: 0.9, rough: 0.38 },
  "shell-sand": { color: "#d9d0bf", metal: 0.5, rough: 0.4 },
  "shell-graphite": { color: "#28292d", metal: 0.9, rough: 0.4 },
  // the blue-grey of the Galaxy Tab S5e and S10 FE backs
  "shell-cool-grey": { color: "#78828f", metal: 0.35, rough: 0.45 },
  "shell-blue": { color: "#7f9fc4", metal: 0.4, rough: 0.42 },
  "shell-violet": { color: "#a79cc2", metal: 0.4, rough: 0.42 },
  "shell-silver": { color: "#d3d5d8", metal: 0.9, rough: 0.34 },
  "shell-deep-blue": { color: "#5b84b4", metal: 0.65, rough: 0.34 },
  // the backs of phones: glossy glass and soft plastic in their makers' colours, a shade down so that the pale ones do not wash out
  "glass-white": { color: "#c9ccce", metal: 0, rough: 0.16 },
  "glass-blue": { color: "#3d66a8", metal: 0.2, rough: 0.14 },
  "glass-navy": { color: "#202b4a", metal: 0.25, rough: 0.14 },
  "glass-rose": { color: "#cda8a6", metal: 0.1, rough: 0.2 },
  "glass-bronze": { color: "#8f685c", metal: 0.45, rough: 0.28 },
  "glass-mint": { color: "#a9c1ab", metal: 0.1, rough: 0.35 },
  "glass-gold": { color: "#b9a478", metal: 0.55, rough: 0.28 },
  "glass-red": { color: "#a3202b", metal: 0.35, rough: 0.2 },
  "glass-purple": { color: "#6c5b8c", metal: 0.35, rough: 0.2 },
  "glass-frost": { color: "#bac5d3", metal: 0, rough: 0.2 },
  "shell-granite": { color: "#4c5466", metal: 0.35, rough: 0.55 },
  "glass-coral": { color: "#4a86a6", metal: 0.35, rough: 0.18 },
  "glass-sky": { color: "#6f9fd2", metal: 0.2, rough: 0.14 },
  "glass-orchid": { color: "#4d4956", metal: 0.35, rough: 0.2 },
  "glass-cream": { color: "#cfc7b6", metal: 0.05, rough: 0.3 },
  "leather-black": { color: "#17181a", metal: 0, rough: 0.82 },
  "leather-grey": { color: "#4a4b4e", metal: 0, rough: 0.82 },
  // the plastics and shells of the older Macs
  clear: { color: "#dfe7ee", metal: 0, rough: 0.08, alpha: 0.22 },
  "plastic-beige": { color: "#b3a988", metal: 0, rough: 0.55 },
  "plastic-platinum": { color: "#bdb9aa", metal: 0, rough: 0.5 },
  "plastic-graphite": { color: "#3c4148", metal: 0.1, rough: 0.3 },
  "plastic-bondi": { color: "#2f7d8c", metal: 0.1, rough: 0.28 },
  "plastic-blue": { color: "#3f6fb0", metal: 0.1, rough: 0.3 },
  "shell-space-grey": { color: "#4a4b50", metal: 0.9, rough: 0.42 },
  "shell-titanium": { color: "#8c8a85", metal: 0.9, rough: 0.42 },
  "shell-midnight-green": { color: "#3c4a44", metal: 0.85, rough: 0.42 },
  "shell-orange": { color: "#c9652c", metal: 0.85, rough: 0.42 },
  "shell-orange-panel": { color: "#d4835a", metal: 0.1, rough: 0.5 },
  "front-glass": { color: "#030406", metal: 0, rough: 0.2 },
  "pale-glass": { color: "#d6d8da", metal: 0, rough: 0.14 },
  /** A green-grey LCD, as on the older candybar phones. */
  "lcd-grey": { color: "#8d9a84", metal: 0, rough: 0.42 },
  "epaper-white": { color: "#efefe9", metal: 0, rough: 0.6 },
  "fpc-orange": { color: "#c98a2b", metal: 0.1, rough: 0.5 },
  "tv-frame": { color: "#1a1b1e", metal: 0.7, rough: 0.42 },
  "browser-bar": { color: "#2a3342", metal: 0, rough: 0.45 },
  bezel: { color: "#08090b", metal: 0, rough: 0.34 },
  "wire-red": { color: "#c8242a", metal: 0, rough: 0.55 },
  "wire-black": { color: "#17181b", metal: 0, rough: 0.55 },
  "wire-blue": { color: "#2a5fc4", metal: 0, rough: 0.55 },
  // Lights the viewer breathes (led-power), flickers (led-disk) or leaves alone.
  "led-power": { color: "#000000", metal: 0, rough: 0.3, glow: "#3ee07a", strength: 2 },
  "led-disk": { color: "#000000", metal: 0, rough: 0.3, glow: "#3ee07a", strength: 2 },
  "led-white": { color: "#000000", metal: 0, rough: 0.3, glow: "#f4f7ff", strength: 2 },
  "led-blue": { color: "#000000", metal: 0, rough: 0.3, glow: "#4aa8ff", strength: 2 },
  "led-amber": { color: "#000000", metal: 0, rough: 0.3, glow: "#fbbf24", strength: 2 },
  "led-red": { color: "#000000", metal: 0, rough: 0.3, glow: "#ff4b4b", strength: 2 },
  "led-warm": { color: "#000000", metal: 0, rough: 0.3, glow: "#fbbf24", strength: 5 },
  // A face the viewer paints at run time: black until it is painted.
  "screen-face": { color: "#000000", metal: 0, rough: 0.25, glow: "#000000", strength: 1 },
  // A face for the caller's own print: clear until it is painted, in any viewer.
  print: { color: "#000000", metal: 0, rough: 0.5, alpha: 0 },
  /** Silver with a fine brush. The lines are a normal map the viewer makes in code, not a picture. */
  "brushed-silver": { color: "#c5c8cc", metal: 1, rough: 0.38, brush: "line" },
  /** A flat plastic with no shine. */
  "matte-plastic": { color: "#2a2c31", metal: 0, rough: 0.86 },
  /** A dark glass screen. */
  "screen-glass": { color: "#07080b", metal: 0, rough: 0.04 },
  /** Milky plastic the inside shows through, and the same in sea green. */
  frosted: { color: "#a3b6bc", metal: 0, rough: 0.34, alpha: 0.85 },
  "frosted-teal": { color: "#04606e", metal: 0, rough: 0.2, alpha: 0.92 },
  "visor-green": { color: "#006c61", metal: 0, rough: 0.36, alpha: 0.76 },
  "visor-ice": { color: "#767e87", metal: 0, rough: 0.42 },
  "palm-lcd": { color: "#4f5845", metal: 0, rough: 0.6 },
  "newton-shell": { color: "#111b22", metal: 0, rough: 0.56 },
  "newton-lcd": { color: "#283927", metal: 0, rough: 0.44 },
  "newton-strip": { color: "#394b3b", metal: 0, rough: 0.53 },
  "newton-latch": { color: "#d54e17", metal: 0, rough: 0.58 },
  "palm-pad": { color: "#647960", metal: 0, rough: 0.6 },
  "pilot-lcd": { color: "#293d3f", metal: 0, rough: 0.58 },
  "pilot-pad": { color: "#2b4a48", metal: 0, rough: 0.55 },
  "pilot-green": { color: "#248668", metal: 0, rough: 0.5 },
  "visor-lcd": { color: "#46595a", metal: 0, rough: 0.5 },
  "visor-pad": { color: "#647065", metal: 0, rough: 0.52 },
  "visor-silver": { color: "#a8a7aa", metal: 0.5, rough: 0.42 },
  /** A clear shell over what is inside it. */
  "clear-shell": { color: "#c3ced6", metal: 0, rough: 0.05, alpha: 0.45 },
  /** The key caps of the early Macs, greyer and darker than their cases. */
  "key-taupe": { color: "#5f5845", metal: 0, rough: 0.6 },
  /** The warm beige of their first cases. */
  "case-beige": { color: "#a6966b", metal: 0, rough: 0.62 },
  /** The two greys of the first home consoles, and the warmer white of their neighbours. */
  "console-pale": { color: "#8f8d86", metal: 0, rough: 0.62 },
  "console-grey": { color: "#4f4a49", metal: 0, rough: 0.62 },
  "console-silver": { color: "#a3a3a2", metal: 0, rough: 0.5 },
  "console-mist": { color: "#70706f", metal: 0, rough: 0.5 },
  "console-stone": { color: "#636362", metal: 0, rough: 0.55 },
  "console-slate": { color: "#4f4f4f", metal: 0, rough: 0.55 },
  "console-lead": { color: "#626261", metal: 0, rough: 0.45 },
  "console-key": { color: "#4b4b4b", metal: 0, rough: 0.5 },
  "console-white": { color: "#b5b4b1", metal: 0, rough: 0.55 },
  "console-cream": { color: "#b9b4a6", metal: 0, rough: 0.55 },
  "console-scarlet": { color: "#80140a", metal: 0, rough: 0.5 },
  "console-red": { color: "#580a13", metal: 0, rough: 0.3 },
  "lcd-dark": { color: "#2a2b29", metal: 0, rough: 0.4 },
  "lcd-pale": { color: "#66746a", metal: 0, rough: 0.35 },
  "phone-lcd": { color: "#394132", metal: 0, rough: 0.52 },
  "phone-navy": { color: "#1a2433", metal: 0, rough: 0.62 },
  "case-grape": { color: "#40346b", metal: 0, rough: 0.45 },
  "case-silver": { color: "#7f8183", metal: 0.1, rough: 0.5 },
  "case-ink": { color: "#1f212b", metal: 0, rough: 0.45 },
  "case-dusk": { color: "#191b20", metal: 0, rough: 0.62 },
  "console-ash": { color: "#212121", metal: 0, rough: 0.7 },
  "console-night": { color: "#181818", metal: 0, rough: 0.62 },
  "console-coal": { color: "#131313", metal: 0, rough: 0.8 },
  /** The browns of the first machines for the living room: the shell, its wood and grain, the gold plate, the turning disc and the pale keys. */
  "console-brown": { color: "#2a221e", metal: 0, rough: 0.85 },
  "console-pitch": { color: "#151715", metal: 0, rough: 0.85 },
  "wood-rose": { color: "#40260f", metal: 0, rough: 0.5 },
  "wood-dark": { color: "#1c0f06", metal: 0, rough: 0.55 },
  "console-gold": { color: "#a18458", metal: 0.25, rough: 0.6 },
  "console-disc": { color: "#a59e92", metal: 0.6, rough: 0.35 },
  "console-buff": { color: "#89836c", metal: 0, rough: 0.5 },
  "console-yellow": { color: "#c9b80a", metal: 0, rough: 0.5 },
  "console-green": { color: "#0c7a4c", metal: 0, rough: 0.5 },
  "console-blue": { color: "#0b3a8c", metal: 0, rough: 0.5 },
  "clamshell-indigo": { color: "#252f6e", metal: 0.1, rough: 0.35 },
  "console-aqua": { color: "#0a5a70", metal: 0.1, rough: 0.4 },
  "console-lagoon": { color: "#0f7f97", metal: 0, rough: 0.45 },
  "plate-gold": { color: "#8f7b58", metal: 0.45, rough: 0.42 },
  ...PLAY_MATERIALS,
  ...CALCULATOR_MATERIALS,
  ...PLAYER_MATERIALS,
  "joy-blue": { color: "#009fdd", metal: 0.32, rough: 0.78 },
  "joy-red": { color: "#fa0029", metal: 0.32, rough: 0.78 },
  "switch-lcd": { color: "#494948", metal: 0, rough: 0.28 },
  "switch-turquoise": { color: "#007b9f", metal: 0, rough: 0.68 },
  "switch-teal": { color: "#004e61", metal: 0, rough: 0.62 },
  "advance-indigo": { color: "#372c71", metal: 0, rough: 0.64 },
  "advance-ivory": { color: "#aaa9a6", metal: 0, rough: 0.65 },
  "advance-lcd": { color: "#535652", metal: 0, rough: 0.32 },
  "rubber-ash": { color: "#575c66", metal: 0, rough: 0.8 },
} as const satisfies Record<string, MaterialSpec>;

export type Material = keyof typeof MATERIALS;
