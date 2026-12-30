// CI runs the tests in groups, side by side. `node scripts/test-group.ts <group>` runs one group and leaves a report that
// `vitest --merge-reports --coverage` puts together with the others. The last group is every file the others do not name,
// so a new test file is run without being listed here.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const NAMED: Readonly<Record<string, readonly string[]>> = {
  "fit-a": ["test/places-fit-1.test.ts", "test/places-fit-2.test.ts"],
  "fit-b": ["test/places-fit-3.test.ts", "test/places-resting.test.ts"],
  bytes: ["test/build-bytes-1.test.ts", "test/build-bytes-2.test.ts"],
  catalogue: ["test/build-sizes.test.ts", "test/legal.test.ts"],
};
const REST = "rest";

const group = process.argv[2] ?? "";
if (group !== REST && !(group in NAMED)) throw new Error(`Name a group: ${[...Object.keys(NAMED), REST].join(", ")}`);
const named = Object.values(NAMED).flat();
const missing = named.filter((file) => !existsSync(file));
if (missing.length) throw new Error(`No such test file: ${missing.join(", ")}`);
const which = group === REST ? named.flatMap((file) => ["--exclude", file]) : [...NAMED[group]];
// The coverage floors are for the whole run: they are held when the reports are put together.
const floors = ["lines", "branches", "functions", "statements"].map((one) => `--coverage.thresholds.${one}=0`);
const run = spawnSync("pnpm", ["exec", "vitest", "run", ...which, "--coverage", ...floors, "--reporter=verbose", "--reporter=blob", `--outputFile.blob=.vitest-reports/${group}.json`], { stdio: "inherit" });
process.exit(run.status ?? 1);
