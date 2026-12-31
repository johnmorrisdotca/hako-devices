// The projectors, the machines of a hall, a laundry and an office, and the invented holograms, by their keys.
import type { Making } from "../doors.ts";
import { hologramTable, palmHologram } from "./holograms.ts";
import { arcadeCabinet, washer, waterCooler } from "./home-machines.ts";
import { cinemaProjector, filmProjector, overheadProjector, pocketProjector, slideProjector } from "./projectors.ts";

export const HOME: Readonly<Record<string, Making>> = {
  "home-cinema-projector": cinemaProjector,
  "film-projector-16mm": filmProjector,
  "slide-projector": slideProjector,
  "overhead-projector": overheadProjector,
  "pocket-projector": pocketProjector,
  "arcade-cabinet": arcadeCabinet,
  "coin-laundry-washer": washer,
  "water-cooler": waterCooler,
  "palm-hologram-projector": palmHologram,
  "hologram-table": hologramTable,
};
