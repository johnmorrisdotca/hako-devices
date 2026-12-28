// The label of a cartridge, a disc or a card, which a reader can have with our own picture on it, plain, or left off. It is a part of its own, lying in the recess that the body has for it.
import type { DeviceState } from "../moving.ts";
import type { Material } from "./kit.ts";
import type { Gadget, Solid } from "./solid.ts";

/** A label's pieces: with its picture, and plain. The words of the caller's own go on the print face called "sticker". */
export interface Label {
  art: readonly Solid[];
  plain: readonly Solid[];
}

/** The inks a second label in one picture takes, where the first has the same ink in another colour. */
export const SPARE_INKS = Array.from({ length: 16 }, (_, k) => `ink-spare-${k + 1}` as Material);

/** A device with its label on it, as the state asks: with its picture when nothing is said. A device that has none is itself. */
export function stuck(gadget: Gadget, state: DeviceState | undefined): Gadget {
  const { sticker, ...bare } = gadget;
  if (!sticker) return gadget;
  if (state?.sticker === "none") return { ...bare, prints: gadget.prints?.filter((print) => print.id !== "sticker") };
  const pieces = state?.sticker === "plain" ? sticker.plain.map((piece) => ({ ...piece, colour: state.stickerColour })) : sticker.art;
  return { ...bare, pieces: [...gadget.pieces, ...pieces.map((piece) => ({ ...piece, sticker: true }))] };
}
