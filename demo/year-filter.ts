// The gallery's date filter, as one small control: two boxes, a first and a last year. It owns its markup and says what its boxes hold; the page keeps the choice and decides what it narrows.
import { t } from "./words.ts";
import type { YearField } from "../src/tags.ts";
import { readYear, YEAR_LABELS, yearHints, type YearLimits } from "./gallery-model.ts";

const yearBox = (label: string, id: string, onChange: () => void) => {
  const input = document.createElement("input");
  input.type = "number";
  input.inputMode = "numeric";
  input.dataset.testid = id;
  input.addEventListener("input", onChange);
  const wrap = document.createElement("label");
  wrap.className = "year-box";
  const words = document.createTextNode(`${t(label)} `);
  wrap.append(words, input);
  return { wrap, input, relabel: () => (words.textContent = `${t(label)} `) };
};

export interface YearFilter {
  node: HTMLElement;
  /** What the boxes say. A box half typed is no limit yet. */
  range(): YearLimits;
  /** Shows what the address holds. The box being typed in keeps its digits while they still mean that. */
  show(limits: YearLimits): void;
  /** Writes its labels again in the page's language. */
  relabel(): void;
}

export function yearFilter(onChange: () => void): YearFilter {
  const field = document.createElement("select");
  field.dataset.testid = "year-field";
  field.addEventListener("change", onChange);
  const hints = new Map<YearField, ReturnType<typeof yearHints>>();
  for (const id of Object.keys(YEAR_LABELS) as YearField[]) {
    const span = yearHints(id);
    const option = new Option(t(YEAR_LABELS[id]), id);
    option.disabled = span === null;
    field.add(option);
    hints.set(id, span);
  }
  const from = yearBox("From year", "year-from", onChange);
  const to = yearBox("To year", "year-to", onChange);
  const node = document.createElement("div");
  node.className = "year-filter";
  node.dataset.testid = "year-filter";
  node.setAttribute("role", "group");
  node.setAttribute("aria-label", t("Year range"));
  field.setAttribute("aria-label", t("Year for"));
  node.append(field, from.wrap, to.wrap);
  const put = (input: HTMLInputElement, year: number | null) => {
    if (document.activeElement === input && readYear(input.value) === year) return;
    input.value = year === null ? "" : String(year);
  };
  return {
    node,
    relabel() {
      from.relabel();
      to.relabel();
      node.setAttribute("aria-label", t("Year range"));
      field.setAttribute("aria-label", t("Year for"));
      for (const option of field.options) option.textContent = t(YEAR_LABELS[option.value as YearField]);
    },
    range: () => ({ field: field.value as YearField, from: readYear(from.input.value), to: readYear(to.input.value) }),
    show(limits) {
      const id = limits.field ?? "released";
      field.value = id;
      const span = hints.get(id);
      from.input.placeholder = span ? String(span.from) : "";
      to.input.placeholder = span ? String(span.to) : "";
      put(from.input, limits.from);
      put(to.input, limits.to);
    },
  };
}
