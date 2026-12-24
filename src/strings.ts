// Every word the elements say themselves, in English, Japanese and French: a ruler's spoken name, the name of a machine with no name of
// its own, a machine still to be drawn, and the tilt button. A machine's own name is a product name and is never translated.
// `docs/strings-ja.md` and `docs/strings-fr.md` list each beside the English and are made from this file by a test.

import { FR } from "./strings-fr.data.ts";

/**
 * A language the elements speak: English, Japanese or French.
 *
 * @example
 * ```ts
 * import type { HakoLanguage } from "@johnmorrisdotca/hako-devices";
 * const language: HakoLanguage = "ja";
 * console.log(language); // ja
 * ```
 */
export type HakoLanguage = "en" | "ja" | "fr";

const EN = {
  ruler: "A ruler {mm} millimetres long",
  assembled: "An assembled machine",
  comingSoon: "{name}: coming soon",
  tiltToTurn: "Tilt to turn",
};

/**
 * The words the elements say themselves, in one language.
 *
 * @example
 * ```ts
 * import { HAKO_STRINGS, type HakoStrings } from "@johnmorrisdotca/hako-devices";
 * const english: HakoStrings = HAKO_STRINGS.en;
 * console.log(english.tiltToTurn); // Tilt to turn
 * ```
 */
export type HakoStrings = { [Name in keyof typeof EN]: string };

const JA: HakoStrings = {
  ruler: "長さ{mm}ミリメートルの定規",
  assembled: "組み立てたマシン",
  comingSoon: "{name}：準備中",
  tiltToTurn: "傾けて回す",
};

/**
 * Every language's words. A `{name}` in braces is filled in by `hakoSay`.
 *
 * @example
 * ```ts
 * import { HAKO_STRINGS } from "@johnmorrisdotca/hako-devices";
 * console.log(HAKO_STRINGS.en.ruler); // A ruler {mm} millimetres long
 * ```
 */
export const HAKO_STRINGS: Readonly<Record<HakoLanguage, HakoStrings>> = { en: EN, ja: JA, fr: FR };

/**
 * The language a tag such as `ja`, `fr-CA` or `en-GB` asks for: Japanese for any `ja`, French for any `fr`, English for anything else.
 *
 * @param tag A language tag, such as `ja` or `fr-CA`.
 * @returns `"ja"`, `"fr"` or `"en"`. English for any other tag, and for `null` or `undefined`.
 * @example
 * ```ts
 * import { hakoLanguageOf } from "@johnmorrisdotca/hako-devices";
 * console.log(hakoLanguageOf("ja-JP"), hakoLanguageOf("de"), hakoLanguageOf(null)); // ja en en
 * ```
 */
export function hakoLanguageOf(tag: string | null | undefined): HakoLanguage {
  const lower = (tag ?? "").toLowerCase();
  return lower.startsWith("ja") ? "ja" : lower.startsWith("fr") ? "fr" : "en";
}

/**
 * A line of a language's table with its braces filled in; a brace with no value is left as it is.
 *
 * @param language The language to say it in.
 * @param name Which line.
 * @param values What goes in the braces.
 * @returns The line with its braces filled in. A brace with no value stays as it is.
 * @example
 * ```ts
 * import { hakoSay } from "@johnmorrisdotca/hako-devices";
 * console.log(hakoSay("en", "ruler", { mm: 200 })); // A ruler 200 millimetres long
 * ```
 */
export function hakoSay(language: HakoLanguage, name: keyof HakoStrings, values: Readonly<Record<string, string | number>> = {}): string {
  return HAKO_STRINGS[language][name].replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}
