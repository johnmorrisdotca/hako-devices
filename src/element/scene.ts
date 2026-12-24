// The 3D view (three.js, MIT), loaded only when the element comes on screen. One WebGL canvas per element in view: the device lit like a studio with a warm rim light behind it, turning
// until someone takes it: drag (mouse, finger, pen), pinch or the wheel once it has the focus, the arrow keys, double-click to put it back. It draws only while something moves, never
// while out of view or the tab is hidden, and settles after a while with no one touching it.
import {
  ACESFilmicToneMapping,
  Box3,
  CanvasTexture,
  type Color,
  type DataTexture,
  Group,
  MathUtils,
  Mesh,
  type MeshStandardMaterial,
  type Object3D,
  PerspectiveCamera,
  Scene,
  Spherical,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  type Texture,
  Timer,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { FOV_DEG, frameFor, type ViewChoice } from "../framing.ts";
import { lowestView } from "../moving.ts";
import { pixelRatioFor } from "../pixels.ts";
import { addGlow, type Firefly, lightScene } from "./lights.ts";
import { type LitScreen, type Painter, paintScreens } from "./screens.ts";
import { framedBounds, hideFromBelow } from "./stage.ts";
import { bodyParts, brushTexture, perforate, printOn } from "./surfaces.ts";

export type { Painter };

export interface ViewerOptions {
  label: string;
  reducedMotion: boolean;
  onLost: () => void;
  /** The pool of light under the device. */
  ground: boolean;
  /** Three little lights drifting round it. */
  fireflies: boolean;
  /** Held in the hand: the camera may go nearly right round it, to see underneath. */
  held?: boolean;
}

export interface Spin {
  /** Seconds a turn, 0 for not at all. */
  seconds: number;
  way: "cw" | "ccw";
}

const IDLE_STOP_MS = 90_000;
const AMBIENT_FPS = 30;

/** A turn's speed for OrbitControls: an autoRotateSpeed of 1 is a turn in 60 s, and a positive one moves the camera clockwise from above. */
const autoRotateOf = (spin: Spin): number => (spin.seconds <= 0 ? 0 : (60 / spin.seconds) * (spin.way === "cw" ? -1 : 1));

export class DeviceViewer {
  readonly canvas: HTMLCanvasElement;
  frames = 0;
  private holder: HTMLElement;
  private options: ViewerOptions;
  private renderer: WebGLRenderer;
  private environment: Texture;
  private scene = new Scene();
  readonly camera = new PerspectiveCamera(FOV_DEG, 320 / 220, 0.001, 10);
  private root = new Group();
  device: Object3D | null = null;
  step: ((dt: number) => boolean) | null = null; // moves the device's own parts each frame (element/moving.ts), and says whether anything moved
  private spinners: { node: Object3D; axis: "y" | "z" }[] = [];
  private leds: { material: MeshStandardMaterial; base: number; kind: string }[] = [];
  private flies: Firefly[] = [];
  /** The pools of light on the ground, which are not there for a camera under it. */
  private pools: Object3D[] = [];
  private screens: LitScreen[] = [];
  private prints = new Map<string, Mesh>();
  private printWords: string | Readonly<Record<string, string>> | undefined;
  private screenPainter: Painter | null = null;
  private bodyParts: { material: MeshStandardMaterial; base: Color }[] | null = null;
  private flipped = false;
  private textures: Texture[] = [];
  private brushed: DataTexture | null = null;
  private controls: OrbitControls;
  private clock = new Timer();
  private frame = 0;
  private visible = false;
  private lastActive = performance.now();
  private lastDraw = 0;
  private needsDraw = true;
  private home = { position: new Vector3(), target: new Vector3() };
  private tween: { from: Vector3; to: Vector3; start: number } | null = null;
  private tilt = { azimuth: 0, polar: 0, applied: { azimuth: 0, polar: 0 } };
  private driven: ViewChoice | null = null;
  private drivenDirty = false;
  private resize: ResizeObserver;
  private disposed = false;

  constructor(holder: HTMLElement, options: ViewerOptions) {
    this.holder = holder;
    this.options = options;
    this.renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.canvas = this.renderer.domElement;
    this.canvas.className = "canvas";
    this.canvas.setAttribute("part", "canvas");
    this.canvas.tabIndex = 0;
    this.canvas.setAttribute("role", "img");
    this.canvas.setAttribute("aria-roledescription", "3D view");
    this.canvas.setAttribute("aria-label", `3D view of ${options.label}. Drag or use the arrow keys to turn it; double-click or Home puts it back.`);
    this.canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      // letting go of the renderer loses its context on purpose: that is not a failure
      if (!this.disposed) this.options.onLost();
    });
    holder.appendChild(this.canvas);

    this.environment = lightScene(this.renderer, this.scene, this.root);

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.enableZoom = false;
    this.controls.rotateSpeed = 0.7;
    this.controls.zoomSpeed = 0.6;
    this.controls.minPolarAngle = 0.12;
    this.controls.maxPolarAngle = MathUtils.degToRad(lowestView(options.held ?? false));
    // a finger turns the device sideways and still scrolls the page up and down; two fingers pinch
    this.canvas.style.touchAction = "pan-y";
    this.controls.addEventListener("start", () => this.touched());
    this.controls.addEventListener("change", () => this.wake());
    // the wheel and the pinch zoom only once the view has the focus, so scrolling past it scrolls the page
    this.canvas.addEventListener("focus", () => (this.controls.enableZoom = true));
    this.canvas.addEventListener("blur", () => (this.controls.enableZoom = false));
    this.canvas.addEventListener("pointerdown", () => this.canvas.focus({ preventScroll: true }));
    this.canvas.addEventListener("dblclick", () => !this.driven && this.reset());
    this.canvas.addEventListener("keydown", (event) => !this.driven && this.key(event));
    document.addEventListener("visibilitychange", this.onVisibility);

    this.resize = new ResizeObserver(() => this.fit());
    this.resize.observe(holder);
    this.fit();
  }

  /** Loads the device from an address or a .glb's bytes, and frames it. */
  async load(source: string | ArrayBuffer): Promise<void> {
    const loader = new GLTFLoader();
    const gltf = typeof source === "string" ? await loader.loadAsync(source) : await loader.parseAsync(source, "");
    if (this.disposed) return;
    const device = gltf.scene;
    this.device = device;
    device.traverse((node) => {
      if (/^spin-y/.test(node.name)) this.spinners.push({ node, axis: "y" });
      if (/^spin-z/.test(node.name)) this.spinners.push({ node, axis: "z" });
      if (!(node instanceof Mesh)) return;
      const material = node.material as MeshStandardMaterial;
      if (material.userData.brush === "line" && !material.normalMap) material.normalMap = this.brushed ??= brushTexture();
      if (/^led-/.test(material.name) && !this.leds.some((led) => led.material === material)) this.leds.push({ material, base: material.emissiveIntensity, kind: material.name });
      const screen = /^screen-([a-z]+)-(\d+)x(\d+)/.exec(node.name);
      if (screen) this.screens.push({ mesh: node, kind: screen[1], pixels: [Number(screen[2]), Number(screen[3])], layers: [] });
      const perf = /^perf-(\d+)-(\d+)-(\d+)/.exec(node.name);
      if (perf) this.textures.push(perforate(node, Number(perf[1]), Number(perf[2]), Number(perf[3]) / 100, this.renderer.capabilities.getMaxAnisotropy()));
      const print = /^print-[a-z]+/.exec(node.name)?.[0];
      if (print) {
        this.prints.set(print.slice(6), node);
        node.visible = false;
      }
    });
    this.root.add(device);
    this.frameDevice();
    const before = this.root.children.length;
    const glow = addGlow(device, this.root, this.options);
    this.pools = this.root.children.slice(before).filter((child) => child instanceof Mesh);
    this.textures.push(...glow.textures);
    this.flies.push(...glow.flies);
    this.paintAll();
    this.setPrint(this.printWords);
    this.applyHome();
    if (this.driven) this.syncDriven();
    this.canvas.dataset.ready = "true";
    if (this.screens.length) this.canvas.dataset.screen = this.screens[0].kind;
    this.wake();
  }

  /** What the screen shows: a canvas of the caller's, a function that draws on one, or words. */
  paintScreen(painter: Painter | null): void {
    this.screenPainter = painter;
    this.paintAll();
    this.wake();
  }

  /** The caller's own print: one string for the main area, or by area. */
  setPrint(words: string | Readonly<Record<string, string>> | undefined): void {
    this.printWords = words;
    const areas = [...this.prints.keys()];
    const byArea: Record<string, string> = typeof words === "string" ? { [areas[0]]: words } : { ...words };
    for (const [area, node] of this.prints) {
      const text = byArea[area];
      if (!text) {
        node.visible = false;
        continue;
      }
      this.print(node, text);
      node.visible = true;
    }
    this.wake();
  }

  /** Shows the body in this colour, or as drawn with null. Only the body's own material changes, and it costs one frame. Says whether the device has a body to colour. */
  setBodyColour(value: string | null): boolean {
    const device = this.device;
    if (!device) return false;
    this.bodyParts ??= bodyParts(device);
    for (const { material, base } of this.bodyParts) {
      if (value) material.color.set(value);
      else material.color.copy(base);
    }
    this.needsDraw = true;
    this.wake();
    return this.bodyParts.length > 0;
  }

  setFlipped(flipped: boolean): void {
    this.flipped = flipped;
    this.root.rotation.y = flipped ? Math.PI : 0;
    this.paintAll();
    this.wake();
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
    if (visible) this.wake();
  }

  /** How the device turns: a change takes effect from where it has got to. */
  setSpin(spin: Spin): void {
    this.controls.autoRotateSpeed = autoRotateOf(spin);
    this.controls.autoRotate = !this.driven && !this.options.reducedMotion && spin.seconds > 0;
    this.canvas.dataset.spin = `${spin.seconds}${spin.way}`;
    this.wake();
  }

  /** Tilting a phone or tablet: degrees away from where it was held when the view started. */
  setTilt(azimuthDeg: number, polarDeg: number): void {
    this.tilt.azimuth = MathUtils.degToRad(MathUtils.clamp(azimuthDeg, -25, 25));
    this.tilt.polar = MathUtils.degToRad(MathUtils.clamp(polarDeg, -12, 12));
    this.wake();
  }

  /** Hands the turn, tip, zoom and pan to the page, as the family's view controls report them: this view's own hands (drag, wheel, keys, spin) stand down, and the camera is the first view turned and tipped by them. `null` takes them back. */
  drive(choice: ViewChoice | null): void {
    const same = choice !== null && this.driven !== null && (Object.keys(choice) as (keyof ViewChoice)[]).every((key) => choice[key] === this.driven?.[key]);
    if (same) return;
    this.driven = choice;
    this.controls.enabled = choice === null;
    if (choice) this.controls.autoRotate = false;
    this.canvas.style.touchAction = choice ? "auto" : "pan-y";
    this.syncDriven();
  }

  /** The camera is put where the choice says at once, seen or not, so a page that asks where it looks from is told the truth. */
  private syncDriven(): void {
    this.drivenDirty = false;
    this.lens();
    this.applyDriven();
    this.needsDraw = true;
    this.wake();
  }

  /** The camera stands where the first view, turned and tipped, puts it, as far off as the first view is, so turning never makes it breathe. Dragging right makes `yaw` larger, which carries the camera to the left; a larger `tilt` lowers it. */
  private applyDriven(): void {
    if (!this.driven || !this.device) return;
    const s = new Spherical().setFromVector3(this.home.position.clone().sub(this.home.target));
    const lean = this.tilt.applied;
    s.theta += -MathUtils.degToRad(this.driven.yaw) + lean.azimuth;
    s.phi = MathUtils.clamp(s.phi + MathUtils.degToRad(this.driven.tilt) + lean.polar, this.controls.minPolarAngle, this.controls.maxPolarAngle);
    this.controls.target.copy(this.home.target);
    this.camera.position.copy(this.home.target).add(new Vector3().setFromSpherical(s));
    this.controls.update();
  }

  /** Zoom is the camera's, and the pan moves the picture by pixels, so the view stays sharp at any zoom. */
  private lens(): void {
    const { zoom = 1, panX = 0, panY = 0 } = this.driven ?? {};
    const w = Math.max(1, this.holder.clientWidth);
    const h = Math.max(1, this.holder.clientHeight);
    this.camera.zoom = zoom;
    if (panX !== 0 || panY !== 0) this.camera.setViewOffset(w, h, -panX, -panY, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.resize.disconnect();
    this.controls.dispose();
    // everything the graphics card holds for the device: geometries, materials and every picture a material has (the model's own, not only the map)
    this.scene.traverse((node) => {
      if (!(node instanceof Mesh || node instanceof Sprite)) return;
      node.geometry.dispose();
      for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
        for (const value of Object.values(material)) if (value && (value as Texture).isTexture) (value as Texture).dispose();
        material.dispose();
      }
    });
    for (const texture of this.textures) texture.dispose();
    this.environment.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }

  // ---------------------------------------------------------------------------------------------------------------------------------

  /** The camera where the device is seen best: a front three-quarter view, from higher up for a flat board. The same rule the drawing is made from. */
  private frameDevice(): void {
    if (!this.device) return;
    const bounds = framedBounds(this.device);
    const screen = this.screens.length ? new Box3().setFromObject(this.screens[0].mesh).getCenter(new Vector3()).toArray() : null;
    const { target, position, distance } = frameFor(bounds.min, bounds.max, screen, this.camera.aspect, bounds.flat);
    this.camera.position.set(...position);
    this.camera.near = distance / 50;
    this.camera.far = distance * 10;
    this.camera.lookAt(...target);
    this.camera.updateProjectionMatrix();
    this.home = { position: new Vector3(...position), target: new Vector3(...target) };
    this.controls.minDistance = distance * 0.55;
    this.controls.maxDistance = distance * 1.6;
  }

  private applyHome(): void {
    this.controls.target.copy(this.home.target);
    this.controls.update();
  }

  private texture(picture: HTMLCanvasElement): CanvasTexture {
    const t = new CanvasTexture(picture);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    // turned over, the panel turns its picture too, so it reads the right way up to the person in front of it
    t.center.set(0.5, 0.5);
    t.rotation = this.flipped ? Math.PI : 0;
    this.textures.push(t);
    return t;
  }

  private paintAll(): void {
    paintScreens(this.screens, this.screenPainter, this.options.label, (picture) => this.texture(picture));
  }

  private print(node: Mesh, text: string): void {
    this.textures.push(printOn(node, text, this.renderer.capabilities.getMaxAnisotropy()));
  }

  private onVisibility = () => {
    if (!document.hidden) this.wake();
  };

  private touched(): void {
    this.controls.autoRotate = false;
    this.tween = null;
    this.wake();
  }

  /** Something may move: draw until it settles. */
  wake(): void {
    this.lastActive = performance.now();
    this.needsDraw = true;
    if (!this.frame && this.visible && !document.hidden && !this.disposed) this.frame = requestAnimationFrame(this.tick);
  }

  private moving(now: number): boolean {
    if (this.options.reducedMotion) return false;
    return now - this.lastActive < IDLE_STOP_MS;
  }

  private animate(dt: number, now: number): void {
    for (const { node, axis } of this.spinners) node.rotation[axis] += dt * 7;
    const s = now / 1000;
    for (const led of this.leds) {
      if (led.kind === "led-power") led.material.emissiveIntensity = led.base * (0.72 + 0.28 * Math.sin(s * 1.6));
      else if (led.kind === "led-disk") led.material.emissiveIntensity = led.base * (Math.random() < 0.18 ? 0.25 : 1);
    }
    for (const fly of this.flies) {
      const a = fly.phase + s * fly.speed;
      fly.sprite.position.set(Math.cos(a) * fly.radius, fly.height + Math.sin(s * 0.9 + fly.phase) * fly.radius * 0.12, Math.sin(a) * fly.radius);
      (fly.sprite.material as SpriteMaterial).opacity = 0.35 + 0.35 * Math.max(0, Math.sin(s * 1.3 + fly.phase * 3));
    }
  }

  private tick = (now: number) => {
    this.frame = 0;
    if (!this.visible || document.hidden || this.disposed) return;
    this.clock.update(now);
    const dt = Math.min(this.clock.getDelta(), 0.1);
    const ambient = this.moving(now);
    // follow the tilt a little at a time
    const t = this.tilt;
    const dA = (t.azimuth - t.applied.azimuth) * 0.12;
    const dP = (t.polar - t.applied.polar) * 0.12;
    if (Math.abs(dA) > 1e-5 || Math.abs(dP) > 1e-5) {
      if (this.driven) this.drivenDirty = true;
      else this.orbit(dA, dP);
      t.applied.azimuth += dA;
      t.applied.polar += dP;
      this.needsDraw = true;
    }
    if (this.drivenDirty) {
      this.drivenDirty = false;
      this.applyDriven();
      this.needsDraw = true;
    }
    if (this.tween) {
      const k = Math.min(1, (now - this.tween.start) / 600);
      const e = 1 - (1 - k) ** 3;
      this.camera.position.lerpVectors(this.tween.from, this.tween.to, e);
      if (k >= 1) this.tween = null;
      this.needsDraw = true;
    }
    if (!ambient) this.controls.autoRotate = false;
    const changed = this.controls.update(dt);
    if (ambient) this.animate(dt, now);
    if (this.step?.(dt)) this.needsDraw = true;
    const due = now - this.lastDraw >= 1000 / AMBIENT_FPS - 2;
    if (this.needsDraw || changed || this.tween || (ambient && due)) {
      hideFromBelow(this.pools, this.camera);
      this.renderer.render(this.scene, this.camera);
      this.lastDraw = now;
      this.needsDraw = false;
      this.canvas.dataset.frames = String(++this.frames);
      this.canvas.dataset.azimuth = this.controls.getAzimuthalAngle().toFixed(3);
      if (this.driven) {
        this.canvas.dataset.zoom = this.driven.zoom.toFixed(2);
        this.canvas.dataset.pan = `${Math.round(this.driven.panX)},${Math.round(this.driven.panY)}`;
      }
    }
    // the controls' own change event may already have asked for the next frame (wake): one frame is asked for, never two, or each frame would add another to the line
    if (!this.frame && (ambient || changed || this.tween || this.needsDraw || Math.abs(dA) > 1e-5)) this.frame = requestAnimationFrame(this.tick);
  };

  private fit(): void {
    const w = Math.max(1, this.holder.clientWidth);
    const h = Math.max(1, this.holder.clientHeight);
    this.renderer.setPixelRatio(pixelRatioFor(w, h, window.devicePixelRatio));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.lens();
    this.wake();
  }

  private orbit(dAzimuth: number, dPolar: number): void {
    const offset = this.camera.position.clone().sub(this.controls.target);
    const s = new Spherical().setFromVector3(offset);
    s.theta += dAzimuth;
    s.phi = MathUtils.clamp(s.phi + dPolar, this.controls.minPolarAngle, this.controls.maxPolarAngle);
    this.camera.position.copy(this.controls.target).add(new Vector3().setFromSpherical(s));
  }

  reset(): void {
    this.controls.autoRotate = false;
    this.controls.target.copy(this.home.target);
    this.tween = { from: this.camera.position.clone(), to: this.home.position.clone(), start: performance.now() };
    this.wake();
  }

  private key(event: KeyboardEvent): void {
    const step = MathUtils.degToRad(15);
    const moves: Record<string, () => void> = {
      ArrowLeft: () => this.orbit(-step, 0),
      ArrowRight: () => this.orbit(step, 0),
      ArrowUp: () => this.orbit(0, -step * 0.66),
      ArrowDown: () => this.orbit(0, step * 0.66),
      "+": () => this.zoom(0.85),
      "=": () => this.zoom(0.85),
      "-": () => this.zoom(1 / 0.85),
      Home: () => this.reset(),
      "0": () => this.reset(),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    this.touched();
    move();
    this.wake();
  }

  private zoom(factor: number): void {
    const offset = this.camera.position.clone().sub(this.controls.target);
    const length = MathUtils.clamp(offset.length() * factor, this.controls.minDistance, this.controls.maxDistance);
    this.camera.position.copy(this.controls.target).add(offset.setLength(length));
  }
}
