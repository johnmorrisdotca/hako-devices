# Agents: start here

<!--
Template: kazoku-ui templates/AGENTS.md. When adopting it, copy it to the repo root and fill in Facts. For updates, copy only the text above the marker from this source so package rules stay in sync.
-->

## Read first

- **Family rules.** Before work, fast-forward any spx-stats checkout with `git pull --ff-only` to get current policy. Read its `AGENTS.md` section on who may change what and [`docs/package-work.md`](https://github.com/spxis/spx-stats/blob/main/docs/package-work.md) for board, check, release and hand-off rules.
- **Repo rules.** Before work, read `CONTRIBUTING.md`, the README and Facts for this repo's commands, board, port block, checks, release path and hand-off project.

## Work

- **Board.** To keep work and counts on one board, use the board in Facts with title `<title prefix>: ...` and `--area <title prefix>`. In spx-stats `web/`, list with `pnpm task --board <board> list`, read the full ticket, then use `pnpm task --board <board> claim <id> <who>` with the full ID and the actor as one argument. Claim before work. File and report separate tickets for out-of-scope findings. Leave `done` to the coordinator.
- **Shared look and parts.** When building family pages, use kazoku-ui's header, single Menu, footer and styles so visitors find the same controls. File gaps in shared parts as `kazoku-ui:` tickets on the `kazoku-ui` board and fix them at the source to avoid local copies or workarounds. See kazoku-ui `docs/guides/family-look.md`.
- **Worktrees.** Start in a new worktree from `origin/main` with one agent per repo. Leave the main checkout and other agents' worktrees alone so parallel work stays isolated.
- **Ports.** Use only the block in Facts. Before binding a port, run `lsof -iTCP:<port> -sTCP:LISTEN`. Stop only your own process by PID. Do not use `pkill`, which can stop another session's server.
- **Commits.** Use the configured git identity and Conventional Commits with subjects up to 50 characters for consistent history. Keep AI attribution out and stage named paths only to keep each commit scoped.
- **Generated files.** When output needs changing, edit its source and rerun the generator so the next build keeps the change.
- **Demo and site choices.** Use rows (kind, family, model), tabs, a grid or search so the selection and its options fit on one screen. Do not stack or loop accordions or `<details>`. A single small options fold or a code fold beside its demo is fine.
- **Public work.** Keep private hosts, addresses, home paths, logins, tokens and keys out of files, commits and tickets because they can spread. Keep ticket work on its board and leave GitHub issues, pull requests, discussions and comments untouched.
- **Permission.** Use free operations only so spending stays with the owner. Get owner approval for a new package name, first publish, major version, deprecation or licence change because these affect users or publishing rights.
- **Marks.** Keep SPX, SPXN and SPXIS marks out of MIT packages so the licence cannot be mistaken for permission to use the marks.
- **Languages.** Write user-facing words in English and Japanese for both audiences. In reports and hand-offs put the English beside any Japanese. Use one language per docs page so each version reads on its own.

## Checks, release, hand-off

- **Tooling.** When creating or syncing a family repo, apply `templates/tooling/` from kazoku-ui. Use Biome for lint, `pnpm test:coverage` for Vitest and its four coverage thresholds, and `pnpm test:demo` for Playwright screenshots and axe checks. Coverage thresholds only rise. Keep the release-age and build-script settings in pnpm. See kazoku-ui `docs/agents-template.md` for the files and commands.
- **Package standard.** Before release, require the Pages demo, embed page, docs site in English and Japanese, family files and tested usage examples so people can try and use the package. Copy kazoku-ui's `templates/check-standard.mjs` unchanged to `scripts/` so `pnpm check` catches missing items. See kazoku-ui `docs/package-standard.md`.
- **WebGL.** For live WebGL, use `SOFTWARE_GL_ARGS` from `@johnmorrisdotca/kazoku-ui/testing` in every Chromium project in `playwright.config` to keep draws off the GPU. Run `e2e/freeze.demo.*` via `pnpm test:freeze` in CI and pass `freeze-command: pnpm test:freeze` in `release.yml` to catch excess drawing or leaks. Allow at most one pending frame, no draws at rest or out of sight, no growth in live contexts or GPU objects, and at most 6 million canvas pixels and 4096 per side.
- **Browser runs.** To avoid test contention, run one native browser job at a time and close it when finished. Jobs in `kazoku-ci-image` may run up to the machine's image slots (kazoku-ui `docs/guides/browser-lock.md`).
- **Push gate.** Run `git fetch` and rebase before pushing. To keep main green, pass all Facts checks and the full release gate locally (`pnpm check`, browser tests, `pnpm test:usage` and `pnpm test:freeze` for live WebGL), push fast-forward to `main` and confirm CI with `gh run watch`.
- **Main stays green.** Fix or revert a break you caused on `main` within an hour and report it with `coord.py log --kind note` so it won't hide other failures. File flaky tests at once and fix them before rerunning. For shared files, require green branch CI in each repo before landing in any. machine1 checks each `main` daily and lists failures with their owners.
- **Release.** Bump `package.json`, move the CHANGELOG's Unreleased block under the version, push and wait for CI on that commit. Do not tag and do not publish. To avoid duplicates, the coordinator starts Release from `main` in Actions. Call kazoku-ui's `reusable-release.yml` from the repo's `release.yml`, the file named on npm for trusted publishing (kazoku-ui `docs/release-workflow.md`).
- **Release workflow.** It validates `v<version>` against `package.json`, creates a missing tag and publishes only versions absent from npm. With `require-ci-workflow`, green CI on the same commit counts on any branch and skips repeat checks and the freeze. Failed or timed-out CI without a green run blocks release. With no CI gate or conclusive result, the workflow runs the check and any freeze itself.
- **Hand-off.** To pass finished work to the coordinator, write `<ticket-id>.json` with the full ID and run `python3 -I scripts/handoff/handoff.py` from spx-stats with `check <file>` then `write <file>`, each with `SPX_HANDOFF_PROJECT=<hand-off project>` on the same line. Read replies at the start and before finishing, then release the hold with `pnpm task --board <board> release <id> --by <who>` (actor as one argument).
- **Report.** So the coordinator can act, keep the report under 12 lines. Start with `<your name>, ticket <id> (<title>)` and identify subagents as `subagent of <name>`. Include changes, commit SHAs, CI, decisions and new tickets. End with `HAND-OFF WRITTEN: <path>`. Report any stop at once.

<!-- repo-specific: everything below this line belongs to this repo. A template update never touches it. -->

## Facts

| | |
|---|---|
| Package | `@johnmorrisdotca/hako-devices` |
| Repo | `johnmorrisdotca/hako-devices` |
| Board | `hako-devices` (its own board; tickets are `HAKO-DEVICES-<n>`; see the one-home table in spx-stats `docs/package-work.md`) |
| Title prefix and `--area` | `hako-devices` |
| Ports | 8025 to 8049: 8025 the demo, 8026 the tests, 8027 the picture script, 8028 and up anything else |
| Checks before a push | `pnpm check`, `pnpm test:readme`, `pnpm test:demo` (`pnpm verify` runs all three) |
| Release | `release.yml` → `reusable-release.yml` (trusted publisher entry: `release.yml`) |
| Hand-off project | `hako-devices` |

## This repo

Line drawings and 3D views of devices, as a web component. `CONTRIBUTING.md` holds the rules of the code and `docs/building-machines.md` how to add a machine.

- **Tooling.** `pnpm lint` runs Biome with the shared kazoku-ui rules. `pnpm check` runs lint, strict TypeScript, the build, Vitest with V8 coverage, and the packed-package check. The floors in `vitest.config.ts` may only rise. `pnpm test:demo` runs the Playwright interaction tests, Linux Chromium screenshots and axe scans. `pnpm verify` also runs the docs' examples.
- **A blank is fine, a wrong fact is worse.** A fact names the page it came from, and for CPU, cores and memory that page must be about the machine itself, never a series, a list or a family (`scripts/tag-rules.ts`, `test/tags.test.ts`).
- **Printed words yes, logos no.** Draw the words that are printed on the real device (a model name, a maker’s name, “tv”, “HDMI”, button words), each in its real place, size and colour, in plain lettering of our own. No picture logo, badge or copy of a maker’s own lettering on any mesh or drawing; drawn here from plain geometry and published sizes, never copied. Also allowed: label art of our own on media, as a tribute, never a copied label, logo or named character. The eight Duracell Coppertop and Energizer MAX cells in AA, AAA, C and D carry their makers’ names and labels to show the real products, including when fitted. Duracell and Energizer are trademarks of their respective owners. This project is not affiliated with either maker. The package’s MIT licence does not cover those marks.
- **Devices work like the real ones**, by the rules in [docs/building-machines.md](docs/building-machines.md#parts-that-come-off-open-and-move). Read them before you draw:
  - what comes off (controller, cartridge, disc, card, label) is a full object of its own, drawn on every side, that goes into a named place on its device and comes out again, docked controllers included;
  - what opens (lid, tray, door, flap, shutter, clamshell) opens about its real hinge, with the inside drawn;
  - what is pressed (key, mouse button, controller button, switch) goes down by its real travel.
  - what moves makes its own small sound, made by our code, and only when the page asks for `sound`.
  - `sticker`, `wire`, `open`, `pressed` and `sound` are shared options, the same on every device. Never write a private version.
- **List what goes with a device too:** its controllers, media, memory cards and parts, in every common size.
- **Look before you say it is done.** Photographs above, ours below at the same angles, both line drawings. Two rounds of fixing at most, then it passes or goes on the list of devices that need a better photograph.
- **Work in progress** is noted by the owner in the newest file of a `handoffs` folder outside this repo. Read it first when you have it.
