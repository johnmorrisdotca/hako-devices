---
title: Angular
section: how-to
order: 6
description: Use the element in Angular, in a page that is built and opened.
---

Add `CUSTOM_ELEMENTS_SCHEMA` to the component that uses the tag. `ngOnInit` also runs when a server renders, so the import waits for a browser. The files below are in `examples/angular/`, word for word.

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit } from "@angular/core";

@Component({
  selector: "app-device-view",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<hako-device [attr.device]="device" drawing-style="thick"></hako-device>`,
})
export class DeviceViewComponent implements OnInit {
  @Input() device = "pi4";

  ngOnInit(): void {
    if (typeof window !== "undefined") void import("@johnmorrisdotca/hako-devices/element");
  }
}
```

```ts no-check
import "@angular/compiler";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideZonelessChangeDetection } from "@angular/core";
import { DeviceViewComponent } from "./device-view.component";

void bootstrapApplication(DeviceViewComponent, { providers: [provideZonelessChangeDetection()] });
```

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hako Devices with Angular</title>
  </head>
  <body>
    <app-device-view></app-device-view>
    <script type="module" src="./main.js"></script>
  </body>
</html>
```
