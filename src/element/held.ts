// The battery cells in a device's places are not in its file (build/glb.ts): a node names the cell's own model and where it goes. Each model is loaded once, and stood in its places when they can be seen.
import { type DataTexture, Group, Mesh, type MeshStandardMaterial, type Object3D } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { brushTexture } from "./surfaces.ts";

interface Held { key: string; at: [number, number, number]; turn: [number, number, number, number]; under?: string }

/** The models at the addresses `address` gives, for `holding`. */
export const fetched = (address: (key: string) => string) => {
  const loader = new GLTFLoader();
  return async (key: string): Promise<Object3D> => (await loader.loadAsync(address(key))).scene;
};

/** Puts the cells into a device as it is loaded (`into`), and those behind a shut door when that door is first opened (`opened`). `wake` hears that there is something new to draw. A model that cannot be loaded leaves its places empty. */
export function holding(load: (key: string) => Promise<Object3D>, wake: () => void): { into(device: Object3D): Promise<void>; opened(name: string): Promise<void> } {
  const models = new Map<string, Promise<Object3D>>();
  const shut = new Set<string>();
  let waiting: [Object3D, Held][] = [];
  let brushed: DataTexture | undefined;
  const brush = (node: Object3D) => {
    const material = node instanceof Mesh ? (node.material as MeshStandardMaterial) : null;
    if (material?.userData.brush === "line" && !material.normalMap) material.normalMap = brushed ??= brushTexture();
  };
  const model = (key: string) => {
    let known = models.get(key);
    if (!known) {
      known = load(key).then((loaded) => (loaded.traverse(brush), loaded), () => new Group());
      models.set(key, known);
    }
    return known;
  };
  const stand = async () => {
    const now = waiting.filter(([, { under }]) => !under || !shut.has(under));
    if (!now.length) return;
    waiting = waiting.filter((each) => !now.includes(each));
    await Promise.all(now.map(async ([place, { key, at, turn }]) => {
      const cell = (await model(key)).clone();
      // the node may be packed at a scale of its own: the cell keeps its size
      cell.position.fromArray(at).divideScalar(place.scale.x);
      cell.quaternion.fromArray(turn);
      cell.scale.setScalar(1 / place.scale.x);
      place.add(cell);
    }));
    wake();
  };
  return {
    into(device) {
      device.traverse((node) => {
        const door = node.userData.open as { name: string; at: number } | undefined;
        if (door && !(door.at > 0)) shut.add(door.name);
        for (const held of (node.userData.holds ?? []) as Held[]) waiting.push([node, held]);
      });
      return stand();
    },
    opened: (name) => (shut.delete(name) ? stand() : Promise.resolve()),
  };
}
