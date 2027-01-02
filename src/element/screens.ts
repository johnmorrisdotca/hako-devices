// What a device's screens show: the picture for each kind of screen, drawn as a lit display on its mesh.
import { AdditiveBlending, type CanvasTexture, Mesh, MeshBasicMaterial, MeshStandardMaterial, Vector3 } from "three";
import { arcadePicture, isArcade } from "../screen/arcade.ts";
import { cameraPicture, desktopPicture, oledPicture, panelPicture, paperPicture, phonePicture, type ScreenContent } from "../screen/picture.ts";
import { canvas, paintBitmap, paintHalo, paintPanel, paintSteps } from "./paint.ts";

/**
 * What a device's screen shows: words to lay out, a canvas of yours, or a function that draws on one the size of the screen.
 *
 * @example
 * ```ts
 * import type { Painter } from "@johnmorrisdotca/hako-devices/element";
 * const fill: Painter = (context, width, height) => context.fillRect(0, 0, width, height);
 * console.log(typeof fill); // function
 * ```
 */
export type Painter = ScreenContent | HTMLCanvasElement | ((ctx: CanvasRenderingContext2D, width: number, height: number) => void);

export interface LitScreen {
  mesh: Mesh;
  kind: string;
  pixels: [number, number];
  layers: Mesh[];
}

/** What a screen shows until a caller paints it: the device's own name and a few plain words. */
const sampleWords = (label: string): ScreenContent => ({
  subtitle: "Ready",
  title: label.split(" in ")[0].split(" with ")[0].split(" on ")[0],
  lines: ["Everything is running", "2 screens are on", "Nothing playing"],
  status: "good",
  badge: "OK",
  clock: "12:30",
  buttons: ["Home", "Menu", "Info", "Sleep"],
});

function pictureFor(painter: Painter | null, label: string, kind: string, [w, h]: [number, number]): HTMLCanvasElement {
  if (painter instanceof HTMLCanvasElement) return painter;
  if (typeof painter === "function") {
    const c = canvas(w, h);
    const ctx = c.getContext("2d");
    if (ctx) painter(ctx, w, h);
    return c;
  }
  if (kind === "recording" || kind === "finder" || kind === "status") return paintSteps(cameraPicture(kind, w, h, painter ?? {}), w, h, 1);
  if (!painter && isArcade(kind)) return paintSteps(arcadePicture(kind), w, h, 3);
  const words: ScreenContent = painter ?? sampleWords(label);
  if (kind === "oled") return paintBitmap(oledPicture(words));
  if (kind === "panel") return paintPanel(paintSteps(panelPicture(words, w, h), w, h, 1));
  if (kind === "paper") return paintSteps(paperPicture(words, w, h), w, h, 1);
  if (kind === "phone") return paintSteps(phonePicture(words, w, h), w, h, 2);
  return paintSteps(desktopPicture(words, w, h), w, h, 1);
}

/** Each screen as a lit display: the picture glowing on its own (not lit by the room), a soft halo round an OLED's lit pixels, and a thin glass over it that catches the room's reflections. */
export function paintScreens(screens: LitScreen[], painter: Painter | null, label: string, texture: (picture: HTMLCanvasElement) => CanvasTexture): void {
  for (const screen of screens) {
    const picture = pictureFor(painter, label, screen.kind, screen.pixels);
    for (const layer of screen.layers) {
      layer.removeFromParent();
      (layer.material as MeshBasicMaterial).map?.dispose();
      (layer.material as MeshBasicMaterial).dispose();
    }
    screen.layers = [];
    const old = screen.mesh.material as MeshBasicMaterial;
    old.map?.dispose();
    old.dispose();
    screen.mesh.material = new MeshBasicMaterial({ map: texture(picture), toneMapped: false });
    const { mesh } = screen;
    const normal = new Vector3().fromBufferAttribute(mesh.geometry.getAttribute("normal"), 0).normalize();
    const layer = (material: MeshBasicMaterial | MeshStandardMaterial, lift: number) => {
      const copy = new Mesh(mesh.geometry, material);
      // the mesh carries the scale its packed positions need: lift by metres, not by its own units
      copy.position.copy(normal).multiplyScalar(lift / (mesh.scale.x || 1));
      copy.renderOrder = 2;
      mesh.add(copy);
      screen.layers.push(copy);
    };
    if (screen.kind === "oled" && !(painter instanceof HTMLCanvasElement))
      layer(new MeshBasicMaterial({ map: texture(paintHalo(picture, 10)), blending: AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.55 }), 0.00003);
    layer(new MeshStandardMaterial({ color: "#000000", roughness: 0.04, metalness: 0, transparent: true, opacity: 0.28, depthWrite: false }), 0.00008);
  }
}
