// The light on a device: the room it reflects, three lamps and a sky, and the pool of light under it with the fireflies round it.
import {
  AdditiveBlending,
  Box3,
  CanvasTexture,
  DirectionalLight,
  type Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  type Object3D,
  PlaneGeometry,
  PMREMGenerator,
  type Scene,
  Sprite,
  SpriteMaterial,
  type Texture,
  Vector3,
  type WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { paintGlow } from "./paint.ts";

export interface Firefly {
  sprite: Sprite;
  phase: number;
  radius: number;
  height: number;
  speed: number;
}

/** Lights the scene and puts the root in it. Returns the room's reflections, which the caller disposes. */
export function lightScene(renderer: WebGLRenderer, scene: Scene, root: Group): Texture {
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();
  scene.environment = environment;
  scene.environmentIntensity = 0.85;
  // a cool key light from the front right, the warm rim from behind on the left and a little below, a faint blue fill from behind on the right
  const key = new DirectionalLight("#ffffff", 1.5);
  key.position.set(3, 5, 4);
  const rim = new DirectionalLight("#fbbf24", 2.4);
  rim.position.set(-4, -0.35, -5);
  const fill = new DirectionalLight("#6cd0ff", 0.7);
  fill.position.set(5, 1, -3);
  scene.add(key, rim, fill, new HemisphereLight("#cfe6ff", "#0b0f18", 0.25), root);
  return environment;
}

/** The pools of light on the ground and the fireflies, added to the root. Returns their textures, which the caller disposes, and the fireflies, which it moves. */
export function addGlow(device: Object3D, root: Group, options: { ground: boolean; fireflies: boolean }): { textures: Texture[]; flies: Firefly[] } {
  const textures: Texture[] = [];
  const flies: Firefly[] = [];
  const bounds = new Box3().setFromObject(device);
  const size = bounds.getSize(new Vector3());
  const span = Math.max(size.x, size.z);
  const ground: [string, string, number, number][] = options.ground
    ? [
        ["rgba(108,208,255,0.18)", "rgba(108,208,255,0)", 2.2, 0.0005],
        ["rgba(0,0,0,0.6)", "rgba(0,0,0,0)", 1.25, 0.001],
      ]
    : [];
  for (const [inner, outer, scale, lift] of ground) {
    const texture = new CanvasTexture(paintGlow(inner, outer));
    textures.push(texture);
    const plane = new Mesh(new PlaneGeometry(span * scale, span * scale), new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }));
    plane.rotation.x = -Math.PI / 2;
    plane.position.set((bounds.min.x + bounds.max.x) / 2, bounds.min.y - lift, (bounds.min.z + bounds.max.z) / 2);
    root.add(plane);
  }
  if (!options.fireflies) return { textures, flies };
  const fly = new CanvasTexture(paintGlow("rgba(255,214,102,1)", "rgba(251,191,36,0)"));
  textures.push(fly);
  for (let i = 0; i < 3; i++) {
    const sprite = new Sprite(new SpriteMaterial({ map: fly, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.5 }));
    const s = span * 0.05;
    sprite.scale.set(s, s, s);
    const entry = { sprite, phase: i * 2.1, radius: span * (0.62 + i * 0.08), height: size.y * (0.35 + i * 0.25), speed: 0.12 + i * 0.03 };
    sprite.position.set(Math.cos(entry.phase) * entry.radius, entry.height, Math.sin(entry.phase) * entry.radius);
    flies.push(entry);
    root.add(sprite);
  }
  return { textures, flies };
}
