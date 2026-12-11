// The surfaces made from the loaded model: its brushed metal, its perforations and its print, and the materials a body colour changes. Textures made here are the caller's to keep and dispose.
import {
  Box3,
  CanvasTexture,
  type Color,
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshStandardMaterial,
  type Object3D,
  RepeatWrapping,
  RGBAFormat,
  SRGBColorSpace,
  Vector3,
} from "three";
import { bodyMaterial } from "./body.ts";
import { brushNormalData } from "./brush.ts";
import { paintPerforation, paintPrint } from "./paint.ts";

/** A mesh's surface, in the units it stands in. */
function surfaceOf(mesh: Mesh): number {
  const position = mesh.geometry.getAttribute("position");
  if (!position) return 0;
  const index = mesh.geometry.getIndex();
  const count = index ? index.count : position.count;
  const [a, b, c] = [new Vector3(), new Vector3(), new Vector3()];
  let area = 0;
  for (let at = 0; at + 2 < count; at += 3) {
    a.fromBufferAttribute(position, index ? index.getX(at) : at).applyMatrix4(mesh.matrixWorld);
    b.fromBufferAttribute(position, index ? index.getX(at + 1) : at + 1).applyMatrix4(mesh.matrixWorld);
    c.fromBufferAttribute(position, index ? index.getX(at + 2) : at + 2).applyMatrix4(mesh.matrixWorld);
    area += b.sub(a).cross(c.sub(a)).length() / 2;
  }
  return area;
}

/** The materials of the device's body, each with the colour it was drawn in. */
export function bodyParts(device: Object3D): { material: MeshStandardMaterial; base: Color }[] {
  const areas = new Map<string, number>();
  const meshes: { material: MeshStandardMaterial; name: string }[] = [];
  device.updateMatrixWorld(true);
  device.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    const material = node.material as MeshStandardMaterial;
    meshes.push({ material, name: material.name });
    areas.set(material.name, (areas.get(material.name) ?? 0) + surfaceOf(node));
  });
  const body = bodyMaterial(areas);
  return [...new Set(meshes.filter(({ name }) => name === body).map(({ material }) => material))].map((material) => ({ material, base: material.color.clone() }));
}

/** The brush of a brushed metal, made here from numbers: no address, so a strict page allows it. */
export function brushTexture(): DataTexture {
  const t = new DataTexture(brushNormalData(), 32, 32, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.magFilter = LinearFilter;
  t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export function perforate(node: Mesh, across: number, down: number, dot: number, anisotropy: number): CanvasTexture {
  const texture = new CanvasTexture(paintPerforation(dot));
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(across, down);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.anisotropy = anisotropy;
  const material = (node.material as MeshStandardMaterial).clone();
  material.map = texture;
  node.material = material;
  return texture;
}

export function printOn(node: Mesh, text: string, anisotropy: number): CanvasTexture {
  // the face's two long sides, whichever way it lies
  const [, across, along] = new Box3()
    .setFromObject(node)
    .getSize(new Vector3())
    .toArray()
    .sort((a, b) => a - b);
  const h = 128;
  const texture = new CanvasTexture(paintPrint(text, Math.round((h * along) / Math.max(1e-6, across)), h));
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = anisotropy;
  (node.material as MeshStandardMaterial).dispose();
  node.material = new MeshStandardMaterial({ map: texture, transparent: true, roughness: 0.6, metalness: 0, depthWrite: false });
  return texture;
}
