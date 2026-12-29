// The trays of the DiskStation boxes, which slide out to the front, the cover that comes off before them, and the keys. How far each goes is judged from the maker's pictures.
import type { Opening, Pressing } from "./moving.ts";
import { NAS_ROWS } from "./nas-rows.ts";
import { QNAP_ROWS } from "./qnap-rows.ts";

export const NAS_OPENINGS: Record<string, Record<string, Opening>> = Object.fromEntries(
  [...NAS_ROWS, ...QNAP_ROWS].filter((row) => row.trays).map((row) => {
    const [w, d] = row.size;
    const cover = row.style === "cover";
    const slide = (travel: readonly [number, number, number]): Opening => ({ hinge: { at: [0, 0, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [...travel], sound: "lid" });
    const trays = (row.trays ?? []).map((_, i) => [`tray-${i + 1}`, { ...slide([0, 0, Math.round(d * 0.5)]), ...(cover ? { after: "cover" } : {}) }] as const);
    return [row.key, Object.fromEntries([...(cover ? [["cover", slide([-Math.round(w * 1.05), 0, 8])] as const] : []), ...trays])];
  }),
);
export const NAS_PRESSINGS: Record<string, Pressing> = Object.fromEntries([...NAS_ROWS, ...QNAP_ROWS].map((row) => [row.key, { sound: "click-key" }]));
