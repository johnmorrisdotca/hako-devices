// The viewer: `<hako-device key="pi4">` in any page. The drawing first, then, when it comes on screen and the browser can draw WebGL, the 3D view crossfading in over it; drag to turn,
// keyboard, tilt on phones, reduced motion, and the drawing stays on no WebGL, Save-Data or any failure. `<hako-lineup keys="...">` draws machines at their true relative size.
// Importing this file defines both elements. three.js is loaded only when a 3D view is wanted.
import { deviceByKey } from "./catalogue.ts";
import { BRANDED_CELLS } from "./round-cells.ts";
import { descriptionOf, drawingStyleOf, keyNameOf, languageOf, spinOf, stateFrom, styleName } from "./element/attributes.ts";
import { bodyColourValue } from "./element/body.ts";
import { adopt, CSS } from "./element/css.ts";
import { HakoLineup } from "./element/lineup.ts";
import { type MoveDetail, movesBetween, openWords, pressedWords } from "./element/moves.ts";
import { startTilt } from "./element/orientation.ts";
import { applyReal, placeInline } from "./element/picture.ts";
import type { DeviceViewer, Painter } from "./element/scene.ts";
import { HTMLBase, media, whyNot } from "./element/support.ts";
import { type DeviceState, isHeld, openOf, pressingOf } from "./moving.ts";
import { PARTS } from "./parts.ts";
import { CROSSFADE_MS, REDUCED_FADE_MS, revealDelay } from "./crossfade.ts";
import type { Description } from "./fit.ts";
import { COMING_SOON_SVG } from "./placeholder.ts";
import { type ArtMetrics, parseUnit, readMetrics, realScaleSvg } from "./scale.ts";
import type { ScreenContent } from "./screen/picture.ts";
import { drawingFile, STYLES } from "./styles.ts";
import type { ViewChoice } from "./framing.ts";
import { hakoSay } from "./strings.ts";

export type { MoveDetail, Painter };
export { HakoLineup };
export type HakoView = "picture" | "loading" | "3d" | "fallback" | "planned";

/** Seconds a view out of sight keeps its WebGL canvas before letting it go (a browser allows only a few at a time). */
const RELEASE_MS = 30_000;

let assetBase: string | null = null;
/** Where the shipped .glb and .svg files are, for every element with no `assets` attribute of its own. Left unset: beside this module, in ./assets/. */
export function setAssetBase(url: string): void {
  assetBase = url.endsWith("/") ? url : `${url}/`;
}
const defaultBase = () => assetBase ?? new URL("./assets/", import.meta.url).href;

export class HakoDevice extends HTMLBase {
  static readonly observedAttributes = ["key", "device", "part", "build", "style", "drawing-style", "mode", "assets", "spin", "way", "label", "print", "scale", "unit", "ruler", "fireflies", "no-ground", "flipped", "body-colour", "with", "cells", "wire", "sticker", "open", "pressed", "time"];

  /** A machine built from parts, as a property: the same as the `build` attribute's JSON. */
  private descriptionValue: Description | null = null;
  private screenValue: Painter | null = null;
  private picture: HTMLElement | null = null;
  private viewer: DeviceViewer | null = null;
  private watch: IntersectionObserver | null = null;
  private cleanups: (() => void)[] = [];
  private release = 0;
  private revealTimer = 0;
  private generation = 0;
  private built: Promise<import("./build/index.ts").Built> | null = null;
  private renderQueued = false;
  private currentView: HakoView = "picture";
  private driven: ViewChoice | null = null;
  /** The moving parts of the 3D view, while it has any; the state the page was last told of; and whether the drawing under the 3D view is of an older state. */
  private parts: { set(state: DeviceState | undefined, atOnce?: boolean): void; dispose(): void } | null = null;
  private told: { key: string; state: DeviceState | undefined } | null = null;
  private stale = false;

  /** What is showing now. */
  get view(): HakoView {
    return this.currentView;
  }

  get description(): Description | null {
    return this.descriptionValue;
  }
  set description(value: Description | null) {
    this.descriptionValue = value;
    this.queue();
  }

  /** What the device's screen shows: words, a canvas, or a function that draws on one. */
  get screen(): Painter | null {
    return this.screenValue;
  }
  set screen(value: Painter | null) {
    this.screenValue = value;
    this.viewer?.paintScreen(value);
  }

  /** Paints the device's screen now, and whenever its 3D view is made. */
  paintScreen(painter: Painter | ScreenContent): void {
    this.screen = painter;
  }

  /** Lets a page choose the turn, tip, zoom and pan, as the family's `<kazoku-view-controls>` reports them in `kazoku-viewchange` (`element.drive(event.detail)`): the element's own drag, wheel, keys and spin stand down, and the 3D view follows. The drawing, which is one flat picture, follows the zoom and the pan. `null` takes the hands back. */
  drive(choice: Partial<ViewChoice> | null): void {
    const before = this.driven;
    if (choice === null) {
      this.driven = null;
      delete this.dataset.driven;
    } else {
      const number = (value: unknown, fallback: number, lo: number, hi: number) => (typeof value === "number" && Number.isFinite(value) ? Math.min(hi, Math.max(lo, value)) : fallback);
      this.driven = {
        yaw: number(choice.yaw, this.driven?.yaw ?? 0, -3600, 3600),
        tilt: number(choice.tilt, this.driven?.tilt ?? 0, -90, 90),
        zoom: number(choice.zoom, this.driven?.zoom ?? 1, 0.25, 8),
        panX: number(choice.panX, this.driven?.panX ?? 0, -5000, 5000),
        panY: number(choice.panY, this.driven?.panY ?? 0, -5000, 5000),
      };
      this.dataset.driven = "true";
    }
    const now = this.driven;
    if (before && now && (Object.keys(now) as (keyof ViewChoice)[]).every((key) => before[key] === now[key])) return;
    this.viewer?.drive(this.driven);
    this.place();
  }

  /** The flat drawing, zoomed and moved to the chosen view: a transform only, so nothing is drawn again. The 3D view moves its own camera. */
  private place(): void {
    const drawing = this.shadowRoot?.querySelector<HTMLElement>(".drawing");
    if (!drawing) return;
    const { zoom = 1, panX = 0, panY = 0 } = this.driven ?? {};
    drawing.style.transform = this.currentView === "3d" || (zoom === 1 && panX === 0 && panY === 0) ? "" : `translate(${panX}px, ${panY}px) scale(${zoom})`;
    drawing.dataset.zoom = zoom.toFixed(2);
    drawing.dataset.pan = `${Math.round(panX)},${Math.round(panY)}`;
  }

  /** Puts the camera back where it started. */
  resetView(): void {
    this.viewer?.reset();
  }

  connectedCallback(): void {
    if (!this.shadowRoot) {
      const root = this.attachShadow({ mode: "open" });
      adopt(root, CSS);
    }
    this.queue();
  }

  disconnectedCallback(): void {
    this.teardown();
  }

  attributeChangedCallback(name: string, before: string | null, after: string | null): void {
    if (before === after) return;
    if (name === "spin" || name === "way") {
      this.viewer?.setSpin(spinOf(this));
      return;
    }
    if (name === "flipped") {
      this.viewer?.setFlipped(this.hasAttribute("flipped"));
      this.syncFlipped();
      return;
    }
    if (name === "body-colour") {
      this.viewer?.setBodyColour(bodyColourValue(after));
      return;
    }
    if (name === "style" && !styleName(after)) return;
    if ((name === "open" || name === "pressed") && this.parts && after !== null) {
      // the 3D view moves its own part; the drawing under it is made again when it next shows
      const state = stateFrom(this);
      this.tell(keyNameOf(this), state);
      this.parts.set(state);
      this.stale = true;
      return;
    }
    this.queue();
  }

  // ---------------------------------------------------------------------------------------------------------------------------------

  private queue(): void {
    if (this.renderQueued) return;
    this.renderQueued = true;
    queueMicrotask(() => {
      this.renderQueued = false;
      if (this.isConnected) void this.render();
    });
  }

  private teardown(): void {
    this.generation++;
    this.watch?.disconnect();
    this.watch = null;
    window.clearTimeout(this.release);
    window.clearTimeout(this.revealTimer);
    for (const clean of this.cleanups.splice(0)) clean();
    this.viewer?.dispose();
    this.viewer = null;
    this.parts = null;
    this.stale = false;
    this.built = null;
  }

  /** Says what has started to move since the device was last shown: `hako-move`, once for each part, and its sound where the page asked for sound. */
  private tell(key: string, state: DeviceState | undefined): void {
    if (this.told?.key === key)
      for (const detail of movesBetween(key, this.told.state, state)) this.say(detail);
    this.told = { key, state };
  }

  /** Tells the page of one move, and plays its sound where the page asked for sound: the file that makes it is fetched then. */
  private say(detail: MoveDetail): void {
    this.emit("hako-move", detail);
    if (detail.sound && this.hasAttribute("sound")) void import("./element/sound.ts").then(({ play }) => play(detail));
  }

  private setView(view: HakoView, why = ""): void {
    this.currentView = view;
    if (this.picture) this.picture.dataset.view = view;
    this.dataset.view = view;
    if (why) this.dataset.why = why;
    else delete this.dataset.why;
    if (this.driven) this.place();
  }

  private syncFlipped(): void {
    if (!this.picture) return;
    if (this.hasAttribute("flipped")) this.picture.dataset.flipped = "";
    else delete this.picture.dataset.flipped;
  }

  private buildNow(description: Description) {
    this.built ??= import("./build/index.ts").then(({ build }) => build(description, stateFrom(this)));
    return this.built;
  }

  private async render(): Promise<void> {
    this.teardown();
    const generation = this.generation;
    const root = this.shadowRoot;
    if (!root) return;
    for (const child of [...root.childNodes]) child.remove();
    const reduced = media("(prefers-reduced-motion: reduce)");
    const frame = document.createElement("div");
    frame.className = "frame";
    frame.setAttribute("part", "frame");
    frame.style.setProperty("--hako-fade", `${reduced ? REDUCED_FADE_MS : CROSSFADE_MS}ms`);
    const picture = document.createElement("figure");
    picture.className = "picture";
    picture.setAttribute("part", "figure");
    const holder = document.createElement("div");
    holder.className = "stage";
    frame.appendChild(picture);
    root.appendChild(frame);
    this.picture = picture;
    this.syncFlipped();

    const partId = this.getAttribute("part");
    const part = partId !== null && Object.hasOwn(PARTS, partId) ? PARTS[partId] : undefined;
    let key = part ? part.id : keyNameOf(this);
    const description = part ? null : descriptionOf(this, this.descriptionValue);
    let entry = part ?? deviceByKey(key);
    // a real machine a built mesh covers draws that mesh, under its own name
    let ownName: string | undefined;
    if (!description && !entry) {
      const { COVERED } = await import("./wishlist.ts");
      if (generation !== this.generation) return;
      const covered = COVERED.find((machine) => machine.key === key);
      if (covered) {
        key = covered.mesh;
        ownName = covered.name;
        entry = deviceByKey(key);
      }
    }
    const real = this.getAttribute("scale") === "real";
    const style = drawingStyleOf(this);
    const base = `${this.getAttribute("assets") ? `${(this.getAttribute("assets") as string).replace(/\/$/, "")}/` : defaultBase()}${part ? "parts/" : ""}`;
    const cellName = languageOf(this) === "ja" ? BRANDED_CELLS.find((cell) => cell.key === key)?.ja : undefined;
    const label = this.getAttribute("label") ?? ownName ?? cellName ?? entry?.name ?? (description ? hakoSay(languageOf(this), "assembled") : key);

    if (!description && !entry) {
      await this.showPlanned(picture, key, generation);
      return;
    }
    this.setView("picture");
    this.tell(key, part ? undefined : stateFrom(this));

    // the drawing
    let metrics: ArtMetrics | null = null;
    try {
      if (description) {
        const built = await this.buildNow(description);
        if (generation !== this.generation) return;
        const svg = built.svg(style);
        metrics = readMetrics(svg);
        placeInline(picture, real ? realScaleSvg(svg, this.unit(), STYLES[style]) : svg, label);
      } else if (real) {
        const response = await fetch(`${base}${drawingFile(key, style)}`);
        if (!response.ok) throw new Error(`no drawing for ${key}`);
        const svg = await response.text();
        if (generation !== this.generation) return;
        metrics = readMetrics(svg);
        placeInline(picture, realScaleSvg(svg, this.unit(), STYLES[style]), label);
      } else {
        const img = document.createElement("img");
        img.className = "drawing";
        img.setAttribute("part", "drawing");
        img.src = `${base}${drawingFile(key, style)}`;
        img.alt = label;
        img.width = 320;
        img.height = 220;
        img.decoding = "async";
        picture.appendChild(img);
      }
    } catch (error) {
      if (generation !== this.generation) return;
      this.fail(error);
      this.setView("fallback", "error");
      return;
    }
    picture.appendChild(holder);
    if (real && metrics) applyReal(this, frame, picture, metrics, this.unit());
    if (this.driven) this.place();

    // the 3D view: made when it first comes near the screen, paused out of it, let go after a while away
    const reason = whyNot(this.getAttribute("mode") ?? "auto");
    if (reason) {
      this.setView(reason === "off" ? "picture" : "fallback", reason);
      if (reason !== "off") this.emit("hako-fallback", { reason });
      return;
    }
    let shownAt = 0;
    let starting = false;
    const fallBack = (why: string) => {
      this.viewer?.dispose();
      this.viewer = null;
      this.setView("fallback", why);
      this.emit("hako-fallback", { reason: why });
    };
    const start = async () => {
      starting = true;
      this.setView("loading");
      try {
        const [{ DeviceViewer }, { fetched, holding }] = await Promise.all([import("./element/scene.ts"), import("./element/held.ts")]);
        if (generation !== this.generation) return;
        const made = new DeviceViewer(holder, {
          label,
          reducedMotion: reduced,
          onLost: () => fallBack("context-lost"),
          ground: !this.hasAttribute("no-ground") && !real,
          fireflies: this.hasAttribute("fireflies"),
          held: (!description || description === deviceByKey(key)?.parts) && !part && isHeld(key),
        });
        this.viewer = made;
        if (this.driven) made.drive(this.driven);
        if (this.screenValue) made.paintScreen(this.screenValue);
        made.setSpin(spinOf(this));
        made.setVisible(true);
        // battery cells are models of their own, beside the devices'
        const cells = holding(fetched((cell) => `${base.replace(/parts\/$/, "")}${cell}.glb`), () => made.wake());
        if (description) {
          const built = await this.buildNow(description);
          made.setPrint(description.print);
          const bytes = built.glb().bytes;
          await made.load(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer, cells.into);
        } else await made.load(`${base}${key}.glb`, cells.into);
        if (generation !== this.generation) return;
        if (description && stateFrom(this)?.live) {
          const { moveParts, typing } = await import("./element/moving.ts");
          if (generation !== this.generation) return;
          // a press on the lid opens it, or shuts it; a key is down while it is held, and a drawn keyboard's keys go down with the reader's own while it is in view
          const press = (name: string, down: boolean) => this.setAttribute("pressed", pressedWords(stateFrom(this), name, down));
          const parts = moveParts(Object.assign(made, { opened: cells.opened }), reduced, (kind, name) => (kind === "turn" ? this.say({ kind, name, sound: pressingOf(key)?.dial ?? null }) : kind === "open" ? this.setAttribute("open", openWords(key, stateFrom(this), name, openOf(stateFrom(this), name) > 0 ? 0 : 1)) : press(name, kind === "press")));
          this.parts = parts;
          parts.set(stateFrom(this), true);
          const typed = pressingOf(key)?.typed;
          if (typed) this.cleanups.push(typing(typed, (name, down) => this.parts === parts && parts.has(name) && (!down || this.viewer?.visible) && press(name, down)));
        }
        if (this.getAttribute("time") === "now") {
          const { keepTime } = await import("./element/ticking.ts");
          if (generation !== this.generation) return;
          this.cleanups.push(keepTime(made));
        }
        made.setFlipped(this.hasAttribute("flipped"));
        made.setBodyColour(bodyColourValue(this.getAttribute("body-colour")));
        // the drawing stays a moment, then becomes the device
        const wait = revealDelay(shownAt, performance.now(), reduced);
        this.revealTimer = window.setTimeout(() => {
          if (generation === this.generation && this.viewer === made) {
            this.setView("3d");
            this.emit("hako-ready", { frames: made.frames });
            startTilt(this, this.picture, (azimuth, polar) => this.viewer?.setTilt(azimuth, polar), this.cleanups);
          }
        }, wait);
      } catch (error) {
        if (generation === this.generation) {
          this.fail(error);
          fallBack("error");
        }
      } finally {
        starting = false;
      }
    };
    this.watch = new IntersectionObserver(
      ([seen]) => {
        if (seen.isIntersecting) {
          shownAt ||= performance.now();
          window.clearTimeout(this.release);
          if (this.viewer) this.viewer.setVisible(true);
          else if (!starting) void start();
        } else if (this.viewer) {
          this.viewer.setVisible(false);
          this.release = window.setTimeout(() => {
            this.viewer?.dispose();
            this.viewer = null;
            this.parts = null;
            if (generation === this.generation) this.setView("picture");
            if (this.stale) this.queue();
          }, RELEASE_MS);
        }
      },
      { rootMargin: "200px 0px" },
    );
    this.watch.observe(this);
  }

  private unit(): number {
    return parseUnit(this.getAttribute("unit"));
  }

  private fail(error: unknown): void {
    this.emit("hako-error", { error });
  }

  private emit(name: string, detail: unknown): void {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  /** A machine with no mesh yet shows the one "Coming soon" picture, with its name when the list knows it. */
  private async showPlanned(picture: HTMLElement, key: string, generation: number): Promise<void> {
    placeInline(picture, COMING_SOON_SVG, key);
    this.setView("planned", "planned");
    const { PLANNED } = await import("./wishlist.ts");
    if (generation !== this.generation) return;
    const planned = PLANNED.find((entry) => entry.key === key);
    if (!planned) this.dataset.why = "unknown-key";
    const svg = picture.querySelector("svg");
    svg?.setAttribute("aria-label", hakoSay(languageOf(this), "comingSoon", { name: planned?.name ?? key }));
    if (planned) this.dataset.name = planned.name;
    this.emit("hako-planned", { key, name: planned?.name ?? null, known: Boolean(planned) });
  }
}

/** Defines both elements, once. Importing this module does it. */
export function defineHakoDevice(): void {
  if (typeof customElements === "undefined") return;
  if (!customElements.get("hako-device")) customElements.define("hako-device", HakoDevice);
  if (!customElements.get("hako-lineup")) customElements.define("hako-lineup", HakoLineup);
}

defineHakoDevice();

declare global {
  interface HTMLElementTagNameMap {
    "hako-device": HakoDevice;
    "hako-lineup": HakoLineup;
  }
}
