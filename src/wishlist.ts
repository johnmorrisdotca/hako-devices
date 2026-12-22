// The list of machines and their kind tags. Those with no mesh yet show under one "Coming soon" picture; a real machine a built mesh
// covers shows that mesh. The rows are in wishlist.data.ts, written by `pnpm wishlist`.
import type { MachineTagId } from "./machine-tags.ts";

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
