// What makes a device look photographed: a studio to reflect, one soft shadow, the dark inside gaps, and the fine grain of plastic and metal. All of it is made in code: nothing is fetched.
import {
  AddEquation,
  BackSide,
  Box3,
  BoxGeometry,
  CircleGeometry,
  Color,
  CustomBlending,
  DirectionalLight,
  SrcColorFactor,
  type Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  type MeshStandardMaterial,
  type Object3D,
  OneFactor,
  type PerspectiveCamera,
  Scene,
  ShaderChunk,
  ShaderMaterial,
  ShadowMaterial,
  Vector3,
  type WebGLRenderer,
  ZeroFactor,
} from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";

/** A photographer's studio: pale walls and floor, two wide lamps high up, one toward the front and one toward the back, a tall one on each side and a low one in front. None hangs straight overhead, or a face turned up would mirror it and a black one would look grey. */
export function studio(): Scene {
  const scene = new Scene();
  const box = new BoxGeometry();
  const walls = new Mesh(
    box,
    new ShaderMaterial({
      side: BackSide,
      vertexShader: "varying vec3 at; void main(){ at = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "varying vec3 at; void main(){ gl_FragColor = vec4(vec3(mix(0.42, 0.18, smoothstep(-0.5, 0.5, at.y))), 1.0); }",
    }),
  );
  walls.scale.set(20, 12, 20);
  scene.add(walls);
  const lamp = (w: number, h: number, d: number, x: number, y: number, z: number, strength: number) => {
    const mesh = new Mesh(box, new MeshBasicMaterial({ color: new Color().setScalar(strength) }));
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  lamp(9, 0.1, 3.5, 0, 5.8, 4.2, 6);
  lamp(9, 0.1, 2.5, 0, 5.8, -3, 6.5);
  lamp(0.1, 7, 3, -9.5, 1.5, 3, 12);
  lamp(0.1, 6, 1.6, 9.5, 1.5, 4, 8.5);
  lamp(5, 3, 0.1, 3, 2.5, 9.6, 5);
  lamp(8, 2, 0.1, -1, 3.4, -9.6, 7);
  lamp(0.1, 9, 2.4, -9.4, 0, -3.5, 0.03);
  lamp(0.1, 9, 2.4, 9.4, 0, -2.5, 0.03);
  lamp(2.2, 9, 0.1, -5.5, 0, 9.5, 0.05);
  return scene;
}

/** One lamp whose shadow falls on the device itself and on the ground. */
function keyLight(device: Object3D, scene: Scene): void {
  const bounds = new Box3().setFromObject(device);
  const centre = bounds.getCenter(new Vector3());
  const reach = bounds.getSize(new Vector3()).length() * 1.1;
  const light = new DirectionalLight("#ffffff", 2.0);
  light.position.copy(centre).add(new Vector3(0.55, 1.25, 0.75).normalize().multiplyScalar(reach * 3));
  light.target.position.copy(centre);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.radius = 4.5;
  light.shadow.blurSamples = 8;
  Object.assign(light.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: reach, far: reach * 5 });
  light.shadow.normalBias = reach * 0.0012;
  light.shadow.bias = -0.0004;
  scene.add(light, light.target);
}

/** The ground the shadow falls on: nothing shows of it but the shadow. */
export function shadowGround(device: Object3D, root: Group): void {
  const bounds = new Box3().setFromObject(device);
  const size = bounds.getSize(new Vector3());
  const plane = new Mesh(new CircleGeometry(size.length() * 0.8, 48), new ShadowMaterial({ opacity: 0.38 }));
  plane.rotation.x = -Math.PI / 2;
  plane.position.set((bounds.min.x + bounds.max.x) / 2, bounds.min.y - 0.0002, (bounds.min.z + bounds.max.z) / 2);
  plane.receiveShadow = true;
  root.add(plane);
}

/** The room a surface reflects: its middle, and how far off its walls stand, in millimetres. The lamps are near, so the light falls off across a flat face as it does in a photograph. */
interface Room {
  middle: Vector3;
  reach: number;
}

function roomOf(device: Object3D): Room {
  const bounds = new Box3().setFromObject(device);
  return { middle: bounds.getCenter(new Vector3()).multiplyScalar(1000), reach: bounds.getSize(new Vector3()).length() * 1000 * 0.8 };
}

const NEAR = ShaderChunk.envmap_physical_pars_fragment
  .replace(/vec3 worldNormal = ([^;]+);/, `vec3 worldNormal = normalize( $1 + ( vGrainAt - uMiddle ) / uReach * 0.6 );`)
  .replace(
    /reflectVec = (\w+\( reflectVec, viewMatrix \));/,
    "reflectVec = $1;\n{ vec3 o = ( vGrainAt - uMiddle ) / uReach; vec3 far = max( ( vec3( 1.0 ) - o ) / reflectVec, ( vec3( -1.0 ) - o ) / reflectVec ); reflectVec = normalize( o + reflectVec * min( min( far.x, far.y ), far.z ) ); }",
  );

/** Dark moulded plastic gives back less of the lamps than smooth plastic does, or black would look grey. */
const DULL = `#include <lights_physical_fragment>
{ float dull = mix(0.4, 1.0, smoothstep(0.0, 0.3, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)))); material.specularColor *= dull; material.specularF90 *= dull;${ShaderChunk.lights_physical_fragment.includes("specularColorBlended") ? " material.specularColorBlended *= dull;" : ""} }`;

const NOISE = `
varying vec3 vGrainAt;
varying vec3 vGrainOn;
uniform vec3 uMiddle;
uniform float uReach;
float hash31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x), mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x), mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;

/** The grain of a moulded or blasted surface, in millimetres on the device, so it stays the same size on a phone and on a rack. It fades where it would be finer than a pixel. */
function grain(material: MeshStandardMaterial, room: Room): void {
  // polished steel is smooth: only what is moulded or blasted has a grain
  if (material.userData.grain || material.name === "steel" || material.name.startsWith("screen") || material.name.startsWith("led-")) return;
  const metal = material.metalness > 0.5;
  const gloss = material.roughness < 0.2;
  const [size, depth, wear] = metal ? [0.14, 0.07, 0.012] : gloss ? [0.5, 0, 0.02] : [0.26, 0.1, 0.02];
  material.userData.grain = true;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { uMiddle: { value: room.middle }, uReach: { value: room.reach } });
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vGrainAt;\nvarying vec3 vGrainOn;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvGrainAt = (modelMatrix * vec4(position, 1.0)).xyz * 1000.0;\nvGrainOn = position * length(modelMatrix[0].xyz) * 1000.0;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${NOISE}`)
      .replace("#include <envmap_physical_pars_fragment>", NEAR)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (noise3(vGrainOn * 0.09) + noise3(vGrainOn * 0.31) * 0.6 - 0.8) * ${wear.toFixed(3)}, 0.03, 1.0);`)
      .replace("#include <lights_physical_fragment>", metal || gloss ? "#include <lights_physical_fragment>" : DULL)
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>\n{ vec3 q = vGrainOn / ${size.toFixed(3)}; float seen = 1.0 - smoothstep(0.35, 1.1, length(fwidth(q))); if (seen > 0.0) { float e = 0.35; float n = noise3(q); vec3 g = vec3(noise3(q + vec3(e,0,0)) - n, noise3(q + vec3(0,e,0)) - n, noise3(q + vec3(0,0,e)) - n) / e; normal = normalize(normal - (viewMatrix * vec4(g, 0.0)).xyz * ${depth.toFixed(3)} * seen); } }`,
      );
  };
  material.customProgramCacheKey = () => `grain-${metal}-${gloss}`;
  material.needsUpdate = true;
}

/** Without the grain's shader, a dark moulded surface still gives back less of the studio, or black would look grey. */
function dim(material: MeshStandardMaterial, scene: Scene): void {
  if (material.metalness > 0.5 || material.roughness < 0.2 || material.name.startsWith("screen") || material.name.startsWith("led-")) return;
  const { r, g, b } = material.color;
  material.envMap = scene.environment;
  material.envMapIntensity = scene.environmentIntensity * (0.4 + 0.6 * MathUtils.smoothstep(Math.max(r, g, b), 0, 0.3));
}

/** The dark in gaps and corners, drawn over the finished picture. */
export class Gaps {
  private pass: GTAOPass;
  private quad: FullScreenQuad;
  private hidden: readonly Object3D[];
  constructor(scene: Scene, camera: PerspectiveCamera, span: number, hidden: readonly Object3D[]) {
    this.hidden = hidden;
    this.pass = new GTAOPass(scene, camera, 2, 2);
    this.pass.output = GTAOPass.OUTPUT.Off;
    this.pass.updateGtaoMaterial({ radius: span * 0.045, distanceExponent: 1.4, thickness: span * 0.03, scale: 1.35, samples: 16, distanceFallOff: 1, screenSpaceRadius: false });
    this.pass.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 4, radiusExponent: 1.5, rings: 2, samples: 16 });
    this.quad = new FullScreenQuad(
      new ShaderMaterial({
        uniforms: { ao: { value: this.pass.pdRenderTarget.texture } },
        vertexShader: "varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader: "uniform sampler2D ao; varying vec2 at; void main(){ gl_FragColor = vec4(vec3(texture2D(ao, at).r), 1.0); }",
        depthTest: false,
        depthWrite: false,
        transparent: true,
        blending: CustomBlending,
        blendEquation: AddEquation,
        blendSrc: ZeroFactor,
        blendDst: SrcColorFactor,
        blendSrcAlpha: ZeroFactor,
        blendDstAlpha: OneFactor,
      }),
    );
  }
  size(w: number, h: number): void {
    this.pass.setSize(Math.max(2, w), Math.max(2, h));
  }
  draw(renderer: WebGLRenderer): void {
    const { hidden } = this;
    const was = hidden.map((node) => node.visible);
    for (const node of hidden) node.visible = false;
    const auto = renderer.autoClear;
    // biome-ignore lint/suspicious/noExplicitAny: the pass draws into its own pictures only
    this.pass.render(renderer, null as any, null as any, 0, false);
    renderer.setRenderTarget(null);
    renderer.autoClear = false;
    this.quad.render(renderer);
    renderer.autoClear = auto;
    hidden.forEach((node, i) => {
      node.visible = was[i];
    });
  }
  dispose(): void {
    this.pass.dispose();
    this.quad.material.dispose();
    this.quad.dispose();
  }
}

/** Whether there is no graphics hardware, so the processor works out every pixel. */
function drawnByProcessor(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  let name = String(gl.getParameter(gl.RENDERER));
  // some browsers give the same word for every machine there, and keep the real name behind an extension
  if (name === "WebKit WebGL") name = String(gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER));
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
}

/**
 * Dresses a device that has just been loaded: its grain, its shadows, the lamp, and the dark in its gaps. `unlit` are the things about it that throw no shadow and are not solid.
 * Without graphics hardware the lamp throws no shadow, and the grain and the dark in the gaps are left out: they cost seconds there. The canvas says which in `data-light`.
 */
export function dress(renderer: WebGLRenderer, scene: Scene, camera: PerspectiveCamera, device: Object3D, unlit: readonly Object3D[]): Gaps | null {
  const fine = !drawnByProcessor(renderer.getContext());
  renderer.shadowMap.enabled = fine;
  renderer.domElement.dataset.light = fine ? "full" : "plain";
  const room = roomOf(device);
  const clear: Object3D[] = [...unlit];
  device.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    const material = node.material as MeshStandardMaterial;
    if (fine) grain(material, room);
    else dim(material, scene);
    node.castShadow = node.receiveShadow = !material.transparent;
    if (material.transparent) clear.push(node);
  });
  keyLight(device, scene);
  return fine ? new Gaps(scene, camera, new Box3().setFromObject(device).getSize(new Vector3()).length(), clear) : null;
}
