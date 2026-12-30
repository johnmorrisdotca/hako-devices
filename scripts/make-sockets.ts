import { writeFileSync } from "node:fs";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { buildDevice } from "../src/build/index.ts";
import { socketRows } from "../src/build/placing.ts";
import { DEVICES } from "../src/catalogue.ts";

const round = (mm: number) => Math.round(mm * 10) / 10;

export const SOCKET_HEAD: readonly string[] = [
  'import type { SocketRow } from "./socket-places.ts";',
  "",
  "export const SOCKETS: Readonly<Record<string, readonly SocketRow[]>> = {",
];

/** A device's line in the table, or null when it has no socket. */
export function socketLine(key: string): string | null {
  const rows = socketRows(buildDevice(key).model).map(([kind, ...values]) => [kind, ...(values as number[]).map(round)]);
  return rows.length ? `  ${JSON.stringify(key)}: ${JSON.stringify(rows)},` : null;
}

export function socketText(): string {
  const lines = DEVICES.map(({ key }) => socketLine(key)).filter((line) => line !== null);
  return [...SOCKET_HEAD, ...lines, "};", ""].join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(new URL("../src/sockets.data.ts", import.meta.url), socketText());
}
