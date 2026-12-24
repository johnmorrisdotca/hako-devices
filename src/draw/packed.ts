// The same drawing in fewer bytes, for a machine with very many keys: every path written in steps from the point before, and neighbours that look the same joined in one path. Nothing moves and nothing is left out.
type Run = { points: [number, number][]; closed: boolean };

/** A path's runs in tenths of a pixel, from the commands a drawing writes: M, L, l and z. */
function runsOf(d: string): Run[] {
  const runs: Run[] = [];
  let x = 0;
  let y = 0;
  for (const [, command, rest] of d.matchAll(/([MLlZz])([^MLlZz]*)/g)) {
    if (command === "Z" || command === "z") {
      runs[runs.length - 1].closed = true;
      continue;
    }
    if (command === "M") runs.push({ points: [], closed: false });
    const numbers = [...rest.matchAll(/-?(?:\d+\.?\d*|\.\d+)/g)].map(([text]) => Math.round(Number(text) * 10));
    for (let i = 0; i < numbers.length; i += 2) {
      x = numbers[i] + (command === "l" ? x : 0);
      y = numbers[i + 1] + (command === "l" ? y : 0);
      runs[runs.length - 1].points.push([x, y]);
    }
  }
  return runs;
}

const areaOf = (points: Run["points"]) => points.reduce((sum, [x, y], i) => sum + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0);

function written(runs: readonly Run[]): string {
  let x = 0;
  let y = 0;
  let d = "";
  for (const run of runs) {
    // a closed shape goes round one way, so that two joined in one path never cut a hole in each other
    const round = run.closed && areaOf(run.points) < 0 ? [...run.points].reverse() : run.points;
    const points = run.closed ? round.filter(([a, b], i) => i === 0 || a !== round[i - 1][0] || b !== round[i - 1][1]) : round;
    d += "m";
    points.forEach(([a, b], i) => {
      for (const [k, step] of [a - x, b - y].entries()) {
        const text = `${step / 10}`.replace(/^(-?)0\./, "$1.");
        d += (i > 0 || k > 0) && !text.startsWith("-") ? ` ${text}` : text;
      }
      [x, y] = [a, b];
    });
    if (run.closed) {
      d += "z";
      [x, y] = points[0];
    }
  }
  return d;
}

/** A drawing's pieces, each a line of markup, in fewer bytes. */
export function packed(items: readonly string[]): string[] {
  const out: { runs: Run[] | null; look: string }[] = [];
  for (const markup of items.join("").match(/<[^>]*>[^<]*/g) ?? []) {
    const [, d, look] = /^<path d="([MLlZz\d.\s-]*)" ([^>]*)\/>$/.exec(markup) ?? [];
    if (d === undefined) {
      out.push({ runs: null, look: markup });
      continue;
    }
    const runs = runsOf(d);
    if (runs.length === 0) continue;
    const last = out[out.length - 1];
    if (last?.runs && last.look === look && (look.startsWith('fill="none"') || !look.includes("stroke="))) last.runs.push(...runs);
    else out.push({ runs, look });
  }
  return out.map(({ runs, look }) => (runs ? `<path d="${written(runs)}" ${look}/>` : look));
}

/** A closed shape as short as it can be written: the first point, then each step from the one before, a tenth of a pixel fine. */
export function tight(pts: readonly (readonly [number, number])[]): string {
  let x = Math.round(pts[0][0] * 10);
  let y = Math.round(pts[0][1] * 10);
  let d = `M${x / 10} ${y / 10}l`;
  for (let i = 1; i < pts.length; i++) {
    const nx = Math.round(pts[i][0] * 10);
    const ny = Math.round(pts[i][1] * 10);
    const dx = `${(nx - x) / 10}`.replace(/^(-?)0\./, "$1.");
    const dy = `${(ny - y) / 10}`.replace(/^(-?)0\./, "$1.");
    d += `${i > 1 && !dx.startsWith("-") ? " " : ""}${dx}${dy.startsWith("-") ? "" : " "}${dy}`;
    x = nx;
    y = ny;
  }
  return `${d}z`;
}
