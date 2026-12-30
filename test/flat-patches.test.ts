import assert from "node:assert/strict";
import { test } from "vitest";
import { flatPatches, socketShaped } from "../scripts/flat-patches.ts";
import { buildDevice } from "../src/build/index.ts";
import { DEVICES } from "../src/catalogue.ts";

// The flat dark patches that still have the size of a socket, by how many a device has. Each was looked at and is none: an earpiece or another slot for sound,
// a vent, a screw, a switch, a lid, a window, the dark inside of a connector that is built, or the back of a hole seen from inside the case.
// The list only shrinks: cut a new socket open with the kinds in src/build/ports.ts or with `own`, and take a device off when its patch goes.
const KNOWN: Readonly<Record<number, string>> = {
  1: `
    amazon-fire-tv-1st-generation amazon-fire-tv-2nd-generation amiga-600 arduino-uno-r4-minima arduino-uno-r4-wifi atari-2600-jr banana-pi-bpi-m4 banana-pi-bpi-m5 banana-pi-bpi-m6
    beagleboard-org-beaglebone-ai beagleboard-org-beagleplay blackberry-857 blackberry-957 commodore-64c commodore-64c-ultimate commodore-pet-2001 curta-type-i dat-cassette
    dynatac-8000x family-computer-famicom game-boy-light-mgb-101 game-boy-micro-oxy-001 google-chromecast-1st-generation google-nexus-one gopro-enduro-battery gopro-hero-2018
    gopro-hero5-black gopro-hero6-black gopro-hero7-black gopro-hero9-battery ipad-2 ipad-3rd-generation ipad-4th-generation iphone-13 iphone-13-pro-max iphone-14 iphone-14-plus
    iphone-16e iphone-5 iphone-5c iphone-5s iphone-6 iphone-6-plus iphone-6s iphone-6s-plus iphone-7 iphone-8 neo-geo-pocket-color nintendo-2ds-ftr-001 nintendo-ds-lite-usg-001
    nintendo-entertainment-system-nes-001 nintendo-gamecube-controller nintendo-switch-2 nokia-1011 orange-pi-5-ultra orange-pi-rv power-mac-g4-agp-graphics
    power-mac-g4-mirrored-drive-doors power-mac-g4-quicksilver power-macintosh-g3-blue-and-white samsung-galaxy-note-4 samsung-galaxy-note-ii samsung-galaxy-s samsung-galaxy-s-iii
    sim-card sony-ericsson-k700 sony-ericsson-w595 super-nintendo-entertainment-system-sns-001 ti-83 ti-84-plus treo-650 twentieth-anniversary-macintosh usb-a-to-dock-30-cable
    usb-a-to-micro-usb-cable usb-a-to-mini-usb-cable xbox-breakaway-cable xserve-g4-cluster-node xserve-slot-load ibm-5170 pc-engine-lt samsung-galaxy-note
    bowmar-901b treo-600 treo-700p nokia-n91 treo-680
  `,
  2: `
    amiga-1200 atari-5200-cartridge atari-7800 digital-compact-cassette game-boy-advance-sp-ags-001 game-boy-advance-sp-ags-101 gopro-max ibook-1999 ibook-firewire ibook-se
    mega-drive-genesis-model-1 minidv-cassette nintendo-switch nintendo-switch-lite nokia-3410 nokia-3510 nokia-6600 playstation-classic psp-psp-1000 samsung-galaxy-s5 sony-tps-l2
    turbografx-16 usb-flash-drive ibook-battery-door palm-m100 palm-m105 palm-m125 palm-m130
    sc-3000 siemens-sk65
  `,
  3: "atari-5200-four-port atari-5200-two-port pi-zero playstation-4-original siemens-s25",
  4: "game-gear pc-engine-shuttle",
  5: "nokia-2110",
};
const known = new Map(Object.entries(KNOWN).flatMap(([count, keys]) => keys.trim().split(/\s+/).map((key): [string, number] => [key, Number(count)])));
const SHARDS = 8;

test("every device on the list of flat patches is in the catalogue", () => {
  const all = new Set<string>(DEVICES.map(({ key }) => key));
  assert.deepEqual([...known.keys()].filter((key) => !all.has(key)), []);
});

for (let shard = 0; shard < SHARDS; shard++)
  test(`no socket is painted on: flat patches, part ${shard + 1} of ${SHARDS}`, { timeout: 900_000 }, () => {
    const changed: string[] = [];
    for (const { key } of DEVICES.filter((_, index) => index % SHARDS === shard)) {
      const found = socketShaped(flatPatches(buildDevice(key).model));
      const listed = known.get(key) ?? 0;
      if (found.length > listed) changed.push(`${key}: ${found.length} flat patches of a socket's shape, ${listed} listed; ${found.map((patch) => `${patch.side} ${patch.long}x${patch.short} at ${patch.at}`).join(", ")}`);
      if (found.length < listed) changed.push(`${key}: ${found.length} left of ${listed}; lower the list`);
    }
    assert.deepEqual(changed, []);
  });
