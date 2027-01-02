# Building machines

How to add a machine to this library so it matches the rest, whether you are a person or are directing a coding agent. The list is far longer than anyone can draw alone, so take one product line and go. [The wishlist](wishlist.md) shows what is waiting.

## What good looks like

A reader who owned the machine would recognise it, from the front and from behind, and find nothing that is plainly wrong:

- **The right shape at the real size.** The size comes from a source and the mesh is built to it.
- **The right details in the right places.** Buttons on the right edge, ports on the right side, cameras in the right corner and the right number of lenses. Only what you can back up: a plain back is better than an invented one.
- **The real differences between models.** Two models get one drawing only when their bodies truly match, front and back.
- **Every look working.** The 3D view, and the `thin` and `thick` drawings.
- **Printed words yes, logos no,** outside the eight Duracell and Energizer cells. [What may be drawn on a device](#what-may-be-drawn-on-a-device) says what is allowed: printed words, button letters, and label art of our own.
- **It works like the real one.** What comes off comes off, what opens opens, and what is pressed goes down: see [Parts that come off, open and move](#parts-that-come-off-open-and-move).

## The one rule about facts

**A blank is fine. A wrong fact is worse than a missing one.** Readers cannot tell a guess from a fact.

- Every fact names the page it came from. Prefer the maker's own pages, manuals and press releases, then museums and encyclopedias, then reviews.
- Never fill a gap with an estimate, or a number from a similar model.
- When sources disagree, keep the one you can defend and record the other.
- If a mesh must have a size no source gives, say so in the machine's notes and leave its listed size blank.
- Look at what you cannot read. If you could not open a source or a picture, say so instead of implying you did.

## What you may use

| Source | Use it for |
|---|---|
| Sizes, dates and specifications | Plain facts, with the page named |
| Photographs and the maker's technical drawings | Looking at, measuring, and following the device's own outline and parts. Say which in `data/drawn-from.json`, with the page of each photograph. No picture, or part of one, is shipped or turned into a drawing by a program |
| Someone else's 3D model, icon or texture | Not in this package. Everything here is drawn by its own code |

Be careful with other sites' files even for reference. "Creative Commons" comes in kinds with very different terms: read the licence, not just the badge. Check for a separate notice restricting the file, such as Sketchfab's NoAI tag. A repository with no licence means all rights reserved. Some uploads are copies of another person's work under a new name.

## What may be drawn on a device

- **Letters and simple shapes on keys and buttons** (A, B, X, Y, L, R, a triangle, a cross), and the plain words that name a button (SELECT, START, PLAY, EJECT, POWER). They say which button it is. Draw them as outlines in plain lettering of our own, never as text and never in the maker's lettering. A keyboard is not finished without them: every key has its letter, digit, sign or word (`src/build/legends.ts`), in the place and the colour of the real one.
- **Words printed on the real device:** a model name, a maker’s name, “tv” on a lid, “HDMI” by a port. Put each in its real place, size and colour, drawn as outlines in plain lettering of our own (`src/build/gadgets/printed.ts`). Draw only words you can see in a photograph.
- **Label art of our own** on cartridges, discs, tapes, cards and cases: a tribute to the kind of game, film or music and to its time, drawn here from scratch in flat shapes. Different art on each one.
- Drinks may carry our own label art and invented names in Japanese and English.
- **Exception:** the eight Duracell and Energizer round cells carry their makers’ labels, including when fitted.
- **Not:** a maker's picture logo or badge, a copy of a maker's own lettering, the picture on a home button, a copy or tracing of a real label, box or title screen, or a named character. This package is free for anybody to use again, so what is in it has to be ours to give. When a tribute comes close to a real one, ask before you send it.

## Parts that come off, open and move

A device here works like the real one. These rules hold for every new device. The ones drawn before the rules are being brought up to them shape by shape: shut, with nothing pressed and nothing put in, stays the default, so a page that uses one today does not change.

### What comes off is an object of its own

Controllers, cartridges, cards, discs, tapes, memory cards, removable drives, battery doors and labels.

- It has its own row, key, page, 3D view and both line drawings, and it is drawn on every side, the ones that are hidden when it is plugged in included: the contacts of a cartridge, the plug and the back of a controller.
- The device it goes into has named places (`controller-1`, `cartridge`, `card`, `disc`, `memory-card-1`), each with a position and a direction. The object has the point that goes there. Both are data. Sizes are real, so it fits without scaling.
- A device is shown empty unless the page asks for more. The empty slot, socket, bay or dock is drawn properly.
- Controllers that dock in their console come out as well: the Famicom's, the Intellivision's, the Switch's Joy-Cons, the Atari 5200's.
- A label is a part of its own that can be left out or taken off. The option is `sticker`: `art` (the default), `plain` (empty, ready for `print`) or `none`. What is under the label is drawn.

### A wire is a whole wire

- A wired controller has its real wire: real length and thickness, from the strain relief to the real plug. No short stubs.
- On its own it lies in a loose coil beside the controller, and the picture stays framed on the controller. Plugged in, the same wire runs to its socket with the rest left slack: never stretched, never cut to fit.
- The option is `wire`: `full` (the default) or `none`, which shows the controller clean, with only the strain relief where the wire begins.
- The length is data with its source. One that no source states is marked as an estimate. A test compares it with the wire that is drawn.

### What opens, opens

Disc lids and trays, the doors of CD, MiniDisc and cassette players, slot flaps, clamshells, battery and expansion doors, the shutter of a floppy disk, a disc case, a USB stick's cover.

- The option is `open`, from 0 (shut, the default) to 1, about the real hinge or along the real rail, by the real angle or distance.
- The inside is drawn: the spindle and its clamp, the lens on its rail, the well for the disc, the hubs of a cassette player. Nothing opens onto a blank wall.
- An open lid shows what is in its place, and that can be taken out.

### What is pressed, goes down

Every key of a keyboard, the buttons and wheel of a mouse, the buttons, direction pad, sticks and triggers of a controller, and the switches of any device.

- The option is `pressed`, a list of names (`shift`, `a`, `left`, `start`). The element sends an event with the name when one is pressed. Typing on the reader's own keyboard presses the keys of a keyboard on the page.
- Each has its own name and its real travel as data, and the well under it is drawn, so no hole shows when it is down.
- The keys of a keyboard share one shape and move as one set, never as a hundred objects.

### What moves makes a sound

A key, a button, a switch or a wheel, a lid on its catch, a cartridge pushed home.

- The kind of sound is data beside the part's name and travel: the key or button nearest to the real one (`SoundKind` in `src/moving.ts` lists them), a lid, a cartridge.
- Sounds are short takes made for this package, in `data/sounds`, named `<kind>-<down|up>-<take>.mp3`, with `-space`, `-enter`, `-backspace` or `-shift` after the kind for a big key; `pnpm sounds` packs them. No hiss, no long tail, and no start-up chime or other sound that belongs to a maker.
- The option is `sound`. The package is silent unless the page asks for it, and nothing sounds before the reader has pressed something.

### For all of them

- **Shared code, written once.** The options are the same on every device. Until one is described in [The element](element.md), build the part, its hinge, place or travel as data and leave the option alone. Do not write a private version of it.
- **Quiet for a reader who asks for less motion:** the part is simply in its new place.
- **The line drawings follow the same options** as the 3D view.
- **The limits stay:** 300 KB for a mesh, 14 KB for a drawing, the same bytes on every build.

## Which things belong here

Not only the machine. For every device ask what went with it, and list it too: its controllers and light guns, its cartridges, discs, tapes and cards, its memory cards. For computers: keyboards, mice, memory modules, storage drives in every size (each M.2 length is a row of its own), graphics cards, USB sticks and adapters. Things that share a body share one mesh, with the length, notches or colours as data.

## Shapes a box cannot make

These helpers are in `src/build/kit.ts`. Run `pnpm machines` after a machine starts using one, the same as any other body.

- `lathe(profile, segments)` revolves pairs of `[radius, height]` round the upright axis. A domed key, a round earpiece, an antenna or a nav ring. Turn it if the dome should face the front.
- `plate(width, height, depth, edge, rise)` is a plate facing the front. `edge` drops the rim. `rise` domes the middle.
- `brushed-silver` is silver with a fine brush. The .glb only says `brush: line` on the material; the viewer makes the normal map in code as a DataTexture, so the .glb holds no picture and a strict page loads nothing from a blob. `matte-plastic` is a flat plastic. `screen-glass` is a dark glossy glass. A machine that does not use `brushed-silver` is written exactly as before.

A machine whose side view is a curve is a description in `src/build/shaped/`, one file to a machine, made of the desk pieces of `src/build/desk.ts`:

- `filleted(corners, steps)` in `src/build/forms.ts` turns a short list of corners, each with its own radius, into an outline. Give it the side view as `[front-to-back, height, radius]`.
- A `side` piece with `smooth: true` sweeps that outline across the width and rounds both ends by `edge` (`sweptSide` in `src/build/shell.ts`). `sharp` is the height below which the ends stay square, for a case that meets its tray at a seam. The drawing shows the same curve: one fill for each run of faces, a line at each sharp bend.
- A `keys` piece stands tall sculpted caps on any face (`placeCaps` in `src/build/keys.ts`). The layout is data: rows of key widths in key units, each row with its own start, lean and colour. The cap is data too: height, how far the top is in from each side, the dish. Never a grid of flat squares.
- A mark with `line` is an outline only: a step or a seam moulded into a face.
- `onFace(face, at, frame)` puts marks on a sloping face; give it the slope's frame.
- `onFront(x, y, z, turn)` is the frame of a part lying on an upright front face, a round key or a leaning slot.
- A `side` piece's `ends` gives its left and right end their own rounding, for a case with one large corner. `fine: true` draws a small part that sits on a body with the thin line, so the thick drawing does not fill up.
- A `turned` piece with a large circle gives `sides: 64`, so the drawing shows a round and not a polygon; `fine: true` draws it with the thin line when it sits on a body.
- A `pad` piece is a hand-held body drawn from above, for a controller or anything with grips: its outline as `[x, z]` points, of any shape, and two functions `top(x, z, d)` and `bottom(x, z, d)` giving its height over and under every place, where `d` is how far in from the outline that place is. `swell(d, r)` rises from 0 at the rim to 1 at `r` in from it, a rounded edge; add a fall towards the tips of the grips. The two functions must agree at the rim. Trace the outline on a photograph from straight above. A controller whose grips hang down is taller than a low thing, and would be looked at from the side: give its description `seen: "above"`, and its drawing and its 3D view look at its keys from above, as they do for a flat controller. `cell` is the grid the mesh is cut from (3 mm is smooth, about 150 KB for a large controller), and `inset` is where the drawing ends the rounded edge.
- `src/build/controls.ts` has the parts controllers share, each standing on the height of its face: `roundButton` (a dome, or a dish with a negative `dome`), `directionPad`, `thumbStick` and `cordEnd` (a short clean piece of cord and its sleeve).
- A wired device has its whole cord. Its length and thickness are data in `WIRES` (`src/moving.ts`), each with the page that states it, or `null` when nobody states it and the number is an estimate. `layWire` (`src/build/wire.ts`) lays the cord on the table from where it leaves the device to the back of its plug, at exactly that length, the rest in a loose coil (or in one bow when there is too little for a turn), and a `wire` piece draws it: a small tube in the mesh, one line in the drawing. The wire and the plug go in the description's `trail`: a part of their own in the mesh, behind everything else in the drawing, left out of the size and of the view, and left out when the device is shown without its wire. The sleeve the cord leaves through stays with the body. A piece with `only: "mesh"` is left out of the drawing and a `loft` with `plain: true` is drawn as one outline, which keeps a small plug cheap. `test/wire.test.ts` holds the length. A cord wound like a telephone's gives its `cable` piece `curls` (how far across a curl is, how far from one to the next, and the straight piece at each end): `curled` in `src/build/wire.ts` winds it round the same run, so its length in the data is that of the cord as it lies, and the drawing shows it as a zigzag. A place whose object's cord runs under or behind the device says `tucked`, and the drawing paints that cord under the device.
- A device can have places, and an object a point that goes into one: `{ at, into, up }` in each one's own millimetres, in `src/moving.ts` (`placesOf`, `plugOf`). `build(description, state)` and `buildDevice(key, state)` take a `DeviceState`: `with` names what is in which place and `wire: "none"` leaves every wire out. `src/build/placing.ts` works out the frame that lays the object's point on the place (`seated`), and each object is built after the device inside that frame, in the mesh and in the drawing (`Drawing.over` keeps it in front). An object on a wire stays on the table at the place's `rest`; its maker receives a `Lay` that says where its plug has gone and where its cord coils, and a `cable` piece (`src/build/solid.ts`) is the cord. An object that stands in a slot is told how much of it is inside (`sunk`) and leaves that out. A state that says nothing (`stateOf`) is no state: the device is built exactly as before, and `test/places-resting.test.ts` compares the bytes.
- A part that opens is data in `src/moving.ts` (`openingsOf`: its hinge, a point and an axis, and the angle when fully open, with the page that states it or `null` for an estimate) and a second form of the device in `SHAPED_LIVE` (`src/build/shaped/index.ts`), a function of the state: the same pieces, the inside that shows when it is open, and the part itself in the description's `parts`, turned by `openOf(state, name)`. A part in `parts` is a node of its own in the mesh (`open-<name>`), with what a view needs to move it in the node's `extras`, and `swing` says how far it is from shut and from fully open, so that the view is framed on the whole of its way and the side the device is seen from is the shut device's. With no state the device is its plain description, so its files do not change. For the inside: a `turned` piece with `hollow` is a round well seen from inside, and a `plate` takes a `hole`. A place can say which part it lies `under`. `test/open.test.ts` holds it.
- A key or button of a device of solids says so on its solid: `press: { names, travel }` (`src/build/solid.ts`), pressed back along the solid's own +Z. A direction pad has the names of its four arms and leans towards the one pressed; `tips` makes a shell bend down from a line instead (the round mouse's top). A keyboard's rows stay one solid each, and a row with `names` gives its keys one by one through `split`, which is taken only when the device is built to move (`moving`), so a device with nothing set keeps its files. Built to move, the pressed parts are one node, `press`, with each key's triangles, way down and travel written beside it for the view. What the keys sound like, and the names a reader's own keyboard presses, are in `src/moving.ts` (`pressingOf`). A travel nobody states is an estimate and is said to be one in the code and in `docs/element.md`.
- A new device also needs the compiled package for its sheet: `npx tsc -p tsconfig.json` once before `one.sh`. A new type needs a kind in `demo/gallery-model.ts`, or the demo page stops.
- A `plate` piece is an upright solid with any outline from above, hollows and all: its `[x, z]` points, two heights, and `edge` to round its top and bottom edges. Use it where a rounded rectangle will not do, such as a block with a round bite taken out of it.
- A mark with `deep` is a plain rectangle that stands that far out of its face: a row of them is a row of ribs in the mesh, and thin lines in the drawing.
- A `relief` piece is a body drawn from above: its outline as `[x, z]` points, all in sight of its middle, and a function giving its height at every place, so the whole top is one surface (`reliefLoops` and `reliefGeometry` in `src/build/shell.ts`). The last `round` of the way to the rim rolls down to an upright wall. `onRelief(top, x, z)` is the frame of a part lying on that surface.

## The steps

1. **Pick one line.** Find its rows in `data/wishlist.json`, one machine per line. Add any model that is missing.
2. **Research.** For each model, gather the year, the dates, the size, what is on its front and back, and a source for each. Find a picture of each side of that exact model.
3. **Sort models into bodies.** Models that truly share a body share a mesh. Mark the others `Covered by the built mesh <key>` in their notes, with status `built`.
4. **Write a body as data.** Keep what differs between models in a table of numbers, with a comment saying where they came from. `PRO_CAMERAS` in `src/build/tablets.ts` and the specs in `src/build/machines.ts` are the pattern. A new shape of code is the exception.
5. **Add the device.** A `whole(...)` line in `src/catalogue.ts`, an entry in `src/build/assemble.ts`, and its wishlist row, with its `aliases`: the other names people call it by (a maker prefix swapped, a model number, a well-known nickname), lowercase kebab-case, none of them another machine's key or alias. [Aliases](machines.md#aliases) has the rules. An empty list is fine. Run `pnpm wishlist` (it refuses a bad alias), then `pnpm machines`: the [machine list as JSON](machines.md) is regenerated and published with every new machine, and `pnpm check` fails until you have run it.
6. **Look at it beside the real thing.** Put the photographs in a row and your device under them at the same angles, then both line drawings. Compare the outline first, then part by part, then the colours: pale plastics come out nearly white in our light and need a darker number. Run `pnpm site`, then `PORT=<a free port> node scripts/dev.ts`, and show it with `<hako-device key="your-key" spin="off" flipped>` to see the back. Compare the front, the back and the sides with your pictures. Fix what is off, and do this for every body, not a sample.
7. **Check it.** `pnpm verify` runs everything. A mesh stays under 300 KB. Commit `data/machines.json` with the machine: it fails the check if it is stale.
8. **Send it.** One line per pull request, with a line in `CHANGELOG.md`, the sources, and pictures of what you built. Name anything you drew from thin evidence.

Finish fewer machines properly rather than many roughly, and say what is left. After two rounds of fixing, a device that still looks wrong goes on a list with what would help (usually a photograph from one more side), and you take the next one.

## Mistakes already made here

Each of these reached a reader's eye or a test, so check for them:

- **A camera drawn from memory.** The iPad Pro had a wide pill in the middle of its top edge. Every real one has its cameras in a corner, and each generation differs. Measure from a picture of that model.
- **Generic bodies claiming too much.** A shared drawing can hide a wrong camera or button for a model it "covers".
- **Misread tables.** A year of 2060 came from a CPU number in the wrong column, and an 81 m booster from a table whose cells shifted. Check that parts add up to the whole and that dates are possible.
- **Mixed meanings.** One maker's "height" can be the shorter side, and another's the longer.
- **Relatives passed off as the thing.** A body placed from a similar model's photograph is thin evidence: say so in its notes.
- **Claims nobody checked.** "Looked at", "matches" and "passed" mean you did it, on this version, and can name it.

## Prompts for a coding agent

These give an agent what it needs to work to this standard. Fill in the line, and read its results yourself: its confident mistakes look just like its facts.

Research first:

```text
Research job for the hako-devices library. Do not edit any code. Read data/wishlist.json and docs/building-machines.md first.
Line: <the product line, for example every Sony Walkman cassette player>.
For every model ever released, write one JSON object per line to research.jsonl: key (from wishlist.json if it is listed, else null), name, brand, line, year, released, discontinued, supportEnded, heightMm, widthMm, depthMm, weightG, front (what is on it), back (what is on it), buttons (each one and its edge), ports (each one and its edge), colours, sameBodyAs (an earlier model with an identical body), pictureFront and pictureBack (the address of a photograph of that exact model, not a download), sources (one address per group of facts).
A fact no source states is null. Never estimate, and never copy a number from a similar model. Prefer the maker's pages, then museums and encyclopedias, then reviews. Copy no text, pictures or 3D files. Do not stop to ask. List anything you could not open, and any row in wishlist.json your sources disagree with.
```

Then build:

```text
Build a product line in the hako-devices library. Read AGENTS.md, CONTRIBUTING.md, NOTICE.md and docs/building-machines.md first, and follow the last one's steps and rules exactly.
Line: <the product line>. Research: <the file, if there is one; check at least 15 of its facts against their sources before trusting it>.
Work on a branch of your own. Add every model to data/wishlist.json, sort them into bodies, and build one mesh and drawing per body as rows of data. Measure from photographs of each exact model, or follow the device's outline on them, and record which in data/drawn-from.json: no photograph shipped, printed words but no logos, no third-party models. Follow "What may be drawn on a device" and "Parts that come off, open and move": list what goes with each device too, draw each on every side, and give lids, keys and buttons their hinge, place and travel as data. For every body, render the front and back in a real browser and compare them with the real pictures yourself, then fix what is wrong. Run pnpm verify. Report the models listed, the bodies built, what you ran with its counts, the bodies drawn from thin evidence by name, the facts you could not source and what is left. Say only what you checked. A correct small set beats a large rough one.
```

## Not sure where to start?

Pick a machine you own, or the line in the [wishlist](wishlist.md) you care about most, and [open an issue](https://github.com/johnmorrisdotca/hako-devices/issues) to say you are on it, so two people do not draw the same thing.
