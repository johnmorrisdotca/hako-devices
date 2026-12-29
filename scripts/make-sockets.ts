import { writeFileSync } from "node:fs";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { buildDevice } from "../src/build/index.ts";
import { socketRows } from "../src/build/placing.ts";
import { DEVICES } from "../src/catalogue.ts";

const round = (mm: number) => Math.round(mm * 10) / 10;

export function socketText(): string {
  const lines = [
    'import type { SocketRow } from "./socket-places.ts";',
    "",
    "export const SOCKETS: Readonly<Record<string, readonly SocketRow[]>> = {",
  ];
  for (const { key } of DEVICES) {
    const rows = socketRows(buildDevice(key).model).map(([kind, ...values]) => [kind, ...(values as number[]).map(round)]);
    if (rows.length) lines.push(`  ${JSON.stringify(key)}: ${JSON.stringify(rows)},`);
  }
  return [...lines, "};", ""].join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(new URL("../src/sockets.data.ts", import.meta.url), socketText());
}
