import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

const up = [0, 1, 0] as const;
const into = [0, 0, 1] as const;
const zero = [0, 0, 0] as const;
const manual = "https://bitsavers.trailing-edge.com/pdf/ibm/pc/SA38-0037-00_Personal_Computer_Family_Service_Information_Manual_Jul89.pdf";
const tech = "https://www.minuszerodegrees.net/manuals/IBM/IBM_5150_Technical_Reference_6025005_AUG81.pdf";

// IBM specifies the nominal reach of the curled lead, measured along its
// run, and the lengths of the two captive display leads. Gauges estimated.
export const EARLY_WIRES: Record<string, WireFacts> = {
  "ibm-5150-keyboard": { length: 1828.8, lengthFrom: `${manual}#page=30`, thick: 4.4, thickFrom: null },
  "ibm-5150-power-cord": { length: 1830, lengthFrom: `${manual}#page=29`, thick: 7.4, thickFrom: null },
  "ibm-5151": { length: 914, lengthFrom: `${tech}#page=62`, thick: 6.2, thickFrom: null },
};
export const displayPower: WireFacts = { length: 914, lengthFrom: `${tech}#page=62`, thick: 7.4, thickFrom: null };
export const displaySeat = [0, 142, -12] as const;
export const videoSlot = [-149, 95, -201] as const;
export const supply = [169, 42, -203] as const;
export const driveCentres = [-12, 142] as const;
export const driveHeight = 76;
export const driveFace = 183;

// The 133.3 mm jacket enters with the head window first. Its artwork
// faces up and the hub comes to rest 72 mm behind the drive face.
const disk = (x: number): Place => ({
  at: [x, driveHeight, driveFace - 72],
  into: [0, 0, -1],
  up,
  takes: ["floppy-disk-5-25-inch"],
  enclosed: true,
  sound: "cartridge",
});
const lead = (key: string, at: Place["at"], rest: Place["rest"]): Place => ({
  at,
  into,
  up,
  takes: [key],
  rest,
  tucked: true,
  sound: "plug",
});
export const EARLY_PLACES: Record<string, Record<string, Place>> = {
  "ibm-5150": {
    "drive-a": disk(driveCentres[0]),
    "drive-b": disk(driveCentres[1]),
    display: { at: displaySeat, into: [0, -1, 0], up: [0, 0, -1], takes: ["ibm-5151"], depth: 0, controls: true },
    keyboard: { ...lead("ibm-5150-keyboard", [-42, 32, -203], { at: [0, 365], turn: 0, coil: [-383, -50] }), controls: true },
    power: { ...lead("ibm-5150-power-cord", [116, 42, -203], { at: [286, -384], turn: 0, coil: [289, -439] }), behind: true },
  },
};
export const EARLY_PLUGS: Record<string, Plug> = {
  "floppy-disk-5-25-inch": { at: [0, 66.65, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "ibm-5151": { at: zero, into: [0, -1, 0], up: [0, 0, -1] },
  "ibm-5150-keyboard": { at: zero, into, up, wired: true },
  "ibm-5150-power-cord": { at: zero, into, up, wired: true },
};

// Load handles tip out and up. The two keyboard legs turn on the same
// transverse line. Each travel is estimated from the operating positions.
const lever = (x: number): Opening => ({
  hinge: { at: [x, driveHeight + 29, driveFace + 1], axis: [1, 0, 0] },
  angle: -78,
  angleFrom: null,
  sound: "lid",
});
export const EARLY_OPENINGS: Record<string, Record<string, Opening>> = {
  "ibm-5150": { "lever-a": lever(driveCentres[0]), "lever-b": lever(driveCentres[1]) },
  "ibm-5150-keyboard": {
    feet: { hinge: { at: [0, 4, -82], axis: [1, 0, 0] }, angle: -82, angleFrom: null, sound: "lid" },
  },
  "ibm-5151": {
    contrast: { hinge: { at: [143, 109, 154], axis: [0, 0, 1] }, angle: -260, angleFrom: null, sound: "wheel" },
    brightness: { hinge: { at: [143, 81, 159], axis: [0, 0, 1] }, angle: -260, angleFrom: null, sound: "wheel" },
  },
};
const typing: Pressing = {
  sound: "click-key",
  typed: {
    ShiftLeft: "shift",
    ShiftRight: "shift-right",
    ControlLeft: "control",
    ControlRight: "control",
    AltLeft: "alt",
    AltRight: "alt",
    Enter: "return",
    NumpadEnter: "return",
    PrintScreen: "print-screen",
    NumpadMultiply: "print-screen",
    NumpadAdd: "numpad-add",
    ArrowUp: "numpad8",
    ArrowLeft: "numpad4",
    ArrowRight: "numpad6",
    ArrowDown: "numpad2",
    Home: "numpad7",
    PageUp: "numpad9",
    End: "numpad1",
    PageDown: "numpad3",
    Insert: "numpad0",
    Delete: "numpad-decimal",
  },
};
export const EARLY_PRESSINGS: Record<string, Pressing> = {
  "ibm-5150": typing,
  "ibm-5150-keyboard": typing,
};
