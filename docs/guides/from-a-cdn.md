---
title: A page with a script tag
section: how-to
order: 2
description: Load the element from jsDelivr or unpkg, with no install step.
---

Save either page and open it. The import map names the three.js a 3D view uses, and the module script defines `<hako-device>`. The drawing shows at once. When the browser can draw it, the 3D view takes over. `@0` means the newest 0.x release.

These two files live in `examples/`, and the pages below are those files.

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hako Devices from jsDelivr</title>
    <script type="importmap">
      { "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/" } }
    </script>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hako-devices@0/dist/element.js"></script>
  </head>
  <body>
    <hako-device key="pi4" drawing-style="thick" style="max-width: 360px"></hako-device>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hako Devices from unpkg</title>
    <script type="importmap">
      { "imports": { "three": "https://unpkg.com/three@0.186.1/build/three.module.js", "three/addons/": "https://unpkg.com/three@0.186.1/examples/jsm/" } }
    </script>
    <script type="module" src="https://unpkg.com/@johnmorrisdotca/hako-devices@0/dist/element.js"></script>
  </head>
  <body>
    <hako-device key="pi4" drawing-style="thick" style="max-width: 360px"></hako-device>
  </body>
</html>
```

## Versions

From 1.0.0 the package follows semantic versioning:

- Patch (1.0.1): fixes that do not change any drawing.
- Minor (1.1.0): new devices, devices redrawn, and new options.
- Major (2.0.0): removing a key or an export, or a breaking change to the API.

A device key is a promise: from 1.0.0 no key is removed, and none is renamed so that it stops working. If a device is renamed, its old key still gives the same device, and `RENAMED_IDS` lists it.

A device's drawings change only in a minor version, and the changelog names it. Each time they do, the device's `revision` goes up by one and `revisedIn` says the version. Every revision is listed in `@johnmorrisdotca/hako-devices/revisions.json`.

To keep a drawing looking exactly as it does now, pin one exact version of the package: in a CDN address, change `@1` to `@1.0.0`. Old versions stay on npm and on the CDN, and the package does not carry old drawings.
