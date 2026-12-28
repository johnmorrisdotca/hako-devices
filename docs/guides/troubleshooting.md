---
title: Troubleshooting
section: troubleshooting
order: 1
description: A missing drawing, no 3D view, a Coming soon picture, errors from the builder and React.
---

## Find out why there is no 3D view

`<hako-device>` says what it shows in `data-view` and why it stayed a drawing in `data-why`. It also sends events.

```js no-run
document.addEventListener("hako-fallback", (event) => console.log(event.detail.reason));
document.addEventListener("hako-error", (event) => console.log(event.detail.error));
```

| `data-why` | What it means |
| --- | --- |
| `off` | `mode="drawing"` is set |
| `reduced-data` | The reader asks to save data |
| `no-webgl` | The browser cannot draw WebGL |
| `context-lost` | The browser took the WebGL canvas back |
| `error` | Something failed to load or to build. Listen for `hako-error` |
| `planned` | The machine has no mesh yet |
| `unknown-key` | No list has that key |

A 3D view is made only when the element is on screen or near it. `<hako-lineup>` shows drawings unless you set `mode="auto"`.

## The picture is broken after you bundle

The element looks for its `.svg` and `.glb` files in `./assets/` beside its own module. A bundler moves the module and does not copy those files, so the browser gets a 404. Copy them into the folder your site serves as it is:

```sh
cp -r node_modules/@johnmorrisdotca/hako-devices/dist/assets public/hako
```

Then tell the element where they are, with `assets="/hako/"` on each element, or once for all of them:

```ts no-run
import { setAssetBase } from "@johnmorrisdotca/hako-devices/element";

setAssetBase("/hako/");
```

Use the address your site really serves them at. Loading the element from a CDN needs none of this.

## A module named three cannot be found

three.js is a peer dependency. With a bundler, install it (`npm install three`). With no bundler, the page needs an import map for both `three` and `three/addons/`. See [a page with a script tag](from-a-cdn.md).

## A machine shows Coming soon

The `key` attribute takes a catalogue key. It does not take an alias. Look the name up first with [findMachine](api:findMachine). A machine with `status: "planned"` has no mesh yet.

## buildDevice or deviceByKey finds nothing

[deviceByKey](api:deviceByKey) and [buildDevice](api:buildDevice) know only the devices with a mesh of their own. Many real machines are drawn by another device's mesh. [meshOf](api:meshOf) gives that device's key. [embedCode](api:embedCode) has the same limit for `svg`, `data` and `module`: pass it the key from `meshOf`.

```ts
import { findMachine, meshOf } from "@johnmorrisdotca/hako-devices";
import { buildDevice } from "@johnmorrisdotca/hako-devices/build";

console.log(findMachine("Trash Can")?.key); // mac-pro-late-2013
console.log(meshOf("apple-tv-hd")); // apple-tv-4k-1st-generation

const mesh = meshOf("apple-tv-hd");
if (mesh) console.log(buildDevice(mesh).svg().startsWith("<svg")); // true
```

## build throws a FitError

The parts do not go together. The error's `report` says why. To ask before building, use [check](api:check). To get the nearest set that works, use [nearestWorking](api:nearestWorking).

```ts
import { build, FitError } from "@johnmorrisdotca/hako-devices/build";

try {
  build({ board: "pi3b", hat: "poe-plus" });
} catch (error) {
  if (error instanceof FitError) console.log(error.report.issues[0].code); // no-poe-pins
}
```

## A content security policy blocks something

`img-src` and `connect-src` must reach the folder of the assets. Use the `drawing-style` attribute and not `style`: a strict policy reports a `style` attribute.

## React

Use `device` and `drawingStyle`, because React keeps `key` and `style` for itself. The `ref` prop reaches the element with React 19. React 18 does not pass `ref` to a function component, so there, find the element through a wrapper of your own.

## A filter leaves a machine out

A fact with no source is left empty, never guessed. A machine with no CPU tag does not pass a CPU filter, and an empty list of colours means nobody has checked.
