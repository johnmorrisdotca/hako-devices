---
title: Upgrading
section: upgrading
order: 1
description: What to change when you come from an older version.
---

From 1.0.0 the package follows semantic versioning. A patch changes no drawing. A minor version adds devices and options, and can draw a device again. A major version removes a key or an export, or breaks the API. The [changelog](../../CHANGELOG.md) names every redrawn device.

## Between 1.x versions

No code has to change. A minor version can change how a device looks. To keep a drawing exactly as it is, pin an exact version, such as `1.10.1`.

## From before 1.9.0

`HakoLanguage` gained `"fr"`. A TypeScript table that needs every language needs a French entry.

```ts
import type { HakoLanguage } from "@johnmorrisdotca/hako-devices";

const titles: Record<HakoLanguage, string> = { en: "Devices", ja: "機器", fr: "Appareils" };
console.log(Object.keys(titles).join()); // en,ja,fr
```

## From 0.x to 1.x

On a CDN, `@0` stays on the old releases. Change it to `@1`.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hako-devices@1/dist/element.js"></script>
```

## From older 0.x versions

Check the ones newer than the version you have.

| Changed in | What to change |
| --- | --- |
| 0.16.0 | The product line of the MacBooks is `MacBook`, and of the Compute Module 4 on its IO board `Compute Module`. Both were `Generic` |
| 0.13.0 | Some CPU values are shorter, such as `ARM11`. Update a saved CPU filter |
| 0.8.0 and 0.12.1 | Tags with no source for that machine were removed, so a filter can find fewer machines |
| 0.8.0 | The operating system of a Mac is `Mac OS`, `Mac OS X`, `OS X` or `macOS`. A filter for every Mac needs all four |
| 0.6.0 | The key of the Jetson Orin Nano is `nvidia-jetson-orin-nano` |
| 0.4.0 | `mac-pro` is the 2023 tower and `mac-pro-2019` the 2019 one. `macintosh-128k` and `power-mac-g5-2003` are in the family `classic-macs`, not `classics` |
