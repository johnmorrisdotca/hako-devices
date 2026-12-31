import { appleDesignKeyboard, appleKeyboardAluminium, lisaKeyboard, newtonKeyboard, appleKeyboardII, appleKeyboardM0116, appleKeyboardWhite, appleProKeyboard, appleUsbKeyboard, appleWirelessKeyboard2007, magicKeyboard2015, magicKeyboard2021, magicKeyboardNumeric, desktopBusKeyboard, extendedKeyboard, extendedKeyboardII, macNumericKeypad, macPlusKeyboard } from "./apple-keyboards.ts";
// The small machines described as solids, by their catalogue keys. Each is made when it is asked for.
import { desktopBusMouse, desktopBusMouseII, lisaMouse, macintoshMouse, magicMouse1, magicMouse2, magicMouse3, mightyMouse, mouseII, mouseIIe, proMouse } from "./apple-mice.ts";
import { CAST_GOOGLE_TV_GADGETS } from "./cast-google-tv.ts";
import { FIRE_TV_GADGETS } from "./cast-fire-tv.ts";
import { TABLETOP_GADGETS } from "./game-and-watch-tabletop.ts";
import { PANORAMA_GADGETS } from "./game-and-watch-panorama.ts";
import { GOLD_GADGETS } from "./game-and-watch-gold.ts";
import { UPRIGHT_WATCH_GADGETS } from "./game-and-watch-upright.ts";
import { SWITCH_2 } from "./switch-2.ts";
import { COLOR_TV_GAMES } from "./consoles-tv-game.ts";
import { UPRIGHT_GADGETS } from "./handhelds-upright.ts";
import { DS_GADGETS } from "./handhelds-ds.ts";
import { ADVANCE_GADGETS } from "./handhelds-advance.ts";
import { NINTENDO_LATE } from "./consoles-nintendo-late.ts";
import type { Making } from "../doors.ts";
import { amiga1000, amigaKeyboard, amigaMouse } from "./amiga-1000.ts";
import { theA500Mini, theC64Mini } from "./retro-minis.ts";
import { miniJoystick } from "./retro-joystick.ts";
import { miniMouse } from "./retro-mouse.ts";
import { miniGamepad } from "./retro-gamepad.ts";
import { CALCULATOR_GADGETS } from "./calculators.ts";
import { PRINTERS } from "./printers.ts";
import { graphing } from "./calculators-ti.ts";
import { famicomCartridge, gameBoyCartridge, superFamicomCartridge } from "./cartridges.ts";
import { CLASSIC_CARTRIDGES } from "./cartridges-classic.ts";
import { atari2600Cartridge, atari7800Cartridge, gameBoyAdvanceCartridge } from "./cartridges-pocket.ts";
import { gameGearCartridge, masterSystemCartridge, megaDriveCartridge } from "./cartridges-sega.ts";
import { n64Cartridge, nesCartridge, snesCartridge } from "./cartridges-western.ts";
import { nintendo3ds, nintendoDs } from "./clamshells.ts";
import { intellivision } from "./consoles-american.ts";
import { atari2600, atari2600Black, atari2600HeavySixer, atari2600LightSixer } from "./atari-2600.ts";
import { atari2600Jr } from "./atari-2600-jr.ts";
import { atari400 } from "./atari-400.ts";
import { atari5200TwoPort } from "./atari-5200-two-port.ts";
import { atari800 } from "./atari-800.ts";
import { atariPortfolio } from "./atari-portfolio.ts";
import { sonyD50 } from "./sony-d-50.ts";
import { sonyMzRh1 } from "./sony-mz-rh1.ts";
import { ti994a } from "./ti-99-4a.ts";
import { atari520ST } from "./atari-520st.ts";
import { atari800XL } from "./atari-800xl.ts";
import { atariJaguar } from "./atari-jaguar.ts";
import { atariLynx } from "./atari-lynx.ts";
import { atariLynxII } from "./atari-lynx-ii.ts";
import { atari5200, atari7800 } from "./consoles-atari.ts";
import { amigaCd32 } from "./consoles-commodore.ts";
import { famicom, nes } from "./consoles-early.ts";
import { dreamcast } from "./consoles-dreamcast.ts";
import { gamecube } from "./consoles-gamecube.ts";
import { xboxOne, xboxSlab, xboxTower } from "./consoles-modern.ts";
import { ORIGINAL_XBOX } from "./xbox-original.ts";
import { aaHolder, hardDrive, xbox360, xbox360Controller } from "./xbox-360.ts";
import { coreGrafx, coreGrafxTwo, pcEngine, turboGrafx } from "./consoles-nec.ts";
import { superFamicom, wii } from "./consoles-nintendo.ts";
import { WII_U, WII_U_DRAFTS } from "./wii-u.ts";
import { masterSystem, saturn } from "./consoles-sega.ts";
import { sg1000, sg1000Joystick } from "./consoles-sg.ts";
import { cdx, nomad, thirtyTwoX } from "./consoles-sega-portable.ts";
import { genesisThree, masterSystemTwo, megaDriveTwo } from "./consoles-sega-late.ts";
import { markThree, sg1000Two } from "./consoles-sg-wide.ts";
import { intellivisionCartridge, intellivisionController } from "./intellivision-parts.ts";
import { airTagKeyRing, pencil2, pencilUsbC } from "./apple-pencils.ts";
import { ps2, ps4 } from "./consoles-sony.ts";
import { PLAYSTATION } from "./playstation.ts";
import { portal } from "./playstation-portal.ts";
import { psp2000, psp3000, pspStreet } from "./playstation-portables.ts";
import { pspGo } from "./playstation-slide.ts";
import { classic, pocketStation } from "./playstation-classic.ts";
import { ps4Pro, ps4Slim } from "./playstation-stacks.ts";
import { ps5Digital, ps5Pro } from "./playstation-towers.ts";
import { POWER_MAC } from "./power-mac.ts";
import { famicomControllerOne, famicomControllerTwo } from "./controllers-famicom.ts";
import { dreamcastController } from "./controllers-dreamcast.ts";
import { dualsense } from "./controllers-dualsense.ts";
import { dualshock3, dualshock4, ps3Cable, ps4Cable } from "./dualshock-pads.ts";
import { gamecubeController } from "./controllers-gamecube.ts";
import { NINTENDO_PADS, SWITCH_PRO_DRAFTS, WII_DRAFTS } from "./nintendo-pads.ts";
import { nesController, snesController, superFamicomController } from "./controllers-nintendo.ts";
import { dualshock, playstationController } from "./controllers-sony.ts";
import { HOME_DESK_GADGETS } from "./home-desk.ts";
import { APPLE_GADGETS } from "./apple.ts";
import { CLAMSHELL_IBOOKS, IBOOK } from "./ibook.ts";
import { wiredEarphones } from "./wired-earphones.ts";
import { QUICKTAKE } from "./quicktake.ts";
import { POCKET_GADGETS, POCKET_OBJECTS } from "./pockets.ts";
import { FLAT_CONSOLES } from "./flat-consoles.ts";
import { LATER_CONSOLES } from "./consoles-later.ts"; import { SNK_NEC_CONSOLES } from "./consoles-snk-nec.ts"; import { RETRO_COMPUTERS } from "./computers-retro.ts"; import { KEYBOARD_COMPUTERS } from "./computers-keyboards.ts"; import { MSX_COMPUTERS } from "./computers-msx.ts"; import { ADDON_CONSOLES } from "./consoles-addons.ts"; import { IBM_COMPUTERS } from "./computers-ibm.ts"; import { MSX_TWO_COMPUTERS } from "./computers-msx-two.ts"; import { BOX_COMPUTERS } from "./computers-boxes.ts"; import { SLATE_CALCULATORS } from "./calculators-slates.ts"; import { EIGHT_CONSOLES } from "./consoles-eight.ts"; import { NINE_CONSOLES } from "./consoles-nine.ts"; import { PDA_HANDHELDS } from "./handhelds-pda.ts"; import { DESK_PERIPHERALS } from "./desk-peripherals.ts"; import { EARLY_THINKPADS } from "./computers-thinkpad-early.ts"; import { FIRST_COMPUTERS } from "./computers-first.ts"; import { SHELF_CONSOLES } from "./consoles-shelf.ts"; import { WOOD_CONSOLES } from "./consoles-wood.ts"; import { RECENT_HANDHELDS } from "./handhelds-recent.ts"; import { MORE_POCKET_CALCULATORS } from "./calculators-pocket-two.ts"; import { DESK_CALCULATORS } from "./calculators-desk.ts"; import { FIRST_PLAYERS } from "./players-first.ts"; import { FIRST_ODDMENTS } from "./oddments-first.ts"; import { NSERIES_PHONES } from "./phones-nseries.ts"; import { LATER_PHONES } from "./phones-later.ts"; import { RECENT_LAPTOPS } from "./laptops-recent.ts"; import { LARGE_THINGS } from "./large-things.ts"; import { ODD_SINGLES } from "./odd-singles.ts";
import { PACKS } from "../../laptop-moving.ts";
import { laptopBattery } from "../laptop-battery.ts";
import { DISC_SHELLS } from "./disc-shells.ts";
import { DISCS } from "./discs.ts";
import { FLOPPIES } from "./floppies.ts";
import { GAME_CARDS } from "./game-cards.ts";
import { gameBoyColor, gameBoyPocket } from "./handhelds.ts";
import { gameGear } from "./handhelds-wide.ts";
import { advanceDoor, gameBoyAdvance } from "./game-boy-advance.ts";
import { leftJoyCon, rightJoyCon } from "./joy-con.ts";
import { joyGrip, joyPair } from "./joy-con-grip.ts";
import { nintendoSwitch } from "./switch.ts";
import { switchLite } from "./switch-lite.ts";
import { steamDeck } from "./steam-deck.ts";
import { deckAdapter } from "./steam-power.ts";
import { steamController } from "./steam-controller.ts";
import { batteryCover } from "./steam-batteries.ts";
import { aaCell, controllerCable, extension, receiver } from "./steam-accessories.ts";
import { BOARDS } from "./boards.ts"; import { LATER_FROM_ABOVE, LATER_GADGETS } from "./drawn-later.ts";
import { picoTwo } from "./pico-2.ts";
import { picoWireless } from "./pico-w.ts";
import { piOneA, piOneB, piOnePlus } from "./pi-one.ts";
import { CLOCKS } from "./clocks.ts"; import { HOME } from "./home.ts"; import { DESK_GEAR } from "./desk-gear.ts"; import { RETRO_HOME } from "./retro-home.ts"; import { STREET } from "./street-machines.ts"; import { cmFive, cmOne } from "./compute-ends.ts";
import { lePotato } from "./le-potato.ts";
import { teensyFour } from "./teensy.ts";
import { unoMinima, unoR3, unoWifi } from "./uno.ts";
import { cmFour, cmThree, cmThreePlus } from "./compute-modules.ts";
import { beagleBoard, beagleBoardXm, beagleBoneAi } from "./beagleboards.ts";
import { jetsonAgxOrin, jetsonAgxThor } from "./jetson-kits.ts";
import { jetsonNano, jetsonOrinNano, jetsonOrinNx, jetsonTxTwo } from "./jetson-modules.ts";
import { shieldTv, shieldTvPro } from "./shield-tv.ts";
import { bananaM1 } from "./banana-m1.ts";
import { bananaM6 } from "./banana-m6.ts";
import { bananaM4, bananaM5 } from "./banana-modern.ts";
import { bananaMagic, bananaP2, bananaZero } from "./banana-small.ts";
import { bananaBerry, bananaM3, bananaUltra } from "./banana-wide.ts";
import { orangePrime, orangeR1 } from "./orange-pi.ts";
import { orangeRv, orangeUltra } from "./orange-pi-five.ts";
import { beaglePlay } from "./beagle-play.ts";
import { beagleBlack, beagleBone } from "./beagle-bone.ts";
import { bananaS64 } from "./banana-pi-s64.ts";
import { DISC_CASES } from "./disc-cases.ts";
import { APPLE_SMALL } from "./apple-small.ts";
import { BATTERIES } from "./batteries.ts";
import { BRANDED_ART } from "./branded-cells.ts";
import { CANDYBAR_GADGETS } from "./candybars.ts";
import { BLACKBERRY_GADGETS } from "./blackberry.ts";
import { FOLDING_GADGETS } from "./foldings.ts";
import { NOKIA_MOVING } from "./nokia-moving.ts";
import { adjustableKeyboard } from "./apple-adjustable.ts";
import { RAM } from "./ram.ts";
import { REELS } from "./reels.ts";
import { REMOTES } from "./remotes.ts";
import { SECURITY_KEYS } from "./security-keys.ts";
import { SSDS } from "./ssds.ts";
import { GOPROS } from "./gopro.ts";
import { housing } from "./gopro-housing.ts";
import { GOPROS_4 } from "./gopro4.ts";
import { GOPROS_5 } from "./gopro5.ts";
import { GOPROS_EARLY } from "./gopro-early.ts";
import { GOPRO_MAX } from "./gopro-max.ts";
import { OSMOS } from "./osmo-action.ts";
import { INSTA360S } from "./insta360.ts";
import { INSTA360_ONES } from "./insta360-one.ts";
import { MEDIA_CARDS } from "./media-cards.ts";
import { MEMORY_CARDS } from "./memory-cards.ts";
import { macKeyboard, roundMouse } from "./pointing.ts";
import { kindle, kindleBattery } from "./readers.ts";
import { RECORDS } from "./records.ts";
import { theSpectrum, zxSpectrum } from "./spectrum.ts";
import { chromecast } from "./streaming.ts";
import { NAS_GADGETS } from "./nas-tower.ts";
import { TAPES } from "./tapes.ts";
import { CABLES, CABLE_OBJECTS } from "./cables.ts";
import { USB_ADAPTERS } from "./usb-adapters.ts";
import { USB_STICKS } from "./usb-sticks.ts";
import { vectrex, vectrexController } from "./vectrex.ts";
import { COLOUR_WATCH_GADGETS } from "./game-and-watch-colour.ts";
import { FOLD_GADGETS } from "./folding-handhelds.ts";
import { SLAB_2DS_GADGETS } from "./nintendo-2ds.ts";
import { GAME_AND_WATCH_GADGETS } from "./game-and-watch.ts";
import { MULTI_GADGETS, SIDE_GADGETS } from "./game-and-watch-multi.ts";
import { XSERVE_GADGETS } from "./xserve.ts";
import { MESSAGEPAD_110_GADGETS } from "./messagepad-110.ts";
import { SILVER_GADGETS } from "./game-and-watch-silver.ts";
import { CAST_PUCK_GADGETS } from "./cast-pucks.ts";
import { APPLE_TV_GADGETS } from "./apple-tv.ts"; import { SQUARE_BOX_GADGETS } from "./square-boxes.ts";

/** The machines looked at from above whatever their height, because their face is their top: a pad whose grips hang down and whose sticks stand up. */
export const FROM_ABOVE: ReadonlySet<string> = new Set([
  "rpi-pico-2", "rpi-cm3", "rpi-cm3-plus", "rpi-cm4",
  "beagleboard-org-beagleboard", "beagleboard-org-beagleboard-xm", "beagleboard-org-beaglebone-ai",
  "nvidia-jetson-nano", "nvidia-jetson-tx2", "nvidia-jetson-orin-nano", "nvidia-jetson-orin-nx",
  "nvidia-jetson-agx-orin", "nvidia-jetson-agx-thor", "nvidia-shield-tv-2019", "nvidia-shield-tv-pro-2019",
  "rpi-pico-w", "rpi-cm1", "rpi-cm5", "rpi-1-model-a", "rpi-1-model-b", "rpi-1-model-a-plus",
  "arduino-uno-r3", "arduino-uno-r4-minima", "arduino-uno-r4-wifi", "teensy-4-1", "libre-le-potato",
  "banana-pi-bpi-m1", "banana-pi-bpi-m2-zero", "banana-pi-bpi-m2-ultra", "banana-pi-bpi-m2-berry", "banana-pi-bpi-m2-magic",
  "banana-pi-bpi-m3", "banana-pi-bpi-m4", "banana-pi-bpi-m5", "banana-pi-bpi-m6", "banana-pi-bpi-p2-zero",
  "orange-pi-r1", "orange-pi-prime", "orange-pi-rv", "orange-pi-5-ultra",
  "beagleboard-org-beagleplay", "beagleboard-org-beaglebone", "beagleboard-org-beaglebone-black",
  "banana-pi-bpi-s64-core",
  "valve-steam-deck-lcd",
  "steam-controller",
  "dualshock", "nintendo-gamecube-controller", "dreamcast-controller", "dualsense", "dualshock-4", "dualshock-3", "xbox-controller-duke", "xbox-controller-s", "xbox-360-controller",
  "wii-u-pro-controller", "wii-u-gamepad",
  "wii-remote", "wii-remote-battery-door", "wii-remote-strap", "wii-classic-controller",
  "vectrex-controller",
  "thec64-mini-joystick", "thea500-mini-gamepad", "thea500-mini-mouse", "sg-1000-joystick", "intellivision-hand-controller", ...LATER_FROM_ABOVE,
]);

export const GADGETS: Readonly<Record<string, Making>> = {
  ...NAS_GADGETS,
  ...APPLE_TV_GADGETS, ...SQUARE_BOX_GADGETS,
  ...CAST_PUCK_GADGETS,
  ...GAME_AND_WATCH_GADGETS,
  ...SILVER_GADGETS,
  ...COLOUR_WATCH_GADGETS,
  ...FOLD_GADGETS,
  ...CAST_GOOGLE_TV_GADGETS,
  ...FIRE_TV_GADGETS,
  ...TABLETOP_GADGETS,
  ...PANORAMA_GADGETS,
  ...GOLD_GADGETS,
  ...UPRIGHT_WATCH_GADGETS,
  ...SWITCH_2,
  ...COLOR_TV_GAMES,
  ...UPRIGHT_GADGETS,
  ...DS_GADGETS,
  ...ADVANCE_GADGETS,
  ...NINTENDO_LATE,
  ...SLAB_2DS_GADGETS,
  ...MULTI_GADGETS,
  ...XSERVE_GADGETS,
  ...MESSAGEPAD_110_GADGETS,
  ...SIDE_GADGETS,
  ...PRINTERS,
  ...GOPROS,
  ...GOPROS_5,
  ...GOPROS_4,
  ...GOPROS_EARLY,
  ...GOPRO_MAX,
  ...OSMOS,
  ...INSTA360S,
  ...INSTA360_ONES,
  "gopro-hero-housing": housing,
  "google-chromecast-1st-generation": chromecast,
  "macintosh-keyboard": macKeyboard,
  "wired-earphones": wiredEarphones,
  "zx-spectrum-16k-48k": zxSpectrum,
  "the-spectrum-2024": theSpectrum,
  "apple-usb-mouse": roundMouse,
  "macintosh-plus-keyboard": macPlusKeyboard,
  "macintosh-numeric-keypad": macNumericKeypad,
  "apple-keyboard-m0116": appleKeyboardM0116,
  "apple-desktop-bus-keyboard": desktopBusKeyboard,
  "apple-keyboard-ii": appleKeyboardII,
  "apple-extended-keyboard": extendedKeyboard,
  "apple-extended-keyboard-ii": extendedKeyboardII,
  "apple-usb-keyboard": appleUsbKeyboard,
  "apple-pro-keyboard": appleProKeyboard,
  "apple-keyboard-white": appleKeyboardWhite,
  "apple-keyboard-aluminium": appleKeyboardAluminium,
  "lisa-keyboard": lisaKeyboard,
  "apple-adjustable-keyboard": adjustableKeyboard,
  "appledesign-keyboard": appleDesignKeyboard,
  "newton-keyboard": newtonKeyboard,
  "apple-wireless-keyboard-2007": appleWirelessKeyboard2007,
  "magic-keyboard-2015": magicKeyboard2015,
  "magic-keyboard-numeric": magicKeyboardNumeric,
  "magic-keyboard-2021": magicKeyboard2021,
  "apple-lisa-mouse": lisaMouse,
  "apple-macintosh-mouse": macintoshMouse,
  "apple-mouse-ii": mouseII,
  "apple-mouse-iie": mouseIIe,
  "apple-desktop-bus-mouse": desktopBusMouse,
  "apple-desktop-bus-mouse-ii": desktopBusMouseII,
  "apple-pro-mouse": proMouse,
  "apple-mighty-mouse": mightyMouse,
  "apple-magic-mouse-1st-generation": magicMouse1,
  "apple-magic-mouse-2nd-generation": magicMouse2,
  "apple-magic-mouse-3rd-generation": magicMouse3,
  "amazon-kindle": kindle,
  "amazon-kindle-battery": kindleBattery,
  "nintendo-entertainment-system-nes-001": nes,
  "family-computer-famicom": famicom,
  "super-famicom": superFamicom,
  ...ORIGINAL_XBOX,
  "xbox-360-controller": xbox360Controller,
  "xbox-360-aa-holder": aaHolder,
  "xbox-360-original": xbox360,
  "xbox-360-hard-drive": hardDrive,
  "xbox-one": xboxOne,
  "xbox-series-x": xboxTower,
  "xbox-series-s": xboxSlab,
  "wii-rvl-001": wii,
  ...WII_U,
  "nintendo-gamecube": gamecube,
  dreamcast,
  "playstation-2-fat": ps2,
  "playstation-4-original": ps4,
  ...PLAYSTATION,
  pocketstation: pocketStation,
  "playstation-classic": classic,
  "psp-go-psp-n1000": pspGo,
  "psp-street-psp-e1000": pspStreet,
  "psp-slim-and-lite-psp-2000": psp2000,
  "psp-3000": psp3000,
  "playstation-portal": portal,
  "playstation-4-slim": ps4Slim,
  "playstation-4-pro": ps4Pro,
  "playstation-5-digital-edition": ps5Digital,
  "playstation-5-pro": ps5Pro,
  ...POWER_MAC,
  "game-boy-pocket-mgb-001": gameBoyPocket,
  "game-boy-color-cgb-001": gameBoyColor,
  "nintendo-ds-ntr-001": nintendoDs,
  "nintendo-3ds-ctr-001": nintendo3ds,
  "game-gear": gameGear,
  "game-boy-advance-agb-001": gameBoyAdvance,
  "nintendo-switch": nintendoSwitch,
  "nintendo-switch-lite": switchLite,
  "steam-deck-ac-adapter": deckAdapter,
  "steam-controller-battery-cover": batteryCover,
  "steam-controller-aa-cell": aaCell,
  "steam-controller-receiver": receiver,
  "master-system-original": masterSystem,
  "sg-1000": sg1000,
  "master-system-ii": masterSystemTwo,
  nomad,
  "multi-mega-genesis-cdx": cdx,
  "32x": thirtyTwoX,
  "mega-drive-genesis-model-2": megaDriveTwo,
  "genesis-3": genesisThree,
  "sg-1000-ii": sg1000Two,
  "sega-mark-iii": markThree,
  "sg-1000-joystick": sg1000Joystick,
  "apple-pencil-2nd-generation": pencil2,
  "apple-pencil-pro": pencil2,
  "apple-pencil-usb-c": pencilUsbC,
  "apple-airtag-key-ring": airTagKeyRing,
  "intellivision-cartridge": intellivisionCartridge,
  "intellivision-hand-controller": intellivisionController,
  "saturn-model-1": saturn,
  "pc-engine": pcEngine,
  "pc-engine-coregrafx": coreGrafx,
  "pc-engine-coregrafx-ii": coreGrafxTwo,
  "turbografx-16": turboGrafx,
  intellivision,
  "atari-2600-four-switch": atari2600,
  "atari-2600-darth-vader": atari2600Black,
  "atari-2600-jr": atari2600Jr,
  "atari-400": atari400,
  "atari-800": atari800,
  "atari-portfolio": atariPortfolio,
  "atari-800xl": atari800XL,
  "atari-520st": atari520ST,
  "atari-lynx-ii": atariLynxII,
  "atari-2600-light-sixer": atari2600LightSixer,
  "atari-2600-cx2600-heavy-sixer": atari2600HeavySixer,
  "atari-jaguar": atariJaguar,
  "atari-lynx": atariLynx,
  "atari-5200-four-port": atari5200,
  "atari-5200-two-port": atari5200TwoPort,
  "atari-7800": atari7800,
  "amiga-cd32": amigaCd32,
  "amiga-1000": amiga1000,
  "amiga-1000-keyboard": amigaKeyboard,
  "amiga-1000-mouse": amigaMouse,
  "thec64-mini": theC64Mini,
  "thec64-mini-joystick": miniJoystick,
  "thea500-mini-mouse": miniMouse,
  "playstation-controller": playstationController,
  dualshock,
  dualsense,
  "dualshock-4": dualshock4,
  "playstation-4-usb-cable": ps4Cable,
  "dualshock-3": dualshock3,
  "playstation-3-usb-cable": ps3Cable,
  "nintendo-gamecube-controller": gamecubeController,
  ...NINTENDO_PADS,
  "dreamcast-controller": dreamcastController,
  "nes-controller": nesController,
  "snes-controller": snesController,
  "super-famicom-controller": superFamicomController,
  "famicom-controller-1": famicomControllerOne,
  "famicom-controller-2": famicomControllerTwo,
  "super-famicom-cartridge": superFamicomCartridge,
  "game-boy-cartridge": gameBoyCartridge,
  "famicom-cartridge": famicomCartridge,
  "nes-cartridge": nesCartridge,
  "snes-cartridge": snesCartridge,
  "nintendo-64-cartridge": n64Cartridge,
  "mega-drive-cartridge": megaDriveCartridge,
  "master-system-cartridge": masterSystemCartridge,
  "game-gear-cartridge": gameGearCartridge,
  "atari-2600-cartridge": atari2600Cartridge,
  "game-boy-advance-cartridge": gameBoyAdvanceCartridge,
  "atari-7800-cartridge": atari7800Cartridge,
  ...CLASSIC_CARTRIDGES,
  ...DISCS,
  ...GAME_CARDS,
  ...DISC_SHELLS,
  ...TAPES,
  ...RECORDS,
  ...FLOPPIES,
  ...MEMORY_CARDS,
  ...MEDIA_CARDS,
  ...DISC_CASES,
  ...BOARDS, ...LATER_GADGETS,
  "rpi-pico-2": picoTwo,
  "rpi-cm3": cmThree,
  "rpi-cm3-plus": cmThreePlus,
  "rpi-cm4": cmFour,
  "beagleboard-org-beagleboard": beagleBoard,
  "beagleboard-org-beagleboard-xm": beagleBoardXm,
  "beagleboard-org-beaglebone-ai": beagleBoneAi,
  "nvidia-jetson-nano": jetsonNano,
  "nvidia-jetson-tx2": jetsonTxTwo,
  "nvidia-jetson-orin-nano": jetsonOrinNano,
  "nvidia-jetson-orin-nx": jetsonOrinNx,
  "nvidia-jetson-agx-orin": jetsonAgxOrin,
  "nvidia-jetson-agx-thor": jetsonAgxThor,
  "nvidia-shield-tv-2019": shieldTv,
  "nvidia-shield-tv-pro-2019": shieldTvPro,
  "rpi-cm1": cmOne,
  "rpi-cm5": cmFive,
  "rpi-pico-w": picoWireless,
  "rpi-1-model-a": piOneA,
  "rpi-1-model-b": piOneB,
  "rpi-1-model-a-plus": piOnePlus,
  "arduino-uno-r3": unoR3,
  "arduino-uno-r4-minima": unoMinima,
  "arduino-uno-r4-wifi": unoWifi,
  "teensy-4-1": teensyFour,
  "libre-le-potato": lePotato,
  "banana-pi-bpi-m1": bananaM1,
  "banana-pi-bpi-m2-zero": bananaZero,
  "banana-pi-bpi-m2-ultra": bananaUltra,
  "banana-pi-bpi-m2-berry": bananaBerry,
  "banana-pi-bpi-m2-magic": bananaMagic,
  "banana-pi-bpi-m3": bananaM3,
  "banana-pi-bpi-m4": bananaM4,
  "banana-pi-bpi-m5": bananaM5,
  "banana-pi-bpi-m6": bananaM6,
  "banana-pi-bpi-p2-zero": bananaP2,
  "orange-pi-r1": orangeR1,
  "orange-pi-prime": orangePrime,
  "orange-pi-rv": orangeRv,
  "orange-pi-5-ultra": orangeUltra,
  "beagleboard-org-beagleplay": beaglePlay,
  "beagleboard-org-beaglebone": beagleBone,
  "beagleboard-org-beaglebone-black": beagleBlack,
  "banana-pi-bpi-s64-core": bananaS64,
  ...RAM,
  ...REELS,
  ...REMOTES,
  ...APPLE_SMALL,
  ...BATTERIES,
  ...BRANDED_ART,
  ...SECURITY_KEYS,
  ...SSDS,
  ...USB_STICKS,
  ...USB_ADAPTERS,
  ...CABLES,
  ...CALCULATOR_GADGETS, ...CLOCKS, ...HOME, ...DESK_GEAR, ...RETRO_HOME, ...STREET,
  "ti-81": graphing("ti-81"),
  "ti-99-4a": ti994a,
  "sony-d-50": sonyD50,
  "sony-mz-rh1": sonyMzRh1,
  "ti-83-plus": graphing("ti-83-plus"),
  "ti-83-plus-silver-edition": graphing("ti-83-plus-silver-edition"),
  "ti-89": graphing("ti-89"),
  ...POCKET_GADGETS,
  ...FLAT_CONSOLES,
  ...LATER_CONSOLES, ...SNK_NEC_CONSOLES, ...RETRO_COMPUTERS, ...KEYBOARD_COMPUTERS, ...MSX_COMPUTERS, ...ADDON_CONSOLES, ...IBM_COMPUTERS, ...MSX_TWO_COMPUTERS, ...BOX_COMPUTERS, ...SLATE_CALCULATORS, ...EIGHT_CONSOLES, ...NINE_CONSOLES, ...PDA_HANDHELDS, ...DESK_PERIPHERALS, ...EARLY_THINKPADS, ...FIRST_COMPUTERS, ...SHELF_CONSOLES, ...WOOD_CONSOLES, ...RECENT_HANDHELDS, ...MORE_POCKET_CALCULATORS, ...DESK_CALCULATORS, ...FIRST_PLAYERS, ...FIRST_ODDMENTS, ...NSERIES_PHONES, ...LATER_PHONES, ...RECENT_LAPTOPS, ...LARGE_THINGS, ...ODD_SINGLES,
  ...CANDYBAR_GADGETS,
  ...BLACKBERRY_GADGETS,
  ...FOLDING_GADGETS,
  ...NOKIA_MOVING,
  ...APPLE_GADGETS,
  ...HOME_DESK_GADGETS,
  ...CLAMSHELL_IBOOKS,
  "lenovo-thinkpad-x220-battery": () => laptopBattery(PACKS["lenovo-thinkpad-x220"]),
  "lenovo-thinkpad-t440p-battery": () => laptopBattery(PACKS["lenovo-thinkpad-t440p"]),
  ...IBOOK,
  ...QUICKTAKE,
  "steam-controller-usb-cable": controllerCable,
  "steam-controller-extension": extension,
  "steam-controller": steamController,
  "valve-steam-deck-lcd": steamDeck,
  "thea500-mini": theA500Mini,
  "thea500-mini-gamepad": miniGamepad,
  vectrex,
  "vectrex-controller": vectrexController,
  ...SWITCH_PRO_DRAFTS,
  ...WII_U_DRAFTS,
  ...WII_DRAFTS,
  "game-boy-advance-battery-door": advanceDoor,
  "nintendo-switch-joy-con-left": leftJoyCon,
  "nintendo-switch-joy-con-right": rightJoyCon,
  "nintendo-switch-joy-con": joyPair,
  "nintendo-switch-joy-con-grip": joyGrip,
};

export const DRAFT_GADGETS: Readonly<Record<string, Making>> = {}; // standalone drawings awaiting review

/** What goes into a place of a device and has no drawing of its own in the catalogue yet: built only where it is put. */
export const OBJECTS: Readonly<Record<string, Making>> = {
  ...CABLE_OBJECTS,
  ...POCKET_OBJECTS,
  ...DRAFT_GADGETS,
};
