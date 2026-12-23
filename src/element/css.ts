// The element's styles, adopted once for every instance.
export const CSS = `
:host { display: block; position: relative; color: inherit; }
:host([hidden]) { display: none; }
.frame { position: relative; margin: 0; }
.picture { position: relative; width: 100%; aspect-ratio: 320 / 220; margin: 0; }
.drawing, .drawing svg, img.drawing { display: block; width: 100%; height: 100%; }
.drawing, .canvas { transition: opacity var(--hako-fade, 1500ms) ease-in-out, transform var(--hako-fade, 1500ms) ease-in-out, filter var(--hako-fade, 1500ms) ease-in-out; }
:host([data-driven]) .picture { overflow: hidden; }
:host([data-driven]) .drawing { transition: opacity var(--hako-fade, 1500ms) ease-in-out, filter var(--hako-fade, 1500ms) ease-in-out; }
.stage { position: absolute; inset: 0; }
.canvas { display: block; width: 100%; height: 100%; opacity: 0; transform: scale(0.97); filter: blur(3px); cursor: grab; border-radius: inherit; }
.canvas:active { cursor: grabbing; }
.canvas:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
.picture[data-view="3d"] .drawing { opacity: 0; transform: scale(1.03); filter: blur(2px); }
.picture[data-view="3d"] .canvas { opacity: 1; transform: none; filter: none; }
.picture[data-flipped] .drawing { rotate: 180deg; }
.tilt { position: absolute; right: 0.5rem; bottom: 0.5rem; min-height: 2rem; padding: 0.25rem 0.75rem; border: 1px solid currentColor; border-radius: 1rem; background: transparent; color: inherit; font: inherit; font-size: 0.8rem; cursor: pointer; }
:host([scale="real"]) { display: inline-block; vertical-align: bottom; }
:host([scale="real"]) .picture { position: absolute; aspect-ratio: auto; }
.drawing svg { overflow: visible; }
.ruler { display: block; margin-top: 0.5rem; overflow: visible; color: inherit; }
.ruler line { stroke: currentColor; stroke-width: 1; vector-effect: non-scaling-stroke; opacity: 0.7; }
.ruler text { fill: currentColor; font: 11px system-ui, sans-serif; opacity: 0.8; }
@media (prefers-reduced-motion: reduce) {
  .drawing, .canvas { transform: none !important; filter: none !important; transition: opacity var(--hako-fade, 400ms) ease; }
}
:where(button,select,summary,label,input[type=range],input[type=checkbox],input[type=radio],[role=button],[role=tab]){-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
`;

let sheet: CSSStyleSheet | null = null;
export function adopt(root: ShadowRoot, css: string): void {
  try {
    if (!sheet) {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(css);
    }
    root.adoptedStyleSheets = [sheet];
  } catch {
    const style = document.createElement("style");
    style.textContent = css;
    root.appendChild(style);
  }
}
