// The list of machines and their kind tags. Those with no mesh yet show under one "Coming soon" picture; a real machine a built mesh
// covers shows that mesh. The rows are in wishlist.data.ts, written by `pnpm wishlist`.
import type { MachineTagId } from "./machine-tags.ts";

/**
 * A machine on the list that has no mesh yet.
 *
 * @example
 * ```ts
 * import { PLANNED, type PlannedDevice } from "@johnmorrisdotca/hako-devices";
 * const first: PlannedDevice = PLANNED[0];
 * console.log(first.status); // planned
 * ```
 */
export interface PlannedDevice {
  key: string;
  name: string;
  family: string;
  /** Which shelf of the gallery it sits on: `SHELVES`. */
  shelf: string;
  maker: string;
  readonly tagIds: readonly MachineTagId[];
  status: "planned";
}

/**
 * A real machine that a built mesh draws. `mesh` is that device's key.
 *
 * @example
 * ```ts
 * import { COVERED, type CoveredDevice } from "@johnmorrisdotca/hako-devices";
 * const newton: CoveredDevice | undefined = COVERED.find((machine) => machine.key === "messagepad-2100");
 * console.log(newton?.mesh); // messagepad-2000
 * ```
 */
export interface CoveredDevice {
  key: string;
  name: string;
  family: string;
  shelf: string;
  maker: string;
  readonly tagIds: readonly MachineTagId[];
  /** The catalogue key of the mesh that draws it. */
  mesh: string;
  status: "built";
}

export { COVERED, PLANNED } from "./wishlist.data.ts";
