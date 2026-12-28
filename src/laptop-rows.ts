// The laptops that are drawn from a row of the laptop builder: key, name, size and sockets.
import type { Size } from "./parts.ts";
import type { PortKind } from "./catalogue.ts";

export const LAPTOP_ROWS: readonly (readonly [string, string, Size, Partial<Record<PortKind, number>>])[] = [
  ["macbook-pro-13-inch-2016-four-thunderbolt-3-ports", "MacBook Pro (13-inch, 2016, Four Thunderbolt 3 ports)", [304, 212, 15], { thunderbolt: 4, audio: 1 }],
  ["macbook-pro-13-inch-2016-two-thunderbolt-3-ports", "MacBook Pro (13-inch, 2016, Two Thunderbolt 3 ports)", [304, 212, 15], { thunderbolt: 2, audio: 1 }],
  ["macbook-pro-13-inch-2019-two-thunderbolt-3-ports", "MacBook Pro (13-inch, 2019, Two Thunderbolt 3 ports)", [304, 212, 15], { thunderbolt: 2, audio: 1 }],
  ["macbook-pro-13-inch-2020-four-thunderbolt-3-ports", "MacBook Pro (13-inch, 2020, Four Thunderbolt 3 ports)", [304, 212, 16], { thunderbolt: 4, audio: 1 }],
  ["macbook-pro-13-inch-2020-two-thunderbolt-3-ports", "MacBook Pro (13-inch, 2020, Two Thunderbolt 3 ports)", [304, 212, 16], { thunderbolt: 2, audio: 1 }],
  ["macbook-pro-15-inch-2016", "MacBook Pro (15-inch, 2016)", [349, 241, 16], { thunderbolt: 4, audio: 1 }],
  ["macbook-pro-16-inch-2019", "MacBook Pro (16-inch, 2019)", [358, 246, 16], { thunderbolt: 4, audio: 1 }],
  ["macbook-pro-retina-13-inch-late-2012", "MacBook Pro (Retina, 13-inch, Late 2012)", [314, 219, 19], { thunderbolt: 2, "usb-a": 2, hdmi: 1, "sd-card": 1, power: 1, audio: 1 }],
  ["macbook-pro-retina-13-inch-late-2013", "MacBook Pro (Retina, 13-inch, Late 2013)", [314, 219, 18], { thunderbolt: 2, "usb-a": 2, hdmi: 1, "sd-card": 1, power: 1, audio: 1 }],
  ["macbook-pro-retina-15-inch-mid-2012", "MacBook Pro (Retina, 15-inch, Mid 2012)", [359, 247, 18], { thunderbolt: 2, "usb-a": 2, hdmi: 1, "sd-card": 1, power: 1, audio: 1 }],
  ["macbook-13-inch-aluminum-late-2008", "MacBook (13-inch, Aluminum, Late 2008)", [325, 227, 24], { "usb-a": 2, displayport: 1, ethernet: 1, power: 1, audio: 2 }],
  ["macbook-pro-13-inch-mid-2010", "MacBook Pro (13-inch, Mid 2010)", [325, 227, 24], { "usb-a": 2, thunderbolt: 1, ethernet: 1, "sd-card": 1, power: 1, audio: 1 }],
  ["macbook-pro-15-inch-late-2008", "MacBook Pro (15-inch, Late 2008)", [364, 249, 24], { "usb-a": 2, ethernet: 1, power: 1, audio: 1, displayport: 1 }],
  ["macbook-pro-15-inch-mid-2010", "MacBook Pro (15-inch, Mid 2010)", [364, 249, 24], { "usb-a": 2, thunderbolt: 1, ethernet: 1, "sd-card": 1, power: 1, audio: 1 }],
  ["macbook-pro-17-inch-mid-2010", "MacBook Pro (17-inch, Mid 2010)", [393, 267, 25], { "usb-a": 3, thunderbolt: 1, ethernet: 1, power: 1, audio: 2 }],
  ["macbook-pro-original", "MacBook Pro (original)", [357, 243, 26], { "usb-a": 2, ethernet: 1, power: 1, audio: 2 }],
  ["macbook-13-inch-late-2006", "MacBook (13-inch, Late 2006)", [325, 227, 28], { "usb-a": 2, ethernet: 1, power: 1, audio: 2 }],
  ["macbook-13-inch-late-2009", "MacBook (13-inch, Late 2009)", [330, 232, 27], { "usb-a": 2, displayport: 1, ethernet: 1, power: 1, audio: 1 }],
  ["macbook-retina-12-inch-early-2015", "MacBook (Retina, 12-inch, Early 2015)", [280, 197, 13], { "usb-c": 1, audio: 1 }],
  ["macbook-air-early-2008", "MacBook Air (Early 2008)", [325, 227, 19], { "usb-a": 1, displayport: 1, power: 1, audio: 1 }],
  ["macbook-air-11-inch-late-2010", "MacBook Air (11-inch, Late 2010)", [300, 192, 17], { "usb-a": 2, thunderbolt: 1, power: 1, audio: 1 }],
  ["macbook-air-13-inch-late-2010", "MacBook Air (13-inch, Late 2010)", [325, 227, 17], { "usb-a": 2, thunderbolt: 1, "sd-card": 1, power: 1, audio: 1 }],
  ["macbook-air-retina-13-inch-2018", "MacBook Air (Retina, 13-inch, 2018)", [304, 212, 16], { thunderbolt: 2, audio: 1 }],
  ["macbook-air-m1-2020", "MacBook Air (M1, 2020)", [304, 212, 16], { thunderbolt: 2, audio: 1 }],
  ["macbook-air-15-inch-m2-2023", "MacBook Air (15-inch, M2, 2023)", [340, 238, 11], { thunderbolt: 2, power: 1, audio: 1 }],
];
