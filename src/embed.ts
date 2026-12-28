// `embedCode`: the text to put a device in a page, in each of the five ways: the custom element, an iframe of `embed.html`, a JavaScript module, and the SVG itself or a data address.
// This entry imports the builder, so it needs three.js. The root entry does not.
import { deviceByKey } from "./catalogue.ts";
import { build, buildPart } from "./build/index.ts";
import type { Description } from "./fit.ts";
import { COMING_SOON_SVG } from "./placeholder.ts";
import { cleanStyle } from "./styles.ts";
import { attributesFromOptions, deviceToParams, type DeviceOptions } from "./attrs.ts";

/**
 * The ways `embedCode` can write a device.
 *
 * @example
 * ```ts
 * import { EMBED_KINDS } from "@johnmorrisdotca/hako-devices/embed";
 * console.log(EMBED_KINDS.join()); // element,iframe,module,svg,data
 * ```
 */
export const EMBED_KINDS = ["element", "iframe", "module", "svg", "data"] as const;
/**
 * One way to put a device in a page.
 *
 * @example
 * ```ts
 * import type { EmbedKind } from "@johnmorrisdotca/hako-devices/embed";
 * const kind: EmbedKind = "iframe";
 * console.log(kind); // iframe
 * ```
 */
export type EmbedKind = (typeof EMBED_KINDS)[number];

/**
 * Where the code from `embedCode` loads things from.
 *
 * @example
 * ```ts
 * import { embedCode, type EmbedSettings } from "@johnmorrisdotca/hako-devices/embed";
 * const settings: EmbedSettings = { site: "https://example.com/hako/" };
 * console.log(embedCode({ key: "pi4" }, "iframe", settings).includes("https://example.com/hako/embed.html")); // true
 * ```
 */
export interface EmbedSettings {
  /** The address of the published demo, where `embed.html` is. */
  site?: string;
  /** The CDN or package path the element is loaded from. */
  cdn?: string;
}

/**
 * The published demo, where `embed.html` is. The default `site` of `embedCode`.
 *
 * @example
 * ```ts
 * import { SITE } from "@johnmorrisdotca/hako-devices/embed";
 * console.log(SITE); // https://johnmorrisdotca.github.io/hako-devices/
 * ```
 */
export const SITE = "https://johnmorrisdotca.github.io/hako-devices/";
/**
 * The package on jsDelivr, at the newest 1.x release. The default `cdn` of `embedCode`.
 *
 * @example
 * ```ts
 * import { CDN } from "@johnmorrisdotca/hako-devices/embed";
 * console.log(CDN); // https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hako-devices@1
 * ```
 */
export const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hako-devices@1";

const esc = (value: string): string => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export { attributesFromOptions, deviceFromParams, deviceToParams, optionsFromAttributes } from "./attrs.ts";
export type { DeviceOptions } from "./attrs.ts";

function descriptionOf(options: DeviceOptions): Description | null {
  if (options.build) {
    try {
      const parsed = JSON.parse(options.build) as Description;
      if (parsed && typeof parsed === "object") return options.print ? { ...parsed, print: options.print } : parsed;
    } catch {
      // not JSON: the named device, when there is one
    }
  }
  const entry = options.key ? deviceByKey(options.key) : undefined;
  if (!entry) return null;
  return options.print ? { ...entry.parts, print: options.print } : entry.parts;
}

function drawingOf(options: DeviceOptions): string {
  const style = cleanStyle(options.drawingStyle);
  try {
    if (options.part) return buildPart(options.part).svg(style);
    const description = descriptionOf(options);
    if (!description) return COMING_SOON_SVG;
    return build(description).svg(style);
  } catch {
    return COMING_SOON_SVG;
  }
}

/**
 * The text of one embed. The `module` one imports the package; the `data` one is a `data:image/svg+xml` address for an `<img>`.
 *
 * @param options The device and its look.
 * @param kind Which of `EMBED_KINDS` to write.
 * @param settings Where the page loads from.
 * @returns The text to paste. For `"svg"` and `"data"`, a key with no built device of its own gives the "Coming soon" picture.
 * @example
 * ```ts
 * import { embedCode } from "@johnmorrisdotca/hako-devices/embed";
 * console.log(embedCode({ key: "pi4" }).includes("<hako-device")); // true
 * console.log(embedCode({ key: "pi4" }, "data").startsWith("data:image/svg+xml")); // true
 * ```
 */
export function embedCode(options: DeviceOptions, kind: EmbedKind = "element", settings: EmbedSettings = {}): string {
  const site = settings.site ?? SITE;
  const cdn = settings.cdn ?? CDN;
  if (kind === "svg") return drawingOf(options);
  if (kind === "data") return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(drawingOf(options))}`;
  if (kind === "iframe") {
    const query = deviceToParams(options).toString();
    const src = `${site}embed.html${query === "" ? "" : `?${query}`}`;
    return `<iframe\n  src="${esc(src)}"\n  title="${esc(options.label ?? "Device")}"\n  loading="lazy"\n  style="width:100%;max-width:480px;aspect-ratio:320 / 220;border:0"\n></iframe>`;
  }
  if (kind === "module") {
    const style = cleanStyle(options.drawingStyle);
    if (options.part) {
      return `import { buildPart } from "${cdn}/dist/build/index.js";\n// or, from npm: import { buildPart } from "@johnmorrisdotca/hako-devices/build";\n\ndocument.querySelector("#device").innerHTML = buildPart(${JSON.stringify(options.part)}).svg(${JSON.stringify(style)});`;
    }
    const description = descriptionOf(options);
    const call = description ? `build(${JSON.stringify(description, null, 2)}).svg(${JSON.stringify(style)})` : `buildDevice(${JSON.stringify(options.key ?? "")}).svg(${JSON.stringify(style)})`;
    const named = description ? "build" : "buildDevice";
    return `import { ${named} } from "${cdn}/dist/build/index.js";\n// or, from npm: import { ${named} } from "@johnmorrisdotca/hako-devices/build";\n\ndocument.querySelector("#device").innerHTML = ${call};`;
  }
  const attrs = Object.entries(attributesFromOptions(options)).map(([name, value]) => (value === "" ? name : `${name}="${esc(value)}"`));
  return `<script type="module" src="${cdn}/dist/element.js"></script>\n\n<hako-device${attrs.length === 0 ? "" : `\n  ${attrs.join("\n  ")}`}\n></hako-device>`;
}
