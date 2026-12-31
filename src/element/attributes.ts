// What a device element's attributes say, read from the element.
import { CELL_MAKES } from "../round-cells.ts";
import { deviceByKey } from "../catalogue.ts";
import { clockTime } from "../clock.ts";
import type { Description } from "../fit.ts";
import { type DeviceState, settled, stateOf, STICKERS } from "../moving.ts";
import { cleanStyle, STYLE_NAMES, type StyleName } from "../styles.ts";
import { type HakoLanguage, hakoLanguageOf } from "../strings.ts";
import { bodyColourValue } from "./body.ts";
import type { Spin } from "./scene.ts";

/** The language an element speaks: its own `lang`, the nearest one above it, or the page's. */
export const languageOf = (node: Element): HakoLanguage =>
  hakoLanguageOf(node.closest("[lang]")?.getAttribute("lang") ?? node.ownerDocument.documentElement.lang);

const DEFAULT_SPIN: Spin = { seconds: 180, way: "cw" };

export function styleName(raw: string | null): StyleName | null {
  return raw !== null && (STYLE_NAMES as string[]).includes(raw) ? (raw as StyleName) : null;
}

/** `drawing-style`, or `style` when it names one (the global attribute, so `drawing-style` is the one that never meets a page's content security policy). */
export function drawingStyleOf(node: Element): StyleName {
  return styleName(node.getAttribute("drawing-style")) ?? styleName(node.getAttribute("style")) ?? cleanStyle(null);
}

export function keyNameOf(node: Element): string {
  return node.getAttribute("key") ?? node.getAttribute("device") ?? "";
}

export function spinOf(node: Element): Spin {
  const raw = node.getAttribute("spin");
  const named: Record<string, number> = { off: 0, slow: 180, medium: 67, fast: 20 };
  const seconds = raw === null ? DEFAULT_SPIN.seconds : (named[raw] ?? (Number.isFinite(Number(raw)) ? Math.max(0, Number(raw)) : DEFAULT_SPIN.seconds));
  return { seconds, way: node.getAttribute("way") === "ccw" ? "ccw" : "cw" };
}

/** The time of a clock: the attribute's own words, or the reader's time for `now`. */
function timeFrom(node: Element): string | undefined {
  const raw = node.getAttribute("time");
  if (raw !== "now") return raw ?? undefined;
  const { hours, minutes, seconds } = clockTime(new Date()) ?? { hours: 0, minutes: 0, seconds: 0 };
  return [hours, minutes, Math.floor(seconds)].map((each) => String(each).padStart(2, "0")).join(":");
}

/** What the element's device is doing: `with` names what is in its places ("controller-1: snes-controller, cartridge: snes-cartridge"), `wire="none"` takes its wire off, and `open` says how far what opens is open, from 0 to 1 (`open` alone is fully
 * open; "lid: 1, tray: 0" for a device with several), and `pressed` names the keys and buttons that are down ("shift, a"). With `open` or `pressed`, even at 0 or empty, the device is built with its moving parts, so that its lid can be opened
 * and its keys pressed in the 3D view. `sticker` is a label's picture (`art`), an empty label (`plain`, or `plain: #2f6fb0` in a colour) or `none`. `time` is what a clock shows ("21:05"), or `now`.
 * Undefined when it just stands there. */
export function stateFrom(node: Element): DeviceState | undefined {
  const pairsOf = (raw: string | null) => (raw ?? "").split(",").map((pair) => pair.split(":").map((word) => word.trim()));
  const raw = node.getAttribute("open");
  const named = pairsOf(raw).filter(([name, value]) => name && value);
  const open = raw === null ? undefined : named.length ? Object.fromEntries(named.map(([name, value]) => [name, Number(value)])) : raw.trim() === "" ? 1 : Number(raw);
  const [[label, colour]] = pairsOf(node.getAttribute("sticker"));
  return settled(keyNameOf(node), stateOf({ time: timeFrom(node), cells: CELL_MAKES.find((make) => make === node.getAttribute("cells")), sticker: STICKERS.find((each) => each === label), stickerColour: bodyColourValue(colour ?? null) ?? undefined, with: Object.fromEntries(pairsOf(node.getAttribute("with")).filter(([place, object]) => place && object)), wire: node.getAttribute("wire") === "none" ? "none" : undefined, open, pressed: pairsOf(node.getAttribute("pressed")).map(([name]) => name).filter(Boolean), live: raw !== null || node.getAttribute("pressed") !== null }));
}

/** The machine the element is asked to show: its `description` property, else its `build` attribute, else a catalogue device with a `print` or in a state of its own, which is built for it. */
export function descriptionOf(node: Element, value: Description | null): Description | null {
  const withPrint = (description: Description): Description => {
    const print = node.getAttribute("print");
    return print ? { ...description, print } : description;
  };
  if (value) return withPrint(value);
  const raw = node.getAttribute("build");
  if (raw) {
    try {
      return withPrint(JSON.parse(raw) as Description);
    } catch {
      return null;
    }
  }
  const print = node.getAttribute("print");
  const entry = deviceByKey(keyNameOf(node));
  if (print && entry) return { ...entry.parts, print };
  return entry && stateFrom(node) ? entry.parts : null;
}
