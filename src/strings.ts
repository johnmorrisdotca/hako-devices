// Every word the elements say themselves, in English and Japanese: a ruler's spoken name, the name of a machine with no name of
// its own, a machine still to be drawn, and the tilt button. A machine's own name is a product name and is never translated.
// `docs/strings-ja.md` lists the two side by side and is made from this file by a test.

export type HakoLanguage = "en" | "ja";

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

export const HAKO_STRINGS: Readonly<Record<HakoLanguage, HakoStrings>> = { en: EN, ja: JA };

/** The language a tag such as `ja`, `ja-JP` or `en-GB` asks for: Japanese for any `ja`, English for anything else. */
export function hakoLanguageOf(tag: string | null | undefined): HakoLanguage {
  return (tag ?? "").toLowerCase().startsWith("ja") ? "ja" : "en";
}

/** A line of a language's table with its braces filled in; a brace with no value is left as it is. */
export function hakoSay(language: HakoLanguage, name: keyof HakoStrings, values: Readonly<Record<string, string | number>> = {}): string {
  return HAKO_STRINGS[language][name].replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}
