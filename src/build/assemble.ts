// One description, one mesh and one drawing: the parts are placed by the same frames in both, so they can never disagree. `check` says first whether it fits.
import * as THREE from "three";
import * as drawBoards from "../draw/boards.ts";
import * as drawCases from "../draw/cases.ts";
import { Drawing } from "../draw/drawing.ts";
import * as drawClients from "../draw/clients.ts";
import * as drawHats from "../draw/hats.ts";
import * as drawMachines from "../draw/machines.ts";
import { deskDrawing } from "../draw/desk.ts";
import * as drawNas from "../draw/nas.ts";
import { nucBody as drawNucBody } from "../draw/nuc.ts";
import * as drawPc from "../draw/pc.ts";
import { drawSlabBody } from "../draw/slab-body.ts";
import { hiddenBy, hiddenPrint, shapesOf } from "../draw/hidden.ts";
import { gadgetDrawing } from "../draw/solid.ts";
import * as drawTablets from "../draw/tablets.ts";
import { SLAB_ROWS } from "../slab-rows.ts";
import { SLAB_BODIES } from "./bodies.ts";
import { slabOptions, type SlabBody } from "./slab-body.ts";
import { check, DEVICES } from "../catalogue.ts";
import type { Description, FitReport } from "../fit.ts";
import { BOARDS, CASES, HATS, HAT_STACK, PARTS, type BoardId, type DriveId, type CaseId, type HatId, type Part, type ScreenId } from "../parts.ts";
import { type DeviceState, placesOf, settled, stateOf } from "../moving.ts";
import { roundSize } from "../round-cells.ts";
import { hangsLow } from "../socket-places.ts";
import { DEFAULT_STYLE, STYLES, type StyleName } from "../styles.ts";
import { hdd35, ssd25 } from "./parts-extra.ts";
import * as clients from "./clients.ts";
import { COVER, deskMesh, type DeskSpec } from "./desk.ts";
import { DESKS } from "./desks/index.ts";
import { FROM_ABOVE, GADGETS, OBJECTS } from "./gadgets/index.ts";
import { withWords } from "./gadgets/worded.ts";
import { type Glb, toGlb } from "./glb.ts";
import { Box, extent, moved, rbox, turnY, type Vec3 } from "./kit.ts";
import { laptop, type LaptopSpec } from "./laptop.ts";
import { packDrawing, packMesh } from "./laptop-battery.ts";
import { LAPTOPS } from "./laptop-models.ts";
import { laptopDrawing } from "../draw/laptop.ts";
import { MACHINES, machine } from "./machines.ts";
import { doorDrawing, doorMesh, type Doored, type Making } from "./doors.ts";
import { gadgetMesh, moving } from "./solid.ts";
import { stuck } from "./sticker.ts";
import * as nas from "./nas.ts";
import { nucBody } from "./nuc.ts";
import { NUC_BODIES } from "./nuc-bodies.ts";
import { guestsOf, type Lay, stateForGuest } from "./placing.ts";
import * as pc from "./pc.ts";
import { SHAPED, SHAPED_LIVE } from "./shaped/index.ts";
import * as boards from "./pi/boards.ts";
import type { BoardContext } from "./pi/boards.ts";
import * as cases from "./pi/cases.ts";
import * as hats from "./pi/hats.ts";
import { pi400, pi500 } from "./pi/keyboards.ts";
import { at, T } from "./pi/pieces.ts";
import * as tablets from "./tablets.ts";
import { artMetrics, type ArtMetrics, plantMetrics } from "../scale.ts";
import { W as PICTURE_W, H as PICTURE_H } from "../draw/drawing.ts";
import { FOV_DEG, frameFor } from "../framing.ts";

interface BoardArt {
  mesh: (m: Box, ctx: BoardContext) => void;
  draw: (d: Drawing, ctx: BoardContext) => void;
}

const BOARD_ART: Record<BoardId, BoardArt> = {
  pi4: { mesh: boards.pi4, draw: drawBoards.pi4 },
  pi3b: { mesh: boards.pi3b, draw: drawBoards.pi3b },
  pi5: { mesh: boards.pi5, draw: drawBoards.pi5 },
  "pi1b-plus": { mesh: boards.pi1bPlus, draw: drawBoards.pi1bPlus },
  pi2b: { mesh: boards.pi2b, draw: drawBoards.pi2b },
  "pi3b-plus": { mesh: boards.pi3bPlus, draw: drawBoards.pi3bPlus },
  "pi3a-plus": { mesh: boards.pi3aPlus, draw: drawBoards.pi3aPlus },
  "pi-zero-2w": { mesh: boards.piZero2w, draw: drawBoards.piZero2w },
  "pi-zero-w": { mesh: boards.piZeroW, draw: drawBoards.piZeroW },
  "pi-zero-1": { mesh: boards.piZero1, draw: drawBoards.piZero1 },
  "cm4-io": { mesh: boards.cm4Io, draw: drawBoards.cm4Io },
};

const HAT_ART: Record<HatId, { mesh: (m: Box, ctx: hats.HatContext) => void; draw: (d: Drawing) => void }> = {
  "pitft-28": { mesh: hats.pitft28, draw: drawHats.pitft28 },
  "pitft-35": { mesh: hats.pitft35, draw: drawHats.pitft35 },
  "oled-bonnet": { mesh: hats.oledBonnet, draw: drawHats.oledBonnet },
  "epaper-213": { mesh: hats.epaper213, draw: drawHats.epaper213 },
  "poe-plus": { mesh: hats.poePlus, draw: drawHats.poePlus },
  "proto-hat": { mesh: hats.protoHat, draw: drawHats.protoHat },
};

export interface BaseContext {
  drives?: readonly (DriveId | null)[];
  stand: boolean;
  /** What the device is doing, when it is not just standing there. */
  state?: DeviceState;
  /** How it is laid, when it is in a place of another device. */
  lay?: Lay;
}
interface BaseArt {
  /** How the device is looked at, where it says so. */
  seen?: "above";
  mesh: (m: Box, ctx: BaseContext) => void;
  draw: (d: Drawing, m: Box, ctx: BaseContext) => void;
}

const slabArt = (options: tablets.SlabOptions, draw: (d: Drawing, m: Box) => unknown): BaseArt => ({
  mesh: (m, { stand }) => {
    tablets.standing(m, options, stand);
  },
  draw: (d, m) => {
    draw(d, m);
  },
});
const plain = (mesh: (m: Box) => unknown, draw: (d: Drawing, m: Box) => unknown): BaseArt => ({
  mesh: (m) => {
    mesh(m);
  },
  draw: (d, m) => {
    draw(d, m);
  },
});
const laptopArt = (key: string, spec: LaptopSpec): BaseArt => ({
  mesh: (m, { state }) => void packMesh(laptop(m, spec, state), key, spec, state),
  draw: (d, m, { state }) => void packDrawing(laptopDrawing(d, m, spec, state?.pressed), m, key, spec, state),
});
const nasArt = (bays: number): BaseArt => ({
  mesh: (m, { drives }) => {
    nas.nas(m, bays, drives);
  },
  draw: (d, _m, { drives }) => {
    drawNas.nas(d, bays, drives);
  },
});

/** A device of desk pieces: shown without its wire, it leaves out what trails off it; with a part that opens open or ready to, it is its live form. */
const deskArt = (plain: DeskSpec, live?: (state: DeviceState) => DeskSpec): BaseArt => {
  const shown = ({ state, lay }: BaseContext) => {
    const spec = live && (state?.live || state?.open !== undefined) ? live(state) : plain;
    if (state?.wire === "none" && spec.trail) return { ...spec, trail: undefined };
    return lay?.plug && spec.trailAt ? { ...spec, trail: spec.trailAt(lay) } : spec;
  };
  return { seen: plain.seen, mesh: (m, ctx) => void deskMesh(m, shown(ctx), ctx.state), draw: (d, _m, ctx) => void deskDrawing(d, shown(ctx), ctx.state?.pressed) };
};
/** A device of solids, made as it is laid, with its label as it is asked for and without what gives way to the things in its places; shown without its wire, it leaves out what trails off it; built to move or with something pressed, its keys are parts of their own. */
const gadgetArt = (make: Making): BaseArt => {
  const shown = ({ state, lay }: BaseContext): Doored => {
    const whole = make(lay, state);
    const own = stuck(whole, state);
    const places = state?.with ?? {};
    const made = { ...own, pieces: own.pieces.filter((piece) => !("gives" in piece && piece.gives && piece.gives in places) && !("cordOf" in piece && piece.cordOf && (places[piece.cordOf] === "none" || state?.wire === "none"))) };
    const gadget = state?.live || state?.pressed ? moving(made, state.pressed) : made;
    return { ...gadget, doors: whole.doors, ...(state?.wire === "none" ? { pieces: gadget.pieces.filter((piece) => piece.is === "lit" || !piece.trails) } : {}) };
  };
  return {
    mesh: (m, ctx) => {
      const gadget = shown(ctx);
      gadgetMesh(m, gadget);
      doorMesh(m, gadget.doors ?? []);
    },
    draw: (d, m, ctx) => {
      const gadget = shown(ctx);
      gadgetDrawing(d, gadget);
      doorDrawing(d, m, gadget.doors ?? []);
    },
  };
};

/** A phone or tablet that is a row of numbers: its size from the catalogue, its mesh and drawing from the row. */
const bodyArt = (body: SlabBody): BaseArt => {
  const device = SLAB_ROWS.find(([key]) => key === body.key);
  if (!device) throw new Error(`no catalogue row for the body ${body.key}`);
  const kind = body.landscape || body.wide ? "desktop" : "phone";
  return { mesh: (m, { stand, state }) => void tablets.standing(m, slabOptions(body, device[2], kind, state), stand), draw: (d, m) => void drawSlabBody(d, m, body) };
};

const BASE_ART: Record<string, BaseArt> = {
  ...Object.fromEntries(Object.entries(LAPTOPS).map(([key, spec]) => [key, laptopArt(key, spec)])),
  "ipad-mini": slabArt(tablets.ipadMini, drawTablets.ipadMini),
  ipad: slabArt(tablets.ipadPlain, drawTablets.ipadPlain),
  "ipad-air": slabArt(tablets.ipadAir, drawTablets.ipadAir),
  "ipad-pro-11": slabArt(tablets.ipadPro11, drawTablets.ipadPro11),
  "ipad-pro-13": slabArt(tablets.ipadPro13, drawTablets.ipadPro13),
  "ipad-pro-12-9-inch": slabArt(tablets.ipadPro12First, drawTablets.ipadProHome),
  "ipad-pro-9-7-inch": slabArt(tablets.ipadPro9, drawTablets.ipadProHome),
  "ipad-pro-10-5-inch": slabArt(tablets.ipadPro10, drawTablets.ipadProHome),
  "ipad-pro-12-9-inch-2nd-generation": slabArt(tablets.ipadPro12Second, drawTablets.ipadProHome),
  "ipad-pro-11-inch": slabArt(tablets.ipadPro11First, drawTablets.ipadPro11),
  "ipad-pro-12-9-inch-3rd-generation": slabArt(tablets.ipadPro12Third, drawTablets.ipadPro11),
  "ipad-pro-11-inch-2nd-generation": slabArt(tablets.ipadPro11Second, drawTablets.ipadPro11),
  "ipad-pro-12-9-inch-4th-generation": slabArt(tablets.ipadPro12Fourth, drawTablets.ipadPro11),
  "ipad-pro-12-9-inch-5th-generation": slabArt(tablets.ipadPro12Fifth, drawTablets.ipadPro11),
  iphone: { mesh: (m, { stand }) => void tablets.iphone(m, stand), draw: (d, m) => void drawTablets.iphone(d, m) },
  "nas-1bay": nasArt(1),
  "nas-2bay": nasArt(2),
  "nas-4bay": nasArt(4),
  "nas-5bay": nasArt(5),
  "nas-rack": {
    mesh: (m, { drives }) => void nas.nasRack(m, drives),
    draw: (d, _m, { drives }) => void drawNas.nasRack(d, drives),
  },
  nuc: plain(pc.nuc, drawPc.nuc),
  "mini-pc": plain(pc.miniPc, drawPc.miniPc),
  "pc-tower": plain(pc.pcTower, drawPc.pcTower),
  unknown: plain(pc.unknownBox, drawPc.unknownBox),
  pi400: { mesh: (m, { state }) => void pi400(m, state), draw: (d, _m, { state }) => void drawBoards.pi400(d, state?.pressed) },
  pi500: { mesh: (m, { state }) => void pi500(m, state), draw: (d, _m, { state }) => void drawBoards.pi500(d, state?.pressed) },
  "client-firetv": plain(clients.clientFireTv, drawClients.clientFireTv),
  "client-androidtv": plain(clients.clientAndroidTv, drawClients.clientAndroidTv),
  ...Object.fromEntries(SLAB_BODIES.map((body) => [body.key, bodyArt(body)])),
  "client-ipad": slabArt(tablets.ipadPlain, drawTablets.ipadPlain),
  "client-iphone": { mesh: (m, { stand }) => void tablets.iphone(m, stand), draw: (d, m) => void drawTablets.iphone(d, m) },
  "client-android-tablet": slabArt(clients.androidTablet, drawClients.clientAndroidTablet),
  "client-android-phone": { mesh: (m, { stand }) => void clients.clientAndroidPhone(m, stand), draw: (d, m) => void drawClients.clientAndroidPhone(d, m) },
  "client-computer": plain(clients.clientComputer, drawClients.clientComputer),
  "client-browser": plain(clients.clientBrowser, drawClients.clientBrowser),
  ...Object.fromEntries(Object.entries(NUC_BODIES).map(([key, body]): [string, BaseArt] => [key, { mesh: (m, { state }) => void nucBody(m, body, state), draw: (d, m, { state }) => void drawNucBody(d, m, body, state?.pressed) }])),
  ...Object.fromEntries(Object.entries(MACHINES).map(([key, spec]): [string, BaseArt] => [key, { mesh: (m, { state }) => void machine(m, spec, state), draw: (d, _m, { state }) => void drawMachines.machine(d, spec, state?.pressed) }])),
  // one with a keyboard is handed its state, so that its keys can go down
  ...Object.fromEntries(Object.entries(DESKS).map(([key, spec]) => [key, spec.pieces.some((piece) => piece.is === "keys") ? deskArt(spec) : plain((m) => deskMesh(m, spec), (d) => deskDrawing(d, spec))])),
  ...Object.fromEntries(Object.entries(SHAPED).map(([key, spec]) => [key, deskArt(spec, SHAPED_LIVE[key])])),
  ...Object.fromEntries(Object.entries(GADGETS).map(([key, make]) => [key, { ...gadgetArt(withWords(key, make)), seen: FROM_ABOVE.has(key) ? ("above" as const) : undefined }])),
};
/** What goes into a place and is not a device of the catalogue yet. */
const OBJECT_ART: Record<string, BaseArt> = Object.fromEntries(Object.entries(OBJECTS).map(([key, make]) => [key, gadgetArt(make)]));
/** The keys a whole-device base can be. */
export const BASE_KEYS = Object.keys(BASE_ART);
/** A description that does not fit: its report says why. */
export class FitError extends Error {
  readonly report: FitReport;
  constructor(report: FitReport) {
    super(report.issues.filter((issue) => issue.level === "error").map((issue) => issue.message).join(" "));
    this.name = "FitError";
    this.report = report;
  }
}

interface Art {
  model: Box;
  paint: (d: Drawing) => void;
}
function assembleBoard(description: Description, report: FitReport, state?: DeviceState): Art {
  const boardId = description.board as BoardId;
  const part = BOARDS[boardId];
  const [W, D] = part.size;
  const caseId = description.case as CaseId | undefined;
  const casePart = caseId ? CASES[caseId] : undefined;
  const hatId = description.hat as HatId | undefined;
  const hatPart = hatId ? HATS[hatId] : undefined;
  const screenId = description.screen as ScreenId | undefined;
  const back = screenId === "touch-7";
  const cooled = description.cooler !== undefined;
  const soldered = description.solderHeader === true;
  const detail: BoardContext["detail"] = back || casePart?.covers ? "edges" : hatPart?.covers ? "under" : "full";
  const ctx: BoardContext = { detail, cooled, soldered };
  const art = BOARD_ART[boardId];
  const model = new Box("device");
  const turn = report.turn;
  const under = report.stack?.under ?? HAT_STACK;
  const place = new THREE.Matrix4();
  if (turn) place.multiply(turnY(turn));
  // the hat's own place on this board's header
  const dx = part.header.bx - 32.5;
  const dz = D / 2 - part.header.bz + 24.5;
  const hatFrame = moved(dx, under, dz);
  const p = at(D);
  const hatDrop = under - (T + 2.5);
  model.within(place, () => {
    if (back) {
      hats.touch7(model, (frame) => {
        model.within(frame, () => art.mesh(model, ctx));
      });
    } else if (!casePart?.hidesBoard) art.mesh(model, ctx);
    if (caseId === "armor") cases.armor(model, hatPart !== undefined);
    if (caseId === "argon") cases.argon(model);
    if (caseId === "unipi") cases.unipi(model);
    if (caseId === "plate") cases.plate(model, W, D, part.holes);
    if (cooled) boards.activeCooler(model);
    if (hatPart && hatId) {
      // the header carried up to the hat
      model.add("plastic-black", rbox(51, hatDrop, 5.2, 0.4, 1), p(part.header.bx, (under + T + 2.5) / 2, part.header.bz));
      model.within(hatFrame, () => {
        HAT_ART[hatId].mesh(model, { drop: under - T });
        if (screenId === "oled-module") model.within(moved(hats.DISPLAY_HEADER.bx, hats.DISPLAY_HEADER.top, 28 - hats.DISPLAY_HEADER.bz), () => hats.oledModule(model));
      });
    }
  });
  const board: Art = {
    model,
    paint: (d) => {
      d.within(place, () => {
        if (back) {
          drawHats.touch7(d, model);
        } else if (!casePart?.hidesBoard) art.draw(d, ctx);
        if (caseId === "armor") drawCases.armor(d, hatPart !== undefined);
        if (caseId === "argon") drawCases.argon(d);
        if (caseId === "unipi") drawCases.unipi(d);
        if (caseId === "plate") drawCases.plate(d, W, D, part.holes);
        if (cooled) drawBoards.activeCooler(d);
        if (hatPart && hatId) {
          d.within(hatFrame, () => {
            HAT_ART[hatId].draw(d);
            if (screenId === "oled-module") d.within(moved(hats.DISPLAY_HEADER.bx, hats.DISPLAY_HEADER.top, 28 - hats.DISPLAY_HEADER.bz), () => drawHats.oledModule(d));
          });
        }
      });
    },
  };
  if (!state?.with) return board;
  const entry = DEVICES.find(({ parts }) => parts.board === boardId && parts.case === caseId && parts.hat === hatId && parts.screen === screenId);
  return withGuests(board, entry?.key ?? boardId, new THREE.Matrix4(), state); // Socket positions already include the board's turn.
}
export function assembleBase(description: Description, report: FitReport, state?: DeviceState): Art {
  const key = description.base as string;
  const places = placesOf(key);
  const parts = Object.entries(state?.with ?? {}).filter(([name, part]) => !places[name]?.refit || roundSize(part) || part !== places[name].takes[0]);
  if (state?.with && parts.length !== Object.keys(state.with).length) state = stateOf({ ...state, with: Object.fromEntries(parts) });
  const art = BASE_ART[key] ?? OBJECT_ART[key];
  const ctx: BaseContext = { drives: description.drives, stand: description.stand !== null && !hangsLow(state, places), state };
  const model = new Box("device");
  const place = report.turn ? turnY(report.turn) : new THREE.Matrix4();
  model.within(place, () => art.mesh(model, ctx));
  model.seen = FROM_ABOVE.has(key) ? "above" : art.seen;
  return withGuests({ model, paint: (d) => d.within(place, () => art.draw(d, model, ctx)) }, key, place, state);
}
function withGuests({ model, paint }: Art, key: string, place: THREE.Matrix4, state?: DeviceState): Art {
  if (!state?.with) return { model, paint };
  const places = placesOf(key);
  const guests = guestsOf(key, state, model).filter((guest) => !roundSize(guest.key)).map((guest) => ({
    ...guest,
    art: BASE_ART[guest.key] ?? OBJECT_ART[guest.key],
    frame: place.clone().multiply(guest.frame),
    ctx: { stand: true, lay: guest.lay, state: stateForGuest(places[guest.place], guest.key, state) },
  }));
  const shapes: ReadonlySet<unknown>[] = [];
  for (const guest of guests) {
    const before = new Set(model.nodes.keys());
    const others = new Set(shapesOf(model).map(({ shape }) => shape));
    const prints = model.prints.length;
    model.within(guest.frame, () => guest.art.mesh(model, guest.ctx));
    model.prints.length = prints;
    for (const name of [...model.nodes.keys()]) if (!before.has(name) && name.startsWith("print-")) model.nodes.delete(name);
    shapes.push(new Set(shapesOf(model).map(({ shape }) => shape).filter((shape) => !others.has(shape))));
  }
  return {
    model,
    paint: (d) => {
      paint(d);
      // what lies under a shut lid is in the mesh, and not in the drawing; under an open one it is painted before the lid, which may reach over it
      for (const [i, guest] of guests.entries()) {
        d.cordsAt = guest.tucked ? -2000 * (i + 1) : null;
        if (guest.covered) continue;
        // it is painted after the device, but for what of it a wall or a door before it hides
        const all = guest.behind ? [] : shapesOf(model);
        const hidden = hiddenBy(d, all.filter(({ shape }) => shapes[i].has(shape)), all.filter(({ shape, clear }) => !shapes[i].has(shape) && !(guest.window && clear)));
        d.over(guest.behind ? -1000 * (i + 1) : guest.under ? COVER / 2 + i : 1000 * (i + 1), () => d.without(hidden, () => d.within(guest.frame, () => guest.art.draw(d, model, guest.ctx))));
      }
      d.cordsAt = null;
    },
  };
}
/** The finished machine: one mesh and one drawing from one description. */
export interface Built {
  description: Description;
  report: FitReport;
  /** The mesh in millimetres, for adding to or looking at. */
  model: Box;
  /** The mesh's size in millimetres: width, depth, height. */
  size: Vec3;
  /** The .glb file's bytes. */
  glb(): Glb;
  /** The drawing's text, in a style, with its own print. */
  svg(style?: StyleName): string;
  /** How the drawing relates to millimetres: its scale, the device's box on the picture, its baseline. */
  metrics(): ArtMetrics;
  /** The print areas of this device, in the order the first one is the main one. */
  printAreas(): string[];
}
export function finish(description: Description, report: FitReport, art: Art): Built {
  const { model, paint } = art;
  const { core } = extent(model);
  const size = core.getSize(new THREE.Vector3());
  const printWords = (d: Drawing) => {
    const print = description.print;
    if (print === undefined) return;
    const words = typeof print === "string" ? { [model.prints[0]?.id ?? ""]: print } : print;
    for (const face of model.prints) {
      const text = words[face.id];
      if (typeof text !== "string") continue;
      const layer = model.nodes.get(`print-${face.id}`)?.extras?.on ? COVER + 8 : 8;
      d.without(hiddenPrint(d, model, face.id), () => d.text(face.world, face.w, face.h, text, layer));
    }
  };
  const metrics = () => measure(model);
  return {
    description,
    report,
    model,
    size: [Math.round(size.x * 10) / 10, Math.round(size.z * 10) / 10, Math.round(size.y * 10) / 10],
    glb: () => toGlb(model),
    svg: (style = DEFAULT_STYLE) => {
      const d = new Drawing(model, STYLES[style]);
      paint(d);
      printWords(d);
      return plantMetrics(d.svg(), metrics());
    },
    metrics,
    printAreas: () => model.prints.map((face) => face.id),
  };
}
/** How a device's drawing relates to its millimetres: the camera's scale on the plane it looks at, and the device's box on the picture. */
export function measure(model: Box): ArtMetrics {
  const { core: bounds, view, screen } = extent(model);
  const f = frameFor(view.min, view.max, screen ? screen.toArray() : null, PICTURE_W / PICTURE_H, view.flat);
  const camera = new THREE.PerspectiveCamera(FOV_DEG, PICTURE_W / PICTURE_H, 1, 1e6);
  camera.position.set(...f.position);
  camera.lookAt(new THREE.Vector3(...f.target));
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  const corners: Vec3[] = [];
  for (const x of [bounds.min.x, bounds.max.x]) for (const y of [bounds.min.y, bounds.max.y]) for (const z of [bounds.min.z, bounds.max.z]) corners.push([x, y, z]);
  const seen = corners.map((c) => {
    const q = new THREE.Vector3(...c).project(camera);
    return [((q.x + 1) / 2) * PICTURE_W, ((1 - q.y) / 2) * PICTURE_H];
  });
  return artMetrics(f.distance, FOV_DEG, PICTURE_H, [Math.min(...seen.map((s) => s[0])), Math.min(...seen.map((s) => s[1])), Math.max(...seen.map((s) => s[0])), Math.max(...seen.map((s) => s[1]))]);
}

/** Puts a machine together: throws a FitError when it does not fit. `build({ board: "pi4", case: "armor", hat: "pitft-28" })`. A `state` says what a whole device is doing: what is in its places, whether its wire is shown, what its label is like. */
export function build(description: Description, state?: DeviceState): Built {
  const report = check(description);
  if (!report.ok) throw new FitError(report);
  const art = description.board !== undefined ? assembleBoard(description, report, stateOf(state)) : assembleBase(description, report, settled(description.base as string, stateOf(state)));
  return finish(description, report, art);
}

/** One part on its own: its mesh and drawing, as the catalogue's assets. */
export function buildPart(id: string): Built {
  const part: Part | undefined = PARTS[id];
  if (!part) throw new Error(`There is no part "${id}".`);
  if (part.kind === "board") return build({ board: id as BoardId });
  const model = new Box("part");
  let paint: (d: Drawing) => void;
  const empty: Description = {};
  const report: FitReport = { ok: true, issues: [], stack: null, turn: 0, size: part.size };
  switch (part.kind) {
    case "case": {
      const covers = id === "armor";
      if (id === "plate") {
        cases.plate(model, 85, 56, BOARDS.pi4.holes);
        paint = (d) => drawCases.plate(d, 85, 56, BOARDS.pi4.holes);
      } else if (covers) {
        cases.armor(model, false);
        paint = (d) => drawCases.armor(d, false);
      } else if (id === "argon") {
        cases.argon(model);
        paint = drawCases.argon;
      } else {
        cases.unipi(model);
        paint = drawCases.unipi;
      }
      break;
    }
    case "hat": {
      const hatId = id as HatId;
      HAT_ART[hatId].mesh(model, { drop: 4 });
      paint = HAT_ART[hatId].draw;
      break;
    }
    case "screen": {
      if (id === "touch-7") {
        hats.touch7(model, () => {
          // A display on its own has no machine to attach.
        });
        paint = (d) => drawHats.touch7(d, model);
      } else {
        hats.oledModule(model);
        paint = drawHats.oledModule;
      }
      break;
    }
    case "cooler": {
      boards.activeCooler(model);
      paint = drawBoards.activeCooler;
      break;
    }
    case "drive": {
      if (id === "hdd-35") {
        hdd35(model);
        paint = drawCases.hdd35;
      } else {
        ssd25(model);
        paint = drawCases.ssd25;
      }
      break;
    }
    case "stand": {
      tablets.deskStand(model, 200, 150, 15, 5);
      paint = (d) => drawCases.deskStand(d, 200, 5);
      break;
    }
  }
  return finish(empty, report, { model, paint });
}
