// An object put in a place, checked against every host's drawing. The parts are run by places-fit-1, -2 and -3, so that CI can run them side by side.
import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { HOSTS, placesOf, settled } from "../src/moving.ts";

// with a controller on the table before it the GameCube is drawn smaller and seen from another height: the black plate on its lid is drawn in another tone, and the smallest shades (a key's rim, a foot) are not the ones they were
const GAMECUBE_TONES: Readonly<Record<string, readonly string[]>> = { "nintendo-gamecube controller-1": ["#0d121c", "#1e2127"] };

// a plug fills its socket, and a loose cord makes the drawing smaller: what goes is the dark inside of the socket and the smallest shades
const EARPHONES = [["game-gear", ["#222f43", "#401d2b", "#1e2636"]], ["nintendo-3ds-ctr-001", ["#32363f", "#0d121d"]], ["nomad", ["#444c58"]], ["sony-wm-2", ["#172030"]], ["ipod-shuffle-1st-generation", ["#484e57"]], ["playstation-vita-pch-2000", ["#323b4b", "#0c111c"]], ["neo-geo-pocket", ["#232f44"]], ["neo-geo-pocket-color", ["#232f44"]], ["psp-go-psp-n1000", ["#323842"]]] as const;
const DARK = ["#222f43"];
const DEEP = ["#0c111c", "#222f43"];
const NAS: readonly (readonly [key: string, usb: readonly string[], ethernet: readonly string[]])[] = [
  ...["ds118", "ds119j", "ds120j"].map((model) => [model, DARK, DARK] as const),
  ...["ds218j", "ds218play", "ds220j"].map((model) => [model, DEEP, DARK] as const),
  ["ds720-plus", DEEP, DEEP],
];
const SOCKET_TONES: Readonly<Record<string, readonly string[]>> = {
  ...Object.fromEntries(EARPHONES.map(([host, tones]) => [`${host} headphones`, tones])),
  ...Object.fromEntries(NAS.flatMap(([model, usb, ethernet]) => [[`synology-${model} usb-a`, usb], [`synology-${model} ethernet`, ethernet]])),
  "airpods-max lightning": ["#212d42"],
  "banana-pi-bpi-r64 usb-a": ["#2d384c"],
  "banana-pi-bpi-r64 ethernet": ["#323842", "#2d384c"],
  "banana-pi-bpi-w2 headphones": ["#54575b", "#393d45"],
  "xserve-g4-cluster-node firewire-400": ["#182132"],
  "xserve-g5-cluster-node firewire-400": ["#182132"],
  ...Object.fromEntries(["xserve-slot-load", "xserve-g4-cluster-node", "xserve-g5", "xserve-g5-cluster-node", "xserve-late-2006"].map((host) => [`${host} usb-a`, ["#182132"]])),
  ...Object.fromEntries(["xserve-late-2006", "xserve-early-2008", "xserve-2009"].map((host) => [`${host} ethernet`, ["#182132"]])),
  // with a cable in, this console's thin front edge is one shade off as well
  "xbox-one-s usb-a": ["#8d9096"], "xbox-one-s hdmi": ["#8d9096"], "xbox-one-s ethernet": ["#141c2d", "#8d9096"], "xbox-one-s toslink": ["#141c2d", "#8d9096"],
  "xserve-slot-load vga": ["#182132"],
  "pc-engine-duo-turboduo headphones": ["#18202f", "#1a1e24"], "pc-engine-gt-turboexpress headphones": ["#243044", "#263144", "#113334"], "valve-steam-deck-lcd headphones": ["#0b111b"],
  "computer-tv-game rca": ["#18101b"], "sony-hitbit-hb-75 centronics-36": ["#18202f"], "panasonic-fs-a1gt-turbor centronics-36": ["#ff4b4b"],
  "sony-hitbit-hb-75 rca": ["#18202f"], "amazon-fire-tv-cube-1st-generation headphones": ["#0d121d", "#161f30"], "amazon-fire-tv-cube-3rd-generation headphones": ["#0d121d", "#161f30"],
  "valve-steam-deck-oled headphones": ["#0b111b"], "rio-pmp300 headphones": ["#283345", "#263144", "#243044"], "sony-mz-1 headphones": ["#0d121c"],
  "creative-zen-micro headphones": ["#383242", "#1e2126"], "iriver-h320 headphones": ["#1e2126", "#404650", "#1f1118"], "apple-bandai-pippin headphones": ["#212429", "#32363f"], "iriver-h320 usb-a": ["#404650"], "iriver-h320 mini-usb": ["#404650"], "roku-streambar-pro-9101 hdmi": ["#f4f7ff"], "roku-streambar-pro-9101 toslink": ["#f4f7ff"], "sandisk-sansa-clip headphones": ["#1b4c6f"],
  // slivers a pixel wide, lost as the cord or plug makes the drawing smaller
  "mechanical-keyboard-compact usb-c": ["#1a2232"], "dial-up-modem db-25": ["#0e101b"], "pocket-tube-television headphones": ["#51565e"],
};

// in parts, so that no one test grows with the catalogue
const PARTS_OF_HOSTS = Array.from({ length: 96 }, (_, part) => ({ part: part + 1, some: HOSTS.filter((_, i) => i % 96 === part) }));

export function fitParts(from: number, to: number) {
  test.each(PARTS_OF_HOSTS.filter(({ part }) => part >= from && part <= to))("an object in a place takes no part away from the drawing of its host ($part of 96)", ({ some }) => {
    const fills = (svg: string) => new Set([...svg.matchAll(/fill="(#[0-9a-f]{6})"/g)].map(([, fill]) => fill));
    // with a cartridge in, the Famicom is seen from lower down, and its vents lie behind the red band
    // and with its mouse beside it the Amiga 1000 is drawn smaller, too small for the lamp on its front
    const hidden: Readonly<Record<string, readonly string[]>> = {
      "family-computer-famicom cartridge": ["#141c2d"], "vectrex storage": ["#141c2d", "#161f30"], "vectrex controller-1": ["#151e2f", "#68838a"], "vectrex controller-2": ["#151e2f", "#68838a"], "amiga-1000 mouse": ["#d3201c"], ...GAMECUBE_TONES, ...SOCKET_TONES,
      // the well of the tracker is seen only with its steel back off
      "apple-airtag-1st-generation back": ["#38404f"],
      "apple-airtag-2nd-generation back": ["#38404f"],
      // a cell covers the dark of its empty place, and the Pilot's cover covers its cells
      "xbox-360-aa-holder cell-2": ["#0c111c"], "pilot-1000 battery": ["#54423c"],
      // with its cell lifted out the Palm III is drawn a little smaller, too small for one facet by its cover's pin
      "palm-iii cell-1 open=1": ["#343e4f"],
      // the cartridge stands over the top loader's open slot; with a pad in front, it and the small Super NES are drawn smaller and lose their darkest small shades
      "nes-101-top-loader cartridge": ["#182132", "#0e141e", "#263247"],
      "nes-101-top-loader controller-1": ["#1a1e24", "#182132", "#0e141e", "#263247", "#0b111b"], "nes-101-top-loader controller-2": ["#1a1e24", "#182132", "#0e141e", "#263247", "#0b111b"],
      "super-nes-sns-101 controller-1": ["#1e1f44"], "super-nes-sns-101 controller-2": ["#1e1f44"],
      // the Super Famicom, drawn smaller beside a pad on its full cord, loses one hairline of shade
      "super-famicom controller-1": ["#181c23"], "super-famicom controller-2": ["#181c23"],
      // the cord stands out behind the Xserve, which is drawn smaller and loses its darkest small shade
      ...Object.fromEntries(["xserve-late-2006", "xserve-early-2008", "xserve-2009"].map((host) => [`${host} mains-c14`, ["#182132"]])),
      // what is under a cover or a battery door is seen only with it off
      "nokia-3310 front": ["#2e333b"], "nokia-3310 back": ["#2e333b", "#1e2126", "#404650", "#222834"],
      // the shut cover of the m100 and its sisters hides the writing strip and the keys' rims
      ...Object.fromEntries(["palm-m100", "palm-m105", "palm-m125", "palm-m130"].map((host) => [`${host} cover`, ["#647960", "#1f212b"]])),
    };
    for (const host of some)
      for (const [name, place] of Object.entries(placesOf(host)))
        for (const object of place.takes)
          for (const open of place.under ? [0, 1] : [0]) {
            // compare the same lid or door position, with the device's own object giving way
            const fitted = settled(host, { wire: "none", open, with: { [name]: object } });
            const alone = buildDevice(host, { wire: "none", open: fitted?.open, ...(place.own ? { with: { [name]: "none" } } : {}) });
            const now = fills(buildDevice(host, fitted).svg());
            assert.deepEqual([...fills(alone.svg())].filter((fill) => !now.has(fill)), hidden[`${host} ${name} open=${open}`] ?? hidden[`${host} ${name}`] ?? [], `${host} ${name} open=${open}`);
          }
  });
}
