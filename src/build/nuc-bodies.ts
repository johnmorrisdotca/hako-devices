// The table of the NUC line's bodies: one row per body, read by its mesh (nuc.ts) and its drawing (draw/nuc.ts). Sizes are the published ones in millimetres, width by depth by height; where
// a socket sits was read from photographs of the real thing and placed by hand. A row names what a body has, never how it looks on anyone's page. No word on any of it.
import { NUC_BOARDS_AND_LAPTOPS } from "./nuc/boards-laptops.ts";
import { NUC_BODIES_2013 } from "./nuc/canyons-2013.ts";
import { NUC_BODIES_2017 } from "./nuc/canyons-2017.ts";
import { NUC_BODIES_2020 } from "./nuc/canyons-2020.ts";
import { NUC_BODIES_2022 } from "./nuc/canyons-2022.ts";
import { NUC_ELEMENTS } from "./nuc/elements.ts";
import type { NucBody } from "./nuc/types.ts";

export { SOCKET_SIZE } from "./nuc/types.ts";
export type { BladeBody, BoardBody, CardBody, FaceId, Faces, LaptopBody, NucBody, NucBox, Plate, Socket, SocketKind, Vent } from "./nuc/types.ts";

export const NUC_BODIES: Readonly<Record<string, NucBody>> = {
  ...NUC_BODIES_2013,
  ...NUC_BODIES_2017,
  ...NUC_ELEMENTS,
  ...NUC_BODIES_2020,
  ...NUC_BODIES_2022,
  ...NUC_BOARDS_AND_LAPTOPS,
};
