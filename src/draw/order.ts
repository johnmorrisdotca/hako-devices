// The order the shapes of a line drawing are painted in.
export interface Item {
  layer: number;
  depth: number;
  svg: string;
}

/** What is painted first comes first: the lower layer, and the farther of one layer. */
export const sorted = (items: readonly Item[]): string[] => [...items].sort((a, c) => a.layer - c.layer || c.depth - a.depth).map((item) => item.svg);
