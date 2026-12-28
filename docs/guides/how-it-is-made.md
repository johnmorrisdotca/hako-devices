---
title: How one description becomes a model and a drawing
section: explanation
order: 1
description: The path from a description of a machine to its 3D model, its line drawing and the small picture.
---

A machine is described once. A `board` with what goes on it, or a `base` that is a whole device. The 3D model, the line drawing and the numbers for drawing it to scale all come from that description.

```ts
import { check } from "@johnmorrisdotca/hako-devices";
import { build } from "@johnmorrisdotca/hako-devices/build";

const description = { board: "pi4", case: "armor", hat: "pitft-28" } as const;
console.log(check(description).ok); // true

const machine = build(description);
console.log(machine.glb().bytes.byteLength > 0); // true
console.log(machine.svg("thin").startsWith("<svg")); // true
console.log(machine.metrics().mmPerUnit > 0); // true
```

## The check comes first

[check](api:check) reads only the table of parts: real sizes and mount types. It needs no three.js, so a form can ask it on every change. [build](api:build) asks it first and throws a `FitError` for a machine that does not go together.

## One set of places, two outputs

Each part has its place in millimetres. The model and the drawing must put it in the same place. The code does this in one of two ways:

- a part has one function for its mesh and one for its drawing, and both use the same placement frames;
- or a machine is one list of plain pieces, and the mesh and the drawing both read that list.

## The 3D model

The builder collects the solids in millimetres, sorted by material. The writer turns them into one `.glb`: metres, centred on the middle of its footprint and standing on the ground. A part that moves, such as a fan, is a mesh of its own. There are no textures and no random numbers, so the same description always gives the same bytes.

## The line drawing

The drawing is an SVG 320 units wide and 220 high. It is not a picture taken of the mesh. It is drawn again from simple shapes, seen from the camera that [frameFor](api:frameFor) places: the same camera the 3D view starts from. That is why the drawing can turn into the 3D view without a jump.

A [style](../styles.md) then changes the line colour, the line weights and some fills. It never changes a shape. The drawing also records how it relates to millimetres, which is what [drawing to scale](../scale.md) reads.

## The small picture

There is no separate thumbnail renderer. A list shows the same drawing, smaller. The device kinds whose key starts with `client-` also get a `client-<kind>-small.svg`, the same drawing with lines 2.6 times heavier, for a picture about 48 pixels wide.

## Ready files and building in the page

When the package is built, every device and part is made once and saved under `dist/assets`. For a catalogue device, `<hako-device>` loads those files: the drawing first, then the `.glb` when the element comes on screen. For a machine you describe yourself with `build`, or a device with your own `print`, there is no ready file, so the element builds it in the browser, and that needs three.js even for the drawing.
