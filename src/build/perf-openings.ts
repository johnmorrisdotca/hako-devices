import { eachOfMark, type Mark } from "./desk.ts";
import type { Opening } from "./macs.ts";

/** The places of the sockets that lie in a perforated field, from its middle: the field is left open there. */
export function openings(field: Mark, sockets: readonly Mark[]): Opening[] {
  const found: Opening[] = [];
  for (const socket of sockets) {
    if (socket.face !== field.face || socket.at !== field.at || socket.frame !== field.frame) continue;
    eachOfMark(socket, (x, y) => {
      if (Math.abs(x - field.x) < (field.w - socket.w) / 2 && Math.abs(y - field.y) < (field.h - socket.h) / 2) found.push([x - field.x, y - field.y, socket.w, socket.h]);
    });
  }
  return found;
}
