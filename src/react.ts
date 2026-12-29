// A thin React wrapper round `<hako-device>`. React keeps `key` for itself, so the wrapper passes `device`, the element's other name for it.
import { createElement, useEffect, useRef, type HTMLAttributes, type Ref } from "react";
import type { Description } from "./fit.ts";
import type { Painter } from "./element/scene.ts";
import type { StyleName } from "./styles.ts";

/**
 * The props of `HakoDevice`. They are the element's attributes in camel case, with `device` for `key` and `drawingStyle` for `style`.
 *
 * @example
 * ```ts
 * import type { HakoDeviceProps } from "@johnmorrisdotca/hako-devices/react";
 * const props: HakoDeviceProps = { device: "pi4", drawingStyle: "thick" };
 * console.log(props.device); // pi4
 * ```
 */
export interface HakoDeviceProps extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  /** A device by its catalogue key. */
  device?: string;
  /** A machine from parts. */
  build?: Description;
  drawingStyle?: StyleName;
  mode?: "auto" | "drawing";
  /** What is in the device's places: `controller-1: snes-controller`. */
  with?: string;
  /** Round cells behind a battery door. The default is Duracell. */
  cells?: "duracell" | "energizer" | "plain";
  /** `none` shows a wired device without its wire. */
  wire?: "full" | "none";
  /** A label's picture (`art`), an empty label (`plain`, or `plain: #2f6fb0`), or `none`. */
  sticker?: string;
  /** How far what opens is open, from 0 to 1: `1`, or `lid: 1` by name. */
  open?: string | number;
  /** The keys and buttons that are down, by name: `shift, a`. */
  pressed?: string;
  /** The small sounds of its moving parts, made in the browser: silent unless this is set. */
  sound?: boolean;
  assets?: string;
  spin?: string | number;
  way?: "cw" | "ccw";
  label?: string;
  print?: string;
  scale?: "fit" | "real";
  unit?: string | number;
  ruler?: boolean;
  fireflies?: boolean;
  noGround?: boolean;
  flipped?: boolean;
  /** What its screen shows: words, a canvas, or a function that draws on one. */
  screen?: Painter;
  ref?: Ref<HTMLElement>;
}

type ElementWithScreen = HTMLElement & { screen: Painter | null };

/**
 * `<hako-device>` as a React component. It loads the element in the browser, after the first render.
 *
 * @param options The `HakoDeviceProps`. Other HTML attributes are passed to the element.
 * @returns The `<hako-device>` React element, never `null` or `undefined`.
 * @example
 * ```ts
 * import { createElement } from "react";
 * import { renderToStaticMarkup } from "react-dom/server";
 * import { HakoDevice } from "@johnmorrisdotca/hako-devices/react";
 * console.log(renderToStaticMarkup(createElement(HakoDevice, { device: "pi4" }))); // <hako-device device="pi4"></hako-device>
 * ```
 */
export function HakoDevice({ device, build, drawingStyle, mode, assets, spin, way, label, print, scale, unit, ruler, fireflies, noGround, flipped, sound, screen, ref, ...rest }: HakoDeviceProps) {
  const own = useRef<ElementWithScreen | null>(null);
  useEffect(() => {
    void import("./element.ts");
  }, []);
  useEffect(() => {
    if (own.current) own.current.screen = screen ?? null;
  }, [screen]);
  const on = (value: boolean | undefined) => (value ? "" : undefined);
  return createElement("hako-device", {
    ...rest,
    ref: (node: ElementWithScreen | null) => {
      own.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as { current: HTMLElement | null }).current = node;
    },
    device,
    build: build ? JSON.stringify(build) : undefined,
    "drawing-style": drawingStyle,
    mode,
    assets,
    spin,
    way,
    label,
    print,
    scale,
    unit,
    ruler: on(ruler),
    fireflies: on(fireflies),
    "no-ground": on(noGround),
    sound: on(sound),
    flipped: on(flipped),
  });
}
