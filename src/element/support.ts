// What this browser can do and what the page asks for, read before a 3D view is made.
export const HTMLBase: typeof HTMLElement = typeof HTMLElement === "undefined" ? (class {} as unknown as typeof HTMLElement) : HTMLElement;

export const media = (query: string): boolean => typeof matchMedia === "function" && matchMedia(query).matches;

let webgl: boolean | null = null;
/** Whether this browser draws WebGL at all, asked once per page on a canvas that is let go at once. */
function webglWorks(): boolean {
  if (webgl !== null) return webgl;
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    webgl = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webgl = false;
  }
  return webgl;
}

/** Why the 3D view is not shown, or "" when it may be. */
export function whyNot(mode: string): string {
  if (mode === "drawing") return "off";
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData || media("(prefers-reduced-data: reduce)")) return "reduced-data";
  if (!webglWorks()) return "no-webgl";
  return "";
}
