# Contributing

Thank you for helping. Bug reports, ideas and pull requests are all welcome. Bug reports and ideas go in the [issues](https://github.com/johnmorrisdotca/hako-devices/issues).

## The rules

- **Printed words yes, logos no.** Draw the words printed on the real device, in plain lettering of our own; no picture logos, badges or copies of a maker’s own lettering. Only the eight Duracell and Energizer round cells may carry their makers’ labels, including when fitted. `test/legal.test.ts` checks the rule. Words and letters are drawn as outlines, and media may carry label art of our own ([what may be drawn on a device](docs/building-machines.md#what-may-be-drawn-on-a-device)). A word that is not on the real device comes only from the caller, through `print`.
- **Devices work like the real ones.** What comes off is an object of its own, what opens opens with its inside drawn, and what is pressed goes down. The options are shared by every device: [Parts that come off, open and move](docs/building-machines.md#parts-that-come-off-open-and-move).
- **Drawn here, never copied.** A mesh or drawing is made by this package's code from plain geometry and published sizes. You may follow a device's own outline and parts on a photograph of it: say so, with the photograph's page, in `data/drawn-from.json`. No photograph or part of one, no picture turned into a drawing by a program, no third-party 3D file and no icon set. Anything else from outside has its row in `NOTICE.md`, and its licence must be MIT, ISC, BSD or Apache.
- **One description, one mesh and one drawing.** A part is a mesh function in `src/build/` and a drawing function in `src/draw/` that place themselves with the same frames, and a row in `src/parts.ts` with its real size and mounts. `check` reads only that row, so a form can ask it with no three.js.
- **A mesh is a pure function of its description.** No clock, no unseeded random number: the same description gives the same bytes, and a test holds it. A mesh stays under 300 KB and a drawing under 14 KB, in every style.
- **A style is one table entry** in `src/styles.ts`. It changes lines, colours and fills, never a shape.
- **The core has no dependency.** The root entry imports neither three.js nor the DOM. `build` needs three.js; the element loads it only for a 3D view.
- **Anything from outside is treated as text.** A new option that reaches markup has a test with a hostile value.
- **Test what you change.** Tests sit in `test/` and `e2e/`. A rule you change has a test that would have caught it.
- **The wishlist is names only.** `data/wishlist.json` lists machines with no mesh yet; `pnpm wishlist` writes `src/wishlist.data.ts` from it. A planned machine gets no shape until it is built for real.
- **The machine list is published as JSON, and regenerated with every machine.** `data/machines.json` is made from the catalogue, the wishlist and the tags by `pnpm machines` (after `pnpm wishlist`), ships as `@johnmorrisdotca/hako-devices/machines.json` and sits on the demo site. Add or change a machine and you commit the regenerated file with it; `pnpm check` fails otherwise. [docs/machines.md](docs/machines.md) has its fields.
- **Needs Node 22 or later** to use the package, and **22.18 or later** to work on it. Build and maintenance scripts use Node's own type stripping, so the TypeScript uses only syntax that can be erased (`erasableSyntaxOnly`), `import type` for types and a `.ts` extension on every relative import. Vitest runs the unit tests.
- **Ports.** This package owns local ports 8025 to 8049 and nothing outside them. The demo's server is on 8025 (`scripts/dev.ts`), the tests' on 8026 (`playwright.config.ts`; `TEST_PORT` names another), the picture script's on 8027, and any other server or worktree takes 8028 and up. Check with `lsof -iTCP:<port> -sTCP:LISTEN` first, and stop a server by its process id, never by name.

## Add or correct a fact

The list is `data/wishlist.json`, one machine per line. An issue with the machine, the fact and a link is all we need. To send a pull request instead, change that line and run `pnpm wishlist` and then `pnpm machines`, which write the files made from it, the machine list as JSON among them. Commit them with your change: `pnpm check` fails when they are stale.

- **Aliases are well-known names, one machine each.** A row's `aliases` lists the other names people use for it: lowercase kebab-case ASCII, never another machine's key or alias. `pnpm wishlist` and `pnpm test` fail on a clash. [docs/machines.md](docs/machines.md#aliases) has the rules.
- **A blank is fine, a guess is not.** Leave out what you cannot source. A wrong fact is worse than a missing one.
- **Name the page.** A size goes with its `dimensionsSource`, and tags with their `tagsSource` (CPU, cores, memory) or `tagSources` (any kind, `{ "os": ["https://..."] }`; operating system, wireless, weight, colour and discontinued year need it). The maker's own page is best, then a reference such as Wikipedia, then a review. `pnpm wishlist` and `pnpm test` fail on a tag with no page and on a kind the package does not know.
- **Colours are in `data/colours.json`**, each in the maker's word, on a row with the page that names the machine and its colour. [docs/assets.md](docs/assets.md#what-colours-a-machine-came-in) has the shape. A colour with no drawing is still listed, and a swatch value needs a page or a drawing.
- **A family's page is not a model's.** Give a model a fact only from a page about that model (its own article or spec page). A series article does not say what a later revision has, and that mistake has been made here before.
- **Facts only.** Copy no pictures, 3D files or passages of text from those pages.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a line to `CHANGELOG.md` under **Unreleased**.

## Commands

```sh
pnpm lint           # Biome using the shared kazoku-ui rules
pnpm check          # lint, strict types, build, Vitest coverage and the packed package
pnpm verify         # all of that, the docs' examples and the browser tests
pnpm test           # the Vitest unit tests
pnpm test:coverage  # check the coverage floors and write coverage/index.html
pnpm test:demo      # Playwright interactions, screenshots and axe scans
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm test:readme    # run every example of the README and the docs
pnpm dev            # the demo on http://127.0.0.1:8025/hako-devices/
pnpm assets         # make dist/assets again
pnpm wishlist       # write src/wishlist.data.ts from data/wishlist.json
pnpm revisions      # count each device's revision from its drawings, into scripts/revisions.json (run it before pnpm machines)
pnpm revisions --release  # at a release only: as pnpm revisions, and stamps the revisions marked next with package.json's new version
pnpm machines       # write data/machines.json, the machine list as JSON, from the model (run it whenever machines are added)
pnpm screenshots    # the pictures in docs/images
```

Biome runs in lint-only mode to preserve the existing formatting. Coverage floors are in `vitest.config.ts` and may only rise. The visual tests compare still drawings in desktop Chromium on Linux. Generate updates in the Playwright image named in `.github/workflows/ci.yml` with `pnpm test:demo e2e/quality.demo.ts --project=chromium-desk --update-snapshots`, using your assigned `TEST_PORT`. Review the PNGs before committing them.

## Versions, revisions and keys

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

- **Patch**: fixes that do not change any drawing.
- **Minor**: new devices, devices redrawn (always listed in `CHANGELOG.md` and in `revisions.json`), and new options.
- **Major**: removing a key or an export, or a breaking change to the API.

Anyone who needs a frozen look pins an exact version. Old versions stay on npm and on the CDN, and old drawings are not kept inside the package.

- **A device key is permanent.** Never remove one or rename one away. To rename a device, change its key and add the old key and the new one to `RENAMED_IDS` in `src/renamed.ts`. `deviceByKey`, `findMachine`, `buildDevice`, the element and `embed` then find the device by the old key, and `pnpm build` writes `assets/<old>.svg`, `assets/<old>.glb` and the other styles beside the new files. `pnpm revisions` moves the ledger entry to the new key and refuses a released key that is neither a device nor in that map. `aliases` are search names and are not the same. A part id is permanent too; a renamed part would need the same care in `build`, which does not take a map yet.
- **Revisions are counted, not typed.** `scripts/revisions.json` is the ledger: for each device key, and each part as `parts/<id>`, a list of `{ revision, version, hash }`, where the hash is a fingerprint of its SVG in every style (and the small one a client has). `pnpm revisions` adds a revision when a hash changes, marked `next`, and a drawing changed again before the release is still the one revision. Run `pnpm revisions` and then `pnpm machines`, and commit both files with the redraw. Never edit them by hand, and list the redrawn device in the changelog. A change that leaves the SVGs as they were (a doc, a word, a 3D mesh alone) changes no revision; name it in the changelog all the same.
- **At a release**, after the version is bumped and *Unreleased* is moved in `CHANGELOG.md`, run `pnpm revisions --release` and then `pnpm machines`: the first stamps each revision marked `next` with the new version, and a test fails until it is done; the second writes the new version into `data/machines.json`. `pnpm build` writes the ledger into the package as `revisions.json`, with each device's current revision, the version it first shipped in, and its history.
