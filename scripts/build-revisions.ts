// Counts each device's and part's revision from the fingerprint of its drawings, and keeps scripts/revisions.json. Run it with `pnpm revisions`, and then `pnpm machines`.
// At a release, after the version is bumped and the CHANGELOG's Unreleased is moved, `pnpm revisions --release` stamps the revisions marked `next` with package.json's version.
import { readFileSync } from "node:fs";

import { RENAMED_IDS } from "../src/renamed.ts";
import { drawingHashes } from "./revision-drawings.ts";
import { readLedger, updateLedger, writeLedger } from "./revisions.mjs";

const release = process.argv.includes("--release");
const version = (JSON.parse(readFileSync("package.json", "utf8")) as { version: string }).version;
const ledger = updateLedger(readLedger(), drawingHashes(), { renamed: { ...RENAMED_IDS }, release, version });
writeLedger(ledger);
console.log(`${Object.keys(ledger).length} devices and parts: ${Object.values(ledger).filter((entries) => entries.some((one) => one.version === "next")).length} waiting for a release`);
