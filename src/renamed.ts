// Device keys that were renamed, and the types of revisions.json. A device key is permanent: it is never removed, and never renamed so that it stops working.

/**
 * The devices that were renamed, each old key with the key it became. An old key keeps working: `deviceByKey`, `findMachine`, `buildDevice`, `<hako-device>` and `embed` find the new device by it,
 * and the files `assets/<old>.svg` and `assets/<old>.glb` (and its other styles) are written beside the new ones. These are not `aliases`, which are search names. Empty until a device is renamed.
 *
 * @example
 * ```ts
 * import { RENAMED_IDS } from "@johnmorrisdotca/hako-devices";
 *
 * const saved = "a-key-you-stored";
 * console.log(RENAMED_IDS[saved] ?? saved); // the device's key now, however it was named when you stored it
 * ```
 */
export const RENAMED_IDS: Readonly<Record<string, string>> = {};

/**
 * One drawing of a device or part, as `revisions.json` lists it.
 *
 * @example
 * ```ts
 * import type { DeviceRevision } from "@johnmorrisdotca/hako-devices";
 *
 * const first: DeviceRevision = { revision: 1, version: "1.0.0", hash: "0123456789abcdef" };
 * console.log(first.version);
 * ```
 */
export interface DeviceRevision {
  /** 1 for the first drawing, then 2, 3 and on. */
  revision: number;
  /** The package version this drawing first shipped in. */
  version: string;
  /** A fingerprint of the device's drawings (the first 16 hex digits of the SHA-256 of its SVG in every style, and the small one a client has): it changes when a drawing does, and for nothing else. */
  hash: string;
}

/**
 * The file `@johnmorrisdotca/hako-devices/revisions.json`: for every device, and for every part under `parts/<id>`, the revision it is at now, the version that revision first shipped in,
 * and every revision it has had. A release that redraws a device adds a revision, and the changelog names the device.
 *
 * @example
 * ```ts
 * import type { RevisionsFile } from "@johnmorrisdotca/hako-devices";
 *
 * const file: RevisionsFile = { version: "1.0.0", devices: { pi4: { revision: 1, revisedIn: "0.1.0", history: [{ revision: 1, version: "0.1.0", hash: "0123456789abcdef" }] } } };
 * console.log(file.devices.pi4.revision);
 * ```
 */
export interface RevisionsFile {
  /** The package version the file belongs to. */
  version: string;
  devices: Record<string, { revision: number; revisedIn: string; history: DeviceRevision[] }>;
}
