import type { Solid } from "../solid.ts";

// Leave a box open where its neighbour already supplies the face.
// BoxGeometry has one group for each side, in + then - order on each axis.
const sides = ["+x","-x","+y","-y","+z","-z"] as const;
export function seatedBox(part: Solid, ...covered: (typeof sides)[number][]): Solid {
  const { mesh } = part;
  const index = mesh.index;
  if (!index) {
    // A rounded bar has unindexed bevels. Keep those and open only the flat contact patch.
    const pos = mesh.getAttribute("position");
    mesh.computeBoundingBox();
    const bounds = mesh.boundingBox;
    if (!bounds) throw new Error("Missing fitting bounds");
    const keep: number[] = [];
    for (let i=0; i<pos.count; i+=3) {
      const face = covered.some(side => {
        const axis = "xyz".indexOf(side[1]);
        const edge = (side[0] === "+" ? bounds.max : bounds.min).getComponent(axis);
        return [i,i+1,i+2].every(j => pos.getComponent(j,axis) === edge);
      });
      if (!face) keep.push(i,i+1,i+2);
    }
    mesh.clearGroups();
    mesh.setIndex(keep);
    return part;
  }
  if (mesh.groups.length !== sides.length) throw new Error("Expected a rectangular fitting");
  const keep: number[] = [];
  for (const [i, {start,count}] of mesh.groups.entries()) {
    if (!covered.includes(sides[i])) keep.push(...index.array.slice(start,start+count));
  }
  mesh.clearGroups();
  mesh.setIndex(keep);
  return part;
}

// Leave the end against the panel open, keeping the other end capped.
export function seatedRod(part: Solid, end: "top" | "bottom" = "bottom"): Solid {
  const {mesh} = part;
  const index = mesh.index;
  const cap = mesh.groups[end === "top" ? 1 : 2];
  if (!index || !cap) throw new Error("Expected a capped cylinder");
  const keep = Array.from(index.array);
  keep.splice(cap.start,cap.count);
  mesh.setIndex(keep);
  mesh.clearGroups();
  return part;
}
