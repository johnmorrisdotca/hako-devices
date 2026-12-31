// A device's options as text: the attributes of `<hako-device>` and the query of `embed.html` are the same words, read by one function and written by another.

/**
 * The names of the element's attributes that describe a device and its look.
 *
 * @example
 * ```ts
 * import { OPTION_ATTRIBUTES } from "@johnmorrisdotca/hako-devices";
 * console.log(OPTION_ATTRIBUTES.includes("drawing-style")); // true
 * ```
 */
export const OPTION_ATTRIBUTES = ["key", "part", "build", "drawing-style", "mode", "spin", "way", "label", "print", "scale", "unit", "ruler", "fireflies", "no-ground", "flipped", "with", "cells", "wire", "sticker", "open", "pressed", "time", "sound"] as const;

/**
 * A device and its look as plain values: the element's attributes and the embed page's query. Used by `embedCode`.
 *
 * @example
 * ```ts
 * import type { DeviceOptions } from "@johnmorrisdotca/hako-devices/embed";
 * const options: DeviceOptions = { key: "pi4", drawingStyle: "thick" };
 * console.log(options.key); // pi4
 * ```
 */
export interface DeviceOptions {
  key?: string;
  part?: string;
  /** A machine from parts, as JSON. The same text as the `build` attribute. */
  build?: string;
  drawingStyle?: string;
  mode?: string;
  spin?: string;
  way?: string;
  label?: string;
  print?: string;
  scale?: string;
  unit?: string;
  ruler?: string;
  /** What is in the device's places: `controller-1: snes-controller, cartridge: snes-cartridge`. */
  with?: string;
  /** Round cells behind the battery door. */
  cells?: string;
  /** `none` shows a wired device without its wire. */
  wire?: string;
  /** A label's picture (`art`), an empty label (`plain`, or `plain: #2f6fb0`), or `none`. */
  sticker?: string;
  /** How far what opens is open, from 0 to 1: `1`, or `lid: 1` by name. */
  open?: string;
  /** The keys and buttons that are down, by name: `shift, a`. */
  pressed?: string;
  /** The time a clock shows: `21:05`, `21:05:30`, or `now` to keep the reader's own time. */
  time?: string;
  /** The small sounds of its moving parts, made in the browser: silent unless this is set. */
  sound?: boolean;
  fireflies?: boolean;
  noGround?: boolean;
  flipped?: boolean;
}

const TEXT: readonly (keyof DeviceOptions)[] = ["key", "part", "build", "drawingStyle", "mode", "spin", "way", "label", "print", "scale", "unit", "ruler", "with", "cells", "wire", "sticker", "open", "pressed", "time"];
const ATTR: Readonly<Record<string, string>> = { drawingStyle: "drawing-style", noGround: "no-ground" };

/**
 * The attributes that draw these options. A flag is present or absent.
 *
 * @param options The device and its look.
 * @returns The attributes by name. An option left out or empty has none, and a flag that is on has an empty value.
 * @example
 * ```ts
 * import { attributesFromOptions } from "@johnmorrisdotca/hako-devices/embed";
 * console.log(JSON.stringify(attributesFromOptions({ key: "pi4", noGround: true }))); // {"key":"pi4","no-ground":""}
 * ```
 */
export function attributesFromOptions(options: DeviceOptions): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of TEXT) {
    const value = options[key];
    if (typeof value === "string" && value !== "") out[ATTR[key] ?? key] = value;
  }
  if (options.fireflies) out.fireflies = "";
  if (options.noGround) out["no-ground"] = "";
  if (options.sound) out.sound = "";
  if (options.flipped) out.flipped = "";
  return out;
}

const flag = (value: string | null): boolean => value !== null && value !== "false" && value !== "0";

/**
 * The options `read` finds. A missing attribute is left out.
 *
 * @param read Gives an attribute's value by name, or `null` when it is not there.
 * @returns The options found. A missing or empty value is left out.
 * @example
 * ```ts
 * import { optionsFromAttributes } from "@johnmorrisdotca/hako-devices/embed";
 * console.log(optionsFromAttributes((name) => (name === "key" ? "pi5" : null)).key); // pi5
 * ```
 */
export function optionsFromAttributes(read: (name: string) => string | null): DeviceOptions {
  const options: DeviceOptions = {};
  const take = (name: string, key: keyof DeviceOptions): void => {
    const value = read(name);
    if (value !== null && value !== "") (options as Record<string, string>)[key] = value;
  };
  take("key", "key");
  take("part", "part");
  take("build", "build");
  take("drawing-style", "drawingStyle");
  for (const name of ["mode", "spin", "way", "label", "print", "scale", "unit", "ruler", "with", "cells", "wire", "sticker", "open", "pressed", "time"] as const) take(name, name);
  if (flag(read("fireflies"))) options.fireflies = true;
  if (flag(read("no-ground"))) options.noGround = true;
  if (flag(read("sound"))) options.sound = true;
  if (flag(read("flipped"))) options.flipped = true;
  return options;
}

/**
 * The options as a query for `embed.html`. A flag is `1`.
 *
 * @param options The device and its look.
 * @returns The query for `embed.html`.
 * @example
 * ```ts
 * import { deviceToParams } from "@johnmorrisdotca/hako-devices/embed";
 * console.log(String(deviceToParams({ key: "pi4", fireflies: true }))); // key=pi4&fireflies=1
 * ```
 */
export function deviceToParams(options: DeviceOptions): URLSearchParams {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(attributesFromOptions(options))) params.set(name, value === "" ? "1" : value);
  return params;
}

/**
 * The options a query names.
 *
 * @param params A query, such as `new URLSearchParams(location.search)`.
 * @returns The options it names.
 * @example
 * ```ts
 * import { deviceFromParams } from "@johnmorrisdotca/hako-devices/embed";
 * console.log(deviceFromParams(new URLSearchParams("key=pi4&fireflies=1")).fireflies); // true
 * ```
 */
export function deviceFromParams(params: URLSearchParams): DeviceOptions {
  return optionsFromAttributes((name) => params.get(name));
}
