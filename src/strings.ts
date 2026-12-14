// Every word the elements say themselves, in English, Japanese and French: a ruler's spoken name, the name of a machine with no name of
// its own, a machine still to be drawn, and the tilt button. A machine's own name is a product name and is never translated.
// `docs/strings-ja.md` and `docs/strings-fr.md` list each beside the English and are made from this file by a test.

import { FR } from "./strings-fr.data.ts";

export type HakoLanguage = "en" | "ja" | "fr";

const EN = {
  ruler: "A ruler {mm} millimetres long",
  assembled: "An assembled machine",
  comingSoon: "{name}: coming soon",
  tiltToTurn: "Tilt to turn",
};

export type HakoStrings = { [Name in keyof typeof EN]: string };

const JA: HakoStrings = {
  ruler: "長さ{mm}ミリメートルの定規",
  assembled: "組み立てたマシン",
  comingSoon: "{name}：準備中",
  tiltToTurn: "傾けて回す",
};

export const HAKO_STRINGS: Readonly<Record<HakoLanguage, HakoStrings>> = { en: EN, ja: JA, fr: FR };

/** The language a tag such as `ja`, `fr-CA` or `en-GB` asks for: Japanese for any `ja`, French for any `fr`, English for anything else. */
export function hakoLanguageOf(tag: string | null | undefined): HakoLanguage {
  const lower = (tag ?? "").toLowerCase();
  return lower.startsWith("ja") ? "ja" : lower.startsWith("fr") ? "fr" : "en";
}

/** A line of a language's table with its braces filled in; a brace with no value is left as it is. */
export function hakoSay(language: HakoLanguage, name: keyof HakoStrings, values: Readonly<Record<string, string | number>> = {}): string {
  return HAKO_STRINGS[language][name].replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}
