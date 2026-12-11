// Turning the 3D view by tilting a phone or tablet, where the person allows it.
import { hakoSay } from "../strings.ts";
import { type Reading, tiltMode, tiltTurn } from "../tilt.ts";
import { languageOf } from "./attributes.ts";
import { media } from "./support.ts";

type OrientationCtor = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> };

/** Follows the device's tilt with `setTilt`, or puts a button on the picture that asks for it first. What it sets up is undone by what it adds to `cleanups`. */
export function startTilt(host: Element, picture: HTMLElement | null, setTilt: (azimuth: number, polar: number) => void, cleanups: (() => void)[]): void {
  const Orientation = (typeof DeviceOrientationEvent === "undefined" ? undefined : DeviceOrientationEvent) as OrientationCtor | undefined;
  const mode = tiltMode({
    reducedMotion: media("(prefers-reduced-motion: reduce)"),
    coarsePointer: media("(pointer: coarse)"),
    hasOrientation: Orientation !== undefined,
    needsPermission: typeof Orientation?.requestPermission === "function",
  });
  const listen = () => {
    let rest: Reading | null = null;
    const onTilt = (event: DeviceOrientationEvent) => {
      const reading = { beta: event.beta, gamma: event.gamma };
      rest ??= reading;
      const turn = tiltTurn(reading, rest, window.screen.orientation?.angle ?? 0);
      if (turn) setTilt(turn.azimuth, turn.polar);
    };
    window.addEventListener("deviceorientation", onTilt);
    cleanups.push(() => window.removeEventListener("deviceorientation", onTilt));
  };
  if (mode === "on") listen();
  if (mode === "ask" && picture) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tilt";
    button.setAttribute("part", "tilt");
    button.textContent = hakoSay(languageOf(host), "tiltToTurn");
    button.addEventListener("click", async () => {
      button.remove();
      try {
        if ((await Orientation?.requestPermission?.()) === "granted") listen();
      } catch {
        // no tilt, then: the view still turns by finger
      }
    });
    picture.appendChild(button);
    cleanups.push(() => button.remove());
  }
}
