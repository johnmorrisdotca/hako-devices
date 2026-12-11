// The list of machines: names only. Those with no mesh yet show under one "Coming soon" picture; a real machine a built mesh
// covers shows that mesh. The rows are in wishlist.data.ts, written by `pnpm wishlist`.
export interface PlannedDevice {
  key: string;
  name: string;
  family: string;
  /** Which shelf of the gallery it sits on: `SHELVES`. */
  shelf: string;
  maker: string;
  status: "planned";
}

export interface CoveredDevice {
  key: string;
  name: string;
  family: string;
  shelf: string;
  maker: string;
  /** The catalogue key of the mesh that draws it. */
  mesh: string;
  status: "built";
}

export { COVERED, PLANNED } from "./wishlist.data.ts";
