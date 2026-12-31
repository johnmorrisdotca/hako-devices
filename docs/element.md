# The element

```html
<script type="module">
  import "@johnmorrisdotca/hako-devices/element";
</script>

<hako-device key="pi4"></hako-device>
```

Importing the module defines `<hako-device>` and `<hako-lineup>`, and it imports safely on a server. It shows the drawing at once. When the element comes on screen it loads three.js and the mesh, and the drawing becomes the 3D view without a jump: both come from one camera rule. Out of view it stops drawing and, after 30 seconds, lets its WebGL canvas go.

## Attributes

| Attribute | What |
| --- | --- |
| `key` | A device by its catalogue key. `device` is the same thing, for React, which keeps `key` for itself |
| `part` | A part on its own, by its id |
| `build` | A machine from parts, as JSON. The `description` property takes the object |
| `drawing-style` | `thin` (the default) or `thick`. `style` works too, but it is HTML's global attribute and a strict content security policy reports it |
| `mode` | `auto` (the default) or `drawing`: never load 3D |
| `assets` | Where the files are. Left out: `setAssetBase(url)`, else `./assets/` beside the module |
| `spin` | Seconds a turn, or `off`, `slow`, `medium`, `fast`. Default 180 |
| `way` | `cw` or `ccw` |
| `label` | What a screen reader says; the catalogue's name by default |
| `print` | Your own words on the device's main area, at your own risk |
| `scale` | `real` for true size (see [To scale](scale.md)) |
| `unit` | Pixels a millimetre at real scale: `2px/mm` |
| `ruler` | A ruler under it at real scale; a number names its length in millimetres |
| `fireflies` | Three little lights drifting round it |
| `no-ground` | No pool of light under it |
| `flipped` | Turned half a turn, its screen's picture too |
| `cells` | Round cells in a battery bay. Choose `duracell` (default), `energizer` or `plain`. A cell named in `with` overrides the choice in that place. |
| `with` | What is in the device's places: `controller-1: snes-controller, cartridge: snes-cartridge` (see [Things in its places](#things-in-its-places-and-its-wire)) |
| `wire` | `none` shows a wired device without its wire; `full` is the default |
| `sticker` | The label of a cartridge: `art` is its picture and the default, `plain` an empty one, `plain: #2f6fb0` an empty one in a colour, `none` takes it off (see [Its label](#its-label)) |
| `open` | How far what opens is open, from 0 to 1: `1`, or `lid: 1` by name (see [What opens](#what-opens)) |
| `pressed` | The keys and buttons that are held down, by name: `shift, a` (see [What is pressed](#what-is-pressed)) |
| `time` | What a clock shows: `21:05`, `21:05:30`, or `now` to keep the reader's own time (see [A clock's time](#a-clocks-time)) |
| `sound` | The small sounds of its moving parts; silent without it (see [Sound](#sound)) |
| `body-colour` | `#rrggbb`: the body of the mesh in this colour, in the 3D view. A tint, not a drawing of that colour: [what colours a machine came in](assets.md#what-colours-a-machine-came-in) |

## What it says

`data-view` on the element is `picture`, `loading`, `3d`, `fallback` or `planned`; `data-why` says why it stayed a drawing: `off`, `no-webgl`, `reduced-data`, `context-lost`, `error`, `planned` or `unknown-key`. Events, which bubble: `hako-ready`, `hako-fallback` (`detail.reason`), `hako-planned` (`detail.key`, `detail.name`, `detail.known`) and `hako-error` (`detail.error`).

The parts you can style are `frame`, `figure`, `drawing`, `canvas`, `tilt` and `ruler`, with `::part()`. The element has no background of its own.

## Things in its places, and its wire

A device with named places can be shown with objects in them. `with` is a list of `place: object` pairs, separated by commas:

```html
<hako-device key="super-nintendo-entertainment-system-sns-001" with="controller-1: snes-controller, cartridge: snes-cartridge"></hako-device>
```

| Device | Places | What goes in |
| --- | --- | --- |
| `super-nintendo-entertainment-system-sns-001` | `controller-1`, `controller-2` | `snes-controller`: it lies on the table in front of the console, its plug in the socket and its whole cord between them, the slack in a coil |
| | `cartridge` | `snes-cartridge`, its label to the front. The door over the slot is down while it stands there |
| `nintendo-64` | `cartridge` | `nintendo-64-cartridge`, its label to the front |
| `playstation-scph-1000` | `controller-1`, `controller-2` | `playstation-controller` or `dualshock`: it lies on the table in front of the console, its plug in the socket under the memory card's slot, the slack of its cord in a coil |
| | `disc` | `compact-disc`, on the hub under the lid: it shows with `open` |
| `dreamcast-controller` | `memory-unit-1`, `memory-unit-2` | `dreamcast-vmu`: it goes into the bay at the far end, plug first and without its cap. `memory-unit-1` is the upper slot, where its screen lies under the window; `memory-unit-2` is the lower one. A line drawing shows only the screen in the window |
| `dreamcast` | `controller-1` to `controller-4` | `dreamcast-controller`: it lies on the table in front of the console, its plug in one of the four sockets; its cord leaves it at the player's end and comes round to the console, the slack in a coil |
| | `disc` | `gd-rom`, on the hub under the lid: it shows with `open` |
| `nintendo-gamecube` | `controller-1` to `controller-4` | `nintendo-gamecube-controller`: it lies on the table in front of the console, its plug in one of the four sockets, the slack of its cord in a coil |
| | `disc` | `gamecube-game-disc`, on the hub under the lid: it shows with `open` |
| | `memory-card-1`, `memory-card-2` | `gamecube-memory-card`, in one of the two slots under the sockets, its label up, 25 mm deep (an estimate) |
| `super-famicom` | `cartridge` | `super-famicom-cartridge`, its label to the front. The door over the slot is down while it stands there |
| `nintendo-entertainment-system-nes-001` | `cartridge` | `nes-cartridge`, lying in the bay with its label up. The flap shuts over it, so it shows with `open="1"` |
| `family-computer-famicom` | `cartridge` | `famicom-cartridge`, its label to the front. The red door is open while it stands there |
| | `controller-1`, `controller-2` | `famicom-controller-1`, `famicom-controller-2`. The console has its own two in their bays from the start: `controller-1: none` takes one out, and the object of that name takes its place |
| `amiga-1000` | `keyboard` | `amiga-1000-keyboard`: it lies in front of the case, and its wound cord runs under the case to the socket at the back |
| | `garage` | `amiga-1000-keyboard` again: pushed into the room under the case, where it is kept |
| | `mouse` | `amiga-1000-mouse`: it lies at the right, its plug in the first socket on the right side |
| `game-boy-dmg-01`, `game-boy-pocket-mgb-001`, `game-boy-color-cgb-001` | `cartridge` | `game-boy-cartridge`: it goes into the back with its label outwards, so a drawing, which looks at the front, shows only its top edge |
| `game-boy-advance-agb-001`, `game-gear` | `cartridge` | `game-boy-advance-cartridge`, `game-gear-cartridge`: each goes into the back with its label outwards |
| `mega-drive-genesis-model-1` | `cartridge` | `mega-drive-cartridge`, its label to the front |
| `master-system-original` | `cartridge` | `master-system-cartridge`: the strip on its top end is read from the front |
| `atari-2600-four-switch`, `atari-7800` | `cartridge` | `atari-2600-cartridge`: its picture faces the back, and the strip on its end is read from the front |
| `vinyl-single-7-inch` | `adapter` | `record-adapter-45-rpm`, in the large hole of the record |

A wired device has its whole cord at its real length, lying in a coil behind it with its plug (the lengths and where they are from: `WIRES` in `src/moving.ts`). `wire="none"` shows it clean: no cord and no plug, only the sleeve the cord leaves through, alone or beside its console.

```html
<hako-device key="snes-controller" wire="none"></hako-device>
```

With neither attribute nothing changes and nothing more is loaded: the device is its shipped drawing and mesh. With one of them the element loads the builder (the same chunk a `build` description uses, with three.js) and makes the drawing and the mesh of that state in the page; no file is shipped for a state. A place the device does not have, or an object that does not fit it, is an error the element reports with `hako-error`, and it says which places there are. In code: `buildDevice(key, { with: { "controller-1": "snes-controller" }, wire: "none" })` from `@johnmorrisdotca/hako-devices/build`.

The picture is framed on the device and the objects in its places, not on their wires, and a wire never changes the side a device is seen from: it only moves the camera back a little.

## Its label

A cartridge carries a label with a small picture of our own: no real game, maker or character is on it. `sticker` says what is there.

```html
<hako-device key="game-boy-cartridge" sticker="plain: #2f6fb0" print="HELLO"></hako-device>
```

- `art`, or nothing: the picture.
- `plain`: an empty label, cream, or in the colour you name after it (`#rrggbb`). `print` writes your own words on it.
- `none`: no label. The shallow recess it lay in is there, as on the real one.

It goes for the 3D view and both drawings, and for a cartridge that stands in a console. A device with no label takes no notice. In code: `buildDevice("game-boy-cartridge", { sticker: "plain", stickerColour: "#2f6fb0" })`.

## What opens

A part that opens on the real device opens here, with its inside drawn. `open` says how far, from 0 (shut) to 1 (fully open); the attribute alone means fully open, and a device with several such parts names them (`open="lid: 1, tray: 0"`).

```html
<hako-device key="playstation-scph-1000" open="1" with="disc: compact-disc"></hako-device>
```

| Device | Opens | Its inside | Places under it |
| --- | --- | --- | --- |
| `playstation-scph-1000` | `lid`: the round lid turns up about its back edge, by about 55 degrees (an estimate: nobody states the angle) | the well, the drive's black plate, the hub and the lens in its slot | `disc` takes `compact-disc`, its printed side up: `sticker` says what is printed on it |
| `dreamcast` | `lid`: the round lid with its tail turns up about the back edge, by about 60 degrees (an estimate: nobody states the angle) | the ledge the lid rests on and the round well in it (its depth is an estimate), with the tray and its two hollows for a finger, the drive's black plate, the hub and the lens in its slot; inside the lid its rim; a disc in the place `disc` lies on the hub |
| `nintendo-gamecube` | `lid`: the square lid with the round black plate turns up about its back edge, by about 60 degrees (an estimate: nobody states the angle) | the ledge the lid's rim rests on and the round well in it, about 20 mm deep (an estimate), with the drive's round black plate, the hub and the lens in its slot at the bottom; inside the lid its rim and the round clamp; a disc in the place `disc` lies on the hub |
| `family-computer-famicom` | `door`: the red band folds right over about its back edge and lies in front of the vents (180 degrees) | the well with its long connector | `cartridge`, which holds the door open |
| `nintendo-entertainment-system-nes-001` | `door`: the flap turns up about its top back edge, by about 100 degrees | the bay and the mouth of the tray | `cartridge` |
| `super-famicom` | `door`: the strip over the slot goes down into it about its back edge, by about 82 degrees | the well with its connector | `cartridge`, which holds the door open |
| `super-nintendo-entertainment-system-sns-001` | `door`: the strip over the slot goes down into it about its front edge, by about 88 degrees | the well with its connector | `cartridge`, which holds the door open |

How far a console's door goes is an estimate: nobody states it. The Famicom's and the NES's doors are drawn from photographs of open ones; which edge the Super Famicom's and the SNES's turn about, and how deep their wells are, is judged from the shut machine.

With `open` set, even to 0, the device is built in the page with its lid as a part of its own, so in the 3D view a press on the lid opens it and a second press shuts it. The lid moves for a little under half a second, inside the frames the view draws anyway; a reader who asks for less motion sees it in its new place at once. The element changes its own `open` attribute when the reader presses, so a page can read it. What lies in a place under a shut lid is in the 3D model and is left out of the drawing. The direction the device is seen from is the same shut, half open and open, and the same as with nothing set: the view is framed once, on the device with its lid shut and fully open, so nothing turns or jumps while the lid moves.

## What is pressed

A key, a button or a direction pad goes down when it is pressed. `pressed` names the ones that are held down, with commas between them; the attribute alone, with no name, builds the device ready to be pressed.

```html
<hako-device key="macintosh-keyboard" pressed="shift, a"></hako-device>
```

| Device | Names | How far |
| --- | --- | --- |
| `macintosh-keyboard` | every key: a letter is its letter (`a`), a digit its digit (`1`), and the others are `backquote`, `minus`, `equal`, `backspace`, `tab`, `bracket-left`, `bracket-right`, `backslash`, `caps-lock`, `semicolon`, `quote`, `return`, `shift`, `comma`, `period`, `slash`, `shift-right`, `option`, `command`, `space`, `enter`, `option-right` | 3.5 mm (an estimate: nobody states it) |
| `apple-usb-mouse` | `left`, its one button: the far end of its top | it tips down 1 mm at the far end (an estimate) |
| `snes-controller` | `a`, `b`, `x`, `y`, `l`, `r`, `start`, `select`; `up`, `down`, `left`, `right` lean the cross towards that arm | 1 to 1.5 mm |
| `playstation-controller` | `up`, `down`, `left`, `right`, four keys of their own; `triangle`, `circle`, `cross`, `square`; `l1`, `l2`, `r1`, `r2`; `start`, `select` | 1 to 1.5 mm (estimates) |
| `dualshock` | the fourteen of `playstation-controller`; `l3`, `r3`, a stick pushed down (it does not lean); `analog`, the key between the sticks | 1 to 1.5 mm (estimates) |
| `dreamcast-controller` | `a`, `b`, `x`, `y`, `start`; `l`, `r`, the two triggers, which turn about their upper edge into the hollows behind them; `up`, `down`, `left`, `right` lean the cross towards that arm; `stick-up`, `stick-down`, `stick-left`, `stick-right` lean the stick that way | 0.8 to 1.2 mm, the triggers 9 mm at their lower edge (estimates) |
| `nintendo-gamecube-controller` | `a`, `b`, `x`, `y`, `z`, `start`; `l`, `r`, the two triggers; `up`, `down`, `left`, `right` lean the cross towards that arm; `stick-up`, `stick-down`, `stick-left`, `stick-right` and `c-up`, `c-down`, `c-left`, `c-right` lean a stick that way | 0.8 to 1.5 mm, the triggers 5 mm, the sticks 2.2 mm at the rim of the cap (estimates) |
| `nintendo-gamecube` | `power`, `reset`, `open`, the three round keys on its top | 1.5 mm (an estimate) |
| `dreamcast` | `power`, `open`, the two round keys at the front of its top | 1.5 mm (an estimate) |
| `amiga-1000-keyboard` | every key, named as on the Macintosh Keyboard, and also `escape`, `f1` to `f10`, `delete`, `help`, `control`, `alt`, `alt-right`, `amiga`, `amiga-right`, `arrow-up`, `arrow-down`, `arrow-left`, `arrow-right`, and on the pad `numpad0` to `numpad9`, `numpad-decimal`, `numpad-subtract`, `numpad-enter` | 4 mm (the keyboard's own drawing, quoted by the Deskthority wiki) |
| `amiga-1000-mouse` | `left`, `right` | 1 mm (an estimate) |
| `amiga-500`, `amiga-1200`, `thea1200`, `amiga-600` | every key, named as on `amiga-1000-keyboard`, with `number-sign` and `less-than` for the two keys an American keyboard leaves blank; the Amiga 600 has no number pad | 4 mm (an estimate) |
| `commodore-64` and its later cases, `thec64`, `commodore-vic-20`, `commodore-sx-64` and its keyboard | every key: letters and digits, `arrow-left`, `arrow-up`, `plus`, `minus`, `pound`, `clear-home`, `insert-delete`, `control`, `at`, `asterisk`, `restore`, `run-stop`, `shift-lock`, `colon`, `semicolon`, `equal`, `return`, `commodore`, `shift`, `comma`, `period`, `slash`, `shift-right`, `cursor-down`, `cursor-right`, `space`, `f1`, `f3`, `f5`, `f7` | 4 mm (an estimate) |
| `commodore-128` | the keys of `commodore-64`, its two cursor keys in the main block as `crsr-down` and `crsr-right`; at the top `escape`, `tab`, `alt`, `caps-lock`, `help`, `line-feed`, `display-40-80`, `no-scroll`, `cursor-up`, `cursor-down`, `cursor-left`, `cursor-right`; on the pad `numpad0` to `numpad9`, `numpad-add`, `numpad-subtract`, `numpad-decimal`, `numpad-enter` | 4 mm (an estimate) |
| `macbook`, `macbook-air-13`, `macbook-pro-14`, `macbook-pro-16` and the other Mac laptops | `escape`, `f1` to `f12`, `touch-id` (`power` or `eject` on older ones), `a` to `z`, `0` to `9`, `backquote`, `minus`, `equal`, `bracket-left`, `bracket-right`, `backslash`, `semicolon`, `quote`, `comma`, `period`, `slash`, `delete`, `tab`, `caps-lock`, `return`, `shift`, `shift-right`, `fn`, `control`, `option`, `command`, `space`, `command-right`, `option-right` (`enter` on older ones), `arrow-left`, `arrow-up`, `arrow-down`, `arrow-right`; a Touch Bar is not pressed | 1.6 mm (more than the real ones, so that it is seen) |
| `nuc-queens-county`, `nuc-king-county`, `nuc-bishop-county`, `nuc-p14e` | the letters, digits and signs of the Mac laptops; `escape`, `f1` to `f12`, `delete`, `backspace`, `enter`, `control`, `fn`, `meta`, `alt`, `alt-right`, `control-right` and the arrows | 1.6 mm (as above) |
| `pi400`, `pi500` | `escape`, `f1` to `f10`, `num-lock` (the 400), `print-screen`, `delete`, `power` (the 500), the letters, digits and signs as above, `backspace`, `tab`, `caps-lock`, `enter`, `shift`, `shift-right`, `control`, `control-right`, `fn`, `pi`, `alt`, `alt-right`, `space` and the four arrows | 1.9 mm (an estimate) |
| `commodore-pet-2001` | the letters and `space`, `return`, `shift`, `shift-right`, `reverse`, `run-stop`, the signs by name, `arrow-left`, `arrow-up`; on the pad `0` to `9`, `point`, `plus`, `minus`, `multiply`, `divide`, `equal`, `clear-home`, `cursor-down`, `cursor-right`, `insert-delete`; on the tape deck `tape-record`, `tape-rewind`, `tape-forward`, `tape-play`, `tape-stop` | 3 mm, the tape keys 7 mm (estimates) |
| `macintosh-portable` | `esc`, the letters, digits and signs, `delete`, `tab`, `control`, `return`, `shift`, `shift-right`, `caps-lock`, `option`, `command`, `space`, `enter`, the four arrows, and `button` under the ball | 3.5 mm, the button 2 mm (estimates) |
| `bold-9900`, `curve-8300`, `curve-8520` | the letters, `delete`, `alt`, `dollar`, `enter`, `shift`, `0`, `space`, `sym`, `shift-right`, `call`, `menu`, `back`, `end`, and `trackpad` (`trackball` on the 8300); the digits of a keyboard press the letters that carry them | 1 mm or less (estimates) |
| `nokia-3210`, `nokia-5110` | `0` to `9`, `star`, `hash`, `navi`, `c`, `up`, `down`, and `power` on the 5110 | about 1 mm (estimates) |
| `dynatac-8000x`, `startac`, `razr-v3` | `0` to `9`, `star`, `hash`, and each phone's other keys by name (`snd`, `send`, `end`, `clear`, `nav`, `select` and the rest) | under 1.2 mm (estimates) |
| `google-…`, `samsung-…` and `surface-…` phones and tablets drawn as slabs | `power`, `volume-up`, `volume-down` (the side keys that each has), and `assistant` on the Galaxy S8 and S10 |
| `nokia-xr20`, `sony-ericsson-xperia-x10` | `power`, `volume-up`, `volume-down` and `assistant` on the XR20; `volume-up`, `volume-down` and `camera` on the X10 | 0.35 mm (an estimate) | 0.35 mm (an estimate) |
| `palm-v` | `calendar`, `address`, `todo`, `memo`, `up`, `down`, `power` | 0.6 mm (estimate) |
| `amiga-1000` | `eject`, the key of the disk drive | 3 mm (an estimate) |

With `pressed` set, even to nothing, the device is built in the page with its keys as parts that move. In the 3D view a key is down for as long as the reader holds it with the pointer, and the device does not turn under that press. A keyboard's keys also go down with the reader's own keys while it is in view (typing A presses A), though not while the reader writes in a field of the page. The element changes its own `pressed` attribute, so a page can read it. A key goes down in a twentieth of a second, inside the frames the view draws anyway; a reader who asks for less motion sees it in its new place at once. All keys of one material are one mesh, and a key is a run of its triangles, so a keyboard is drawn in one call however many keys it has. In the drawing a pressed key is lower by its travel and its foot stays in the well. The direction the device is seen from and the box it is framed on are the same whatever is down.

`hako-move` (below) says `press` and `release` with the key's name, and `detail.sound` is the kind of sound the device's keys make, for example `desk-key`, `phone-key`, `calculator-key`, `mouse-button` or `pad-button`.

An iPod's wheel answers a finger that slides round it. With `pressed` set, each step of a slide sends `hako-move` with the kind `turn` and the name `clockwise` or `counter-clockwise`, 24 steps to a turn, and the sound `scroll-tick`. A tap on the edge of the wheel, or a finger that rests there, presses `menu`, `play`, `previous` or `next`, and the key in the middle is `select`; the edge and the middle each have a click of their own (`player-wheel`, `player-select`). On the first two iPods the four keys are a ring outside the wheel, and on the third they are a row above it that only feels a touch, so there the wheel itself only turns. A slide on a wheel neither turns the device nor scrolls the page.

Whenever a part starts to move, the element sends one event, `hako-move`, which bubbles: `detail.kind` is `open`, `shut`, `in`, `out`, `press`, `release` or `turn`, `detail.name` is the part or the place (`lid`, `disc`), and `detail.sound` is the kind of sound that part makes (`lid`, `disc`, `cartridge`, `plug`), or null. It is sent for a reader's press and for a change the page makes to `open` or `with`, and not when the device first shows.

## A clock's time

A clock shows nine minutes past ten until it is told a time. `time="21:05"` shows that time in the drawing and in the 3D view; `time="21:05:30"` sets the seconds too. `time="now"` keeps the reader's own time: in the 3D view the clock is set once a second while it is in sight, and the drawing shows the time at which it was made.

```html
<hako-device key="twin-bell-alarm-clock" time="now"></hako-device>
```

In a three.js scene of your own, load the clock's `.glb` and give what the loader made of it to `setClock`, with a `Date` or a time as text. It turns the hands, or brings the right digits into sight, and returns how many parts it set (0 for a device that is no clock). Call it once a second. Each moving part is a node with what it shows in its `extras.clock`.

```js
import { setClock } from "@johnmorrisdotca/hako-devices";

const model = { children: [] }; // the loader's `gltf.scene`
setClock(model, new Date());
```

## A part that goes round

In a three.js scene of your own, `turnPart` turns a part of a device's `.glb` by its name, as far round as you say, in radians from where the file has it. It returns how many parts it turned (0 when there is none of that name).

| Device | Parts |
| --- | --- |
| `film-projector-16mm` | `reel-feed`, `reel-take-up`, `sprocket-upper`, `sprocket-lower` |
| `slide-projector` | `tray`: one slide is an eightieth of a turn |
| `coin-laundry-washer` | `drum` |
| `gaming-tower` | `fan-1`, `fan-2`, `fan-3`, `fan-back`, `fan-cooler` |
| `gaming-mouse` | `wheel` |
| `round-tube-television` | `knob-volume`, `knob-channel`, `knob-contrast`, `knob-brightness` |
| `pocket-tube-television` | `dial-volume`, `dial-tuning` |
| `two-knob-drawing-toy` | `knob-left`, `knob-right` |
| `drinks-machine-white`, `drinks-machine-red` | `flap` |
| `air-conditioner-outdoor-unit` | `fan` |

A `desk-speaker` has its `cone` as a part of its own too, to be moved a little along its axis with the sound.

```js
import { turnPart } from "@johnmorrisdotca/hako-devices";

const model = { children: [] }; // the loader's `gltf.scene`
turnPart(model, "tray", (2 * Math.PI) / 80); // the next slide
```

`macbook-pro-16-black` and `lenovo-thinkpad-t480` have a lid that folds. `foldLid` shuts it and opens it with the picture still in it: 0 is shut and 1 is as it stands in the file.

```js
import { foldLid } from "@johnmorrisdotca/hako-devices";

const laptop = { children: [] }; // the loader's `gltf.scene`
foldLid(laptop, 0); // shut
```

## Sound

The package is silent. With `sound`, the element plays a small sound for each `hako-move` that has one: a key going down and, lighter, coming up, a mouse button, a controller button, a lid, a thing going into a place.

```html
<hako-device key="macintosh-keyboard" pressed sound></hako-device>
```

Keys do not all sound alike. A home computer's tall keys, a mechanical keyboard, a laptop, a phone, a rubber calculator key and a clicking calculator key each have their own kind, and so do an old mouse, a one-piece mouse, a quiet mouse and a trackpad. A kind can also have takes of its own for the space bar, Enter, Backspace and Shift; where it has none, those keys use the ordinary takes.

The sounds are short takes made for this package, a few for each kind and each way it moves; one is picked each time and played a little differently. None is a maker's own sound, and they are under the package's MIT licence like the rest. Most are a third of a second or less; the longest, a disc tray sliding, is just over a second. Each kind is a file of its own, fetched only by an element with `sound` when a part of that kind first moves. Nothing sounds before the reader has pressed something on the page, and a device that only turns never sounds. A page that wants its own sounds leaves `sound` off and listens to `hako-move`.

Without the attribute nothing changes: the device is its shipped drawing and mesh, shut. In code: `buildDevice("playstation-scph-1000", { open: 1, with: { disc: "compact-disc" } })`, and `{ live: true }` for the shut device with its moving parts.

## Keys and touch

Drag turns it and a finger still scrolls the page up and down. These are the element's own hands, for a page that adds none; [the family's view controls](#the-familys-view-controls) can take them over. Once it has the focus the wheel and a pinch zoom. Arrow keys turn it, `+` and `-` zoom, Home, `0` or a double-click put it back. On a phone leaning it turns the view a little; where a browser must ask first, a "Tilt to turn" button asks. Under `prefers-reduced-motion` nothing turns by itself and the crossfade is a short fade. The 3D canvas is held to a pixel budget (`pixelRatioFor`: a ratio of 2 at most, 4096 pixels on a side and 6 million in all), and it draws only while something moves, never out of sight or in a hidden tab.

A device that is held in the hand (a phone, a tablet, a handheld console, a controller, a calculator, a music player, a watch, a mouse) turns nearly right round, to 175 degrees from straight above, so that its underside can be seen. While the view is from below, the pool of light on the ground is not drawn. A device that stands on a table stops a little under its edge, at 108 degrees, as it always has.

## The family's view controls

`<kazoku-view-controls>` from [`@johnmorrisdotca/kazoku-ui`](https://www.npmjs.com/package/@johnmorrisdotca/kazoku-ui) is one set of controls for every project in the family: the angle, Auto-turn, zoom with its number and Fit, and behind More (or `controls="advanced"`) the tilt, Front and moving the view, with the same drag, pinch, wheel (with Ctrl or Command) and keys everywhere. It never draws; it tells the page what was chosen, and the page hands that to the element with `drive()`. This package does not import it, so it adds nothing to your bundle unless your page uses it. The demo does, as a devDependency.

```html
<hako-device id="device" key="pi4"></hako-device>
<kazoku-view-controls for="device" address></kazoku-view-controls>

<script type="module">
  import "@johnmorrisdotca/hako-devices/element";
  import "@johnmorrisdotca/kazoku-ui/view-controls/define";

  const controls = document.querySelector("kazoku-view-controls");
  controls.addEventListener("kazoku-viewchange", (event) => document.getElementById("device").drive(event.detail));
</script>
```

`element.drive({ yaw, tilt, zoom, panX, panY })` takes what the controls report: `yaw` and `tilt` in degrees, `zoom` (1 is the whole device in the picture; held to 0.25 to 8) and the pan in pixels. Each is optional and must be a finite number, or what was stays. The first call hands over: the element's own drag, wheel, keys and spin stand down, `data-driven` is set, and the 3D view follows. `drive(null)` takes the hands back.

- Yaw 0 and tilt 0 is the view the device first shows. Dragging right makes `yaw` larger, which carries the camera to the left; a larger `tilt` lowers it. The camera keeps the distance that holds the whole device, so turning never makes it breathe, and zoom is the camera's, so a zoomed 3D view stays sharp.
- The flat drawing cannot turn, so it follows only the zoom and the pan (a transform of the picture, nothing drawn again). Give the controls `flat` when the element says `hako-fallback`, as the demo does.
- Another device keeps the view: change `key` and the new device opens turned, tipped and zoomed as the last one was.
- Tilt to turn on a phone still works, added to the chosen view.
- The canvas pixel budget, and the pause out of sight, apply as ever.

## A live screen

A device with a screen shows its own sample words until you paint it. Paint it with words, a canvas of yours, or a function that draws on one the size of the screen's pixels:

```js
const device = document.querySelector("hako-device");
device.paintScreen({ title: "Kitchen", subtitle: "Home", lines: ["3 screens are on"], status: "good", badge: "OK", buttons: ["Menu"] });
device.paintScreen(myCanvas);
device.paintScreen((ctx, width, height) => {
  ctx.fillStyle = "#14304f";
  ctx.fillRect(0, 0, width, height);
});
```

The words are laid out for each kind of screen: a one-bit picture on a small OLED, a touch panel's rail of buttons, black on paper for e-paper. The pure functions behind them are in the root entry: `oledPicture`, `panelPicture`, `desktopPicture`, `phonePicture`, `paperPicture`.

## React

```jsx
import { HakoDevice } from "@johnmorrisdotca/hako-devices/react";

<HakoDevice device="pi4" drawingStyle="thick" scale="real" unit="2px/mm" />;
<HakoDevice build={{ board: "pi4", case: "armor", hat: "pitft-28" }} screen={{ title: "Kitchen" }} />;
```

React keeps `key` and `style` for itself, so the props are `device` and `drawingStyle`.

## Content security policy

The element uses constructable style sheets and the DOM's own style objects, and loads no inline script or style. It needs `img-src` and `connect-src` to reach the assets. The demo runs under `default-src 'self'` with nothing added but `img-src data:`.

The same attributes are the query of [the embed page](embed.md), for a site that cannot run script. `embedCode` writes the snippet.

## With no bundler

An import map names three.js and the package:

```html
<script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js",
      "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/",
      "@johnmorrisdotca/hako-devices/element": "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hako-devices/dist/element.js"
    }
  }
</script>
```
