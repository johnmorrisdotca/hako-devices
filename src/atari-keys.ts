// Code, key face, upper legend and width in key pitches.
export type Key = readonly [string, string, string?, number?];
type Rows = readonly (readonly Key[])[];

const letters = (row: string): Key[] => [...row].map((c) => [`Key${c}`, c]);
const digits = (shift: string): Key[] => [..."1234567890"].map((c, i) => [`Digit${c}`, c, shift[i]]);

export const eightBit: Rows = [
  [["Escape", "ESC"], ...digits('!"#$%&\'@()'), ["BracketLeft", "‹", "CLEAR"], ["BracketRight", "›", "INSERT"], ["Backspace", "BACK SPACE", "DELETE"], ["Pause", "BREAK"]],
  [["Tab", "TAB", "CLR SET", 1.5], ...letters("QWERTYUIOP"), ["Minus", "-", "↑ _"], ["Equal", "=", "↓ |"], ["Enter", "RETURN", "", 1.5]],
  [["ControlLeft", "CONTROL", "", 1.75], ...letters("ASDFGHJKL"), ["Semicolon", ";", ":"], ["Quote", "+", "← \\"], ["Backslash", "*", "→ ∧"], ["CapsLock", "LOWR", "CAPS", 1.25]],
  [["ShiftLeft", "SHIFT", "", 2.25], ...letters("ZXCVBNM"), ["Comma", ",", "["], ["Period", ".", "]"], ["Slash", "/", "?"], ["AltLeft", ""], ["ShiftRight", "SHIFT", "", 1.75]],
  [["Space", "", "", 10]],
];

export const consoleKeys: readonly Key[] = [
  ["F1", "RESET", "SYSTEM"], ["F2", "OPTION"], ["F3", "SELECT"], ["F4", "START"], ["F5", "HELP"],
];

export const stRows: Rows = [
  [["Escape", "Esc"], ...digits("!@#$%∧&*()"), ["Minus", "-", "_"], ["Equal", "=", "+"], ["Backquote", "`", "~"], ["Backspace", "Backspace", "", 1.5]],
  [["Tab", "Tab", "", 1.5], ...letters("QWERTYUIOP"), ["BracketLeft", "[", "{"], ["BracketRight", "]", "}"], ["Enter", "Return", "", 2]],
  [["ControlLeft", "Control", "", 1.5], ...letters("ASDFGHJKL"), ["Semicolon", ";", ":"], ["Quote", "'", '"'], ["Backslash", "\\", "|"]],
  [["ShiftLeft", "Shift", "", 1.25], ["IntlBackslash", "‹", "›"], ...letters("ZXCVBNM"), ["Comma", ",", "‹"], ["Period", ".", "›"], ["Slash", "/", "?"], ["ShiftRight", "Shift", "", 3.25]],
  [["AltLeft", "Alternate", "", 1.5], ["Space", "", "", 10.5], ["CapsLock", "Caps Lock", "", 1.5]],
];

export const functions: readonly Key[] = Array.from({ length: 10 }, (_, i) => [`F${i + 1}`, `F${i + 1}`]);
export const cursors: Rows = [
  [["Help", "Help", "", 1.5], ["Delete", "Delete", "", 1.5]],
  [["Insert", "Insert"], ["ArrowUp", "↑"], ["Home", "Home", "Clr"]],
  [["ArrowLeft", "←"], ["ArrowDown", "↓"], ["ArrowRight", "→"]],
];
export const numberPad: Rows = [
  [["NumpadParenLeft", "("], ["NumpadParenRight", ")"], ["NumpadDivide", "/"], ["NumpadMultiply", "*"]],
  [["Numpad7", "7"], ["Numpad8", "8"], ["Numpad9", "9"], ["NumpadSubtract", "-"]],
  [["Numpad4", "4"], ["Numpad5", "5"], ["Numpad6", "6"], ["NumpadAdd", "+"]],
  [["Numpad1", "1"], ["Numpad2", "2"], ["Numpad3", "3"], ["NumpadEnter", "Enter"]],
  [["Numpad0", "0", "", 2], ["NumpadDecimal", "."]],
];

const names: Record<string, string> = {
  ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", AltLeft: "alternate",
  Enter: "return", Pause: "break", F1: "reset", F2: "option", F3: "select", F4: "start", F5: "help",
};

export function keyName(code: string, st = false): string {
  if (!st && code === "AltLeft") return "inverse";
  if (names[code] && (!st || !code.startsWith("F"))) return names[code];
  return code.replace(/^(Key|Digit)/, "").replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
}

export function typedKeys(model: "400" | "xl" | "st"): Record<string, string> {
  const st = model === "st";
  const rows = st ? [...stRows, functions, ...cursors, ...numberPad] : [...eightBit, consoleKeys.slice(0, model === "400" ? 4 : 5)];
  return {
    ...Object.fromEntries(rows.flat().map(([code]) => [code, keyName(code, st)])),
    ControlRight: "control", AltRight: st ? "alternate" : "inverse",
    ...(st ? { PageUp: "help" } : {
      ArrowUp: "minus", ArrowDown: "equal", ArrowLeft: "quote", ArrowRight: "backslash",
      Insert: "bracket-right", Delete: "backspace", Home: "bracket-left",
    }),
  };
}
