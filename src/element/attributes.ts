// What a device element's attributes say, read from the element.
import { deviceByKey } from "../catalogue.ts";
import type { Description } from "../fit.ts";
import { type DeviceState, stateOf } from "../moving.ts";
import { cleanStyle, STYLE_NAMES, type StyleName } from "../styles.ts";
import { type HakoLanguage, hakoLanguageOf } from "../strings.ts";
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

/** What the element's device is doing: `with` names what is in its places ("controller-1: snes-controller, cartridge: snes-cartridge") and `wire="none"` takes its wire off. Undefined when it just stands there. */
export function stateFrom(node: Element): DeviceState | undefined {
  const pairs = (node.getAttribute("with") ?? "").split(",").map((pair) => pair.split(":").map((word) => word.trim()));
  return stateOf({ with: Object.fromEntries(pairs.filter(([place, object]) => place && object)), wire: node.getAttribute("wire") === "none" ? "none" : undefined });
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
