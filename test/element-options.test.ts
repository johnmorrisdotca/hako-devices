import assert from "node:assert/strict";
import { afterEach, test, vi } from "vitest";
import { deviceByKey } from "../src/index.ts";
import { descriptionOf, drawingStyleOf, keyNameOf, languageOf, spinOf } from "../src/element/attributes.ts";

const elementWith = (attributes: Record<string, string>) => ({ getAttribute: (name: string) => attributes[name] ?? null }) as Element;

test("the element prefers the dedicated key and drawing style and still reads the older attributes", () => {
  const old = elementWith({ device: "pi4", style: "thick" });
  const current = elementWith({ key: "pi5", device: "pi4", "drawing-style": "thin", style: "thick" });
  assert.equal(keyNameOf(old), "pi4");
  assert.equal(keyNameOf(current), "pi5");
  assert.equal(drawingStyleOf(old), "thick");
  assert.equal(drawingStyleOf(current), "thin");
  assert.equal(drawingStyleOf(elementWith({ "drawing-style": "unknown", style: "thick" })), "thick");
  assert.equal(drawingStyleOf(elementWith({ style: "width: 12px" })), "thin");
});

test("the element reads named speeds and numeric seconds and defaults on invalid input", () => {
  assert.deepEqual(spinOf(elementWith({})), { seconds: 180, way: "cw" });
  assert.deepEqual(spinOf(elementWith({ spin: "fast", way: "ccw" })), { seconds: 20, way: "ccw" });
  assert.deepEqual(spinOf(elementWith({ spin: "off", way: "ccw" })), { seconds: 0, way: "ccw" });
  assert.deepEqual(spinOf(elementWith({ spin: "8.5", way: "unknown" })), { seconds: 8.5, way: "cw" });
  assert.equal(spinOf(elementWith({ spin: "-1" })).seconds, 0);
  assert.equal(spinOf(elementWith({ spin: "invalid" })).seconds, 180);
});

test("a description property wins over JSON, and the print attribute applies without changing the input", () => {
  const element = elementWith({ key: "pi-zero", build: '{"board":"pi4"}', print: "Front" });
  const property = Object.freeze({ board: "pi5" } as const);
  assert.deepEqual(descriptionOf(element, property), { board: "pi5", print: "Front" });
  assert.deepEqual(descriptionOf(element, null), { board: "pi4", print: "Front" });
  assert.deepEqual(property, { board: "pi5" });
  assert.deepEqual(descriptionOf(elementWith({ build: '{"board":"pi4"}' }), null), { board: "pi4" });
  assert.deepEqual(descriptionOf(elementWith({ device: "pi4", print: "Front" }), null), { ...deviceByKey("pi4")?.parts, print: "Front" });
  assert.equal(descriptionOf(elementWith({ build: "invalid JSON" }), null), null);
  assert.equal(descriptionOf(elementWith({ device: "pi4" }), null), null);
});

test("the nearest language takes precedence over the document language", () => {
  const document = { documentElement: { lang: "ja" } };
  const insideEnglish = { closest: () => elementWith({ lang: "en-GB" }), ownerDocument: document };
  const insideJapanese = { closest: () => null, ownerDocument: document };
  assert.equal(languageOf(insideEnglish as unknown as Element), "en");
  assert.equal(languageOf(insideJapanese as unknown as Element), "ja");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

test("drawing mode and data-saving settings do not even probe for WebGL", async () => {
  const { whyNot } = await import("../src/element/support.ts");
  const createElement = vi.fn();
  vi.stubGlobal("document", { createElement });
  vi.stubGlobal("navigator", { connection: { saveData: true } });
  assert.equal(whyNot("drawing"), "off");
  assert.equal(whyNot("auto"), "reduced-data");
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query === "(prefers-reduced-data: reduce)" }));
  assert.equal(whyNot("auto"), "reduced-data");
  assert.equal(createElement.mock.calls.length, 0);
});

test("the capability check tries WebGL 1 after WebGL 2, frees the probe and caches the result", async () => {
  const { whyNot } = await import("../src/element/support.ts");
  const loseContext = vi.fn();
  const getExtension = vi.fn((_name: string) => ({ loseContext }));
  const getContext = vi.fn((kind: string) => kind === "webgl" ? { getExtension } : null);
  vi.stubGlobal("document", { createElement: () => ({ getContext }) });
  vi.stubGlobal("navigator", {});
  assert.equal(whyNot("auto"), "");
  assert.equal(whyNot("auto"), "");
  assert.deepEqual(getContext.mock.calls, [["webgl2"], ["webgl"]]);
  assert.deepEqual(getExtension.mock.calls, [["WEBGL_lose_context"]]);
  assert.equal(loseContext.mock.calls.length, 1);
});

test("a browser that throws during the probe keeps the drawing", async () => {
  const { whyNot } = await import("../src/element/support.ts");
  const createElement = vi.fn(() => { throw new Error("canvas unavailable"); });
  vi.stubGlobal("document", { createElement });
  vi.stubGlobal("navigator", {});
  assert.equal(whyNot("auto"), "no-webgl");
  assert.equal(whyNot("auto"), "no-webgl");
  assert.equal(createElement.mock.calls.length, 1);
});
