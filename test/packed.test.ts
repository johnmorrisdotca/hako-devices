import { describe, expect, it } from "vitest";
import { packed } from "../src/draw/packed.ts";

describe("a drawing in fewer bytes", () => {
  it("writes each path in steps from the point before", () => {
    expect(packed(['<path d="M10 10L12.5 10L12.5 9.6L10 9.6Z" fill="#111" stroke="#222"/>'])).toEqual(['<path d="m10 9.6 2.5 0 0 .4-2.5 0z" fill="#111" stroke="#222"/>']);
    expect(packed(['<path d="M1 2l3 4 .5-1z" fill="none" stroke="#222"/>'])).toEqual(['<path d="m4.5 5-.5 1-3-4z" fill="none" stroke="#222"/>']);
  });
  it("joins neighbours that look the same, but never two outlined fills, whose lines would show through", () => {
    const square = (x: number, look: string) => `<path d="M${x} 0L${x + 1} 0L${x + 1} 1L${x} 1Z" ${look}/>`;
    expect(packed([square(0, 'fill="#111"'), square(3, 'fill="#111"')])).toEqual(['<path d="m0 0 1 0 0 1-1 0zm3 0 1 0 0 1-1 0z" fill="#111"/>']);
    expect(packed([square(0, 'fill="#111" stroke="#222"'), square(3, 'fill="#111" stroke="#222"')])).toHaveLength(2);
  });
  it("leaves everything else as it is and drops a path with nothing in it", () => {
    expect(packed(['<circle cx="1" cy="2" r="3"/><path d="" fill="none"/>'])).toEqual(['<circle cx="1" cy="2" r="3"/>']);
  });
});
