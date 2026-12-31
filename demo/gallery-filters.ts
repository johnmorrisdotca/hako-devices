import { createAddressState } from "@johnmorrisdotca/kazoku-ui/address-state";
import "@johnmorrisdotca/kazoku-ui/filter-bar/define";
import { type FilterGroup, type FilterOption, readRange } from "@johnmorrisdotca/kazoku-ui/filter-bar";
import type { FilterBarElement, FilterChangeDetail } from "@johnmorrisdotca/kazoku-ui/filter-bar/element";
import { hakoLanguageOf } from "../src/index.ts";
import { facetCounts, facetOrder, FILTER_FACETS, type FilterFacetId, type Picks, TAGS, type YearField } from "../src/tags.ts";
import { byId, el, rove } from "./dom.ts";
import { allItems, facetParam, familiesOf, type Item, KINDS, pickedItems, type Show, soundItems, START, YEAR_FIELD, YEAR_FROM, YEAR_LABELS, YEAR_TO, yearHints, yearItems, type YearLimits } from "./gallery-model.ts";
import { t } from "./words.ts";

export const address = createAddressState({ defaults: { show: "built", style: "thin", pane: "closed", sounding: "off", sort: "default" } });
const tags = new Map<string, (typeof TAGS)[number]>(TAGS.map((tag) => [tag.id, tag]));
const tagTitle = { en: "Device kind", ja: "機器の種類", fr: "Type d’appareil" };
const language = () => hakoLanguageOf(document.documentElement.lang);
const presets: readonly [string, number | null, number | null][] = [
  ["Before 1980", null, 1979],
  ["1980 to 1999", 1980, 1999],
  ["2000 to 2009", 2000, 2009],
  ["2010 to 2019", 2010, 2019],
  ["2020 and later", 2020, null],
];
const statuses: readonly [Show, string][] = [["all", "All"], ["built", "Built"], ["planned", "Coming soon"]];
const sorts = [["default", "Default"], ["year", "Year"], ["name", "Name"]] as const;
/** Values with an order of their own, which a count would mix up. */
const ORDERED: readonly FilterFacetId[] = ["decade", "discontinued", "cores", "ram"];
const LONG = 12;
const facetLabel = (id: FilterFacetId, value: string) => {
  if (id === "tag") return tags.get(value)?.[language()] ?? value;
  if (id === "cores") return t(`${value} ${value === "1" ? "core" : "cores"}`);
  return t(value);
};
const keys = (items: readonly Item[]) => items.filter((item) => item.part === null).map((item) => item.key);
const span = (from: number | null, to: number | null) => (from === null && to === null ? "" : `${from ?? ""}-${to ?? ""}`);

type Changes = Record<string, string | null>;
type Value = Readonly<Record<string, readonly string[] | undefined>>;
interface State {
  named: boolean;
  kind: string;
  family: string | null;
  show: Show;
  sounding: boolean;
  query: string;
  picks: Picks;
  limits: YearLimits;
}

/** The bar's choices as the address keeps them. */
function changesOf(value: Value): Changes {
  const field = value[YEAR_FIELD]?.[0] ?? "released";
  const { from, to } = readRange(value.year?.[0] ?? "") ?? {};
  return {
    show: value.show?.[0] ?? "built",
    sounding: value.sounding?.[0] ?? "off",
    [YEAR_FIELD]: field === "released" ? null : field,
    [YEAR_FROM]: from?.toString() ?? null,
    [YEAR_TO]: to?.toString() ?? null,
    ...Object.fromEntries(FILTER_FACETS.map(({ id }) => [facetParam(id), value[facetParam(id)]?.join("|") || null])),
  };
}
const barValue = ({ family, show, sounding, picks, limits: { field = "released", from, to } }: State): Value => ({
  show: [show],
  sounding: sounding ? ["on"] : [],
  family: family === null ? [] : [family],
  [YEAR_FIELD]: [field],
  year: from === null && to === null ? [] : [span(from, to)],
  ...Object.fromEntries(FILTER_FACETS.map(({ id }) => [facetParam(id), picks[id] ?? []])),
});
const same = (a: Value, b: Value) => a.family?.[0] === b.family?.[0] && JSON.stringify(changesOf(a)) === JSON.stringify(changesOf(b));

export function createFilters(render: () => void, go: (changes: Changes) => void) {
  const search = byId<HTMLInputElement>("gallery-search");
  const kinds = byId("gallery-kinds");
  const bar = byId<FilterBarElement>("filters");
  const sortBox = byId("sort");
  const sortName = el("span", { className: "fam-label", id: "sort-name" });
  const sortButtons = el("div");
  sortButtons.setAttribute("role", "group");
  sortButtons.setAttribute("aria-labelledby", sortName.id);
  sortBox.append(sortName, sortButtons);
  const refreshSort = rove(sortButtons);
  let totals: ReturnType<typeof facetCounts> | undefined;
  let state: State | undefined;
  let drawn = "";
  /** True while the page itself sets the bar, so that its change events are not taken for a choice. */
  let setting = false;

  function change(changes: Changes) {
    const linked = state?.named && !address.get("kind") ? { kind: state.kind, family: state.family } : {};
    address.setMany("pane" in changes ? changes : { ...linked, ...changes });
    render();
  }
  function clear() {
    search.value = "";
    change({ q: null, kind: state?.named ? START : null, family: null, sort: "default", ...changesOf({}) });
  }
  search.addEventListener("input", () => change({ q: search.value.trim() ? search.value : null }));
  kinds.addEventListener("click", () => change({ pane: address.get("pane") === "kinds" ? null : "kinds" }));
  byId("filter-bar").addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || address.get("pane") !== "kinds") return;
    change({ pane: null });
    kinds.focus();
  });
  bar.addEventListener("kazoku-filterchange", (event) => {
    if (setting || !state) return;
    const { value, cleared, removed } = (event as CustomEvent<FilterChangeDetail>).detail;
    if (cleared) clear();
    else if (removed === "search") {
      search.value = "";
      change({ q: null });
    } else if (removed === "kind") go({ kind: state.named ? START : null, family: null });
    else if ((value.family?.[0] ?? null) !== state.family) go({ kind: state.kind, family: value.family?.[0] ?? null });
    else if (!same(value, barValue(state))) change(changesOf(value));
  });
  new MutationObserver(() => {
    const open = bar.hasAttribute("open");
    if (open !== (address.get("pane") === "filters")) change({ pane: open ? "filters" : null });
  }).observe(bar, { attributes: true, attributeFilter: ["open"] });

  function groupsFor(kind: string, field: YearField): FilterGroup[] {
    const options = (values: readonly string[], name: (value: string) => string = t): FilterOption[] => values.map((value) => ({ value, label: name(value) }));
    const families = familiesOf(kind === START ? allItems() : allItems().filter((item) => item.kind === kind)).map(([value]) => value);
    const hints = yearHints(field);
    totals ??= facetCounts(keys(allItems()), {});
    const all = totals;
    const facets = FILTER_FACETS.map(({ id, title }): FilterGroup => {
      const values = facetOrder(id, all[id]);
      return {
        id: facetParam(id),
        label: id === "tag" ? tagTitle[language()] : t(title),
        multiple: true,
        limit: 8,
        find: true,
        folded: id !== "maker" && id !== "type",
        ...(values.length > LONG && !ORDERED.includes(id) ? { sort: "count" as const } : {}),
        options: options(values, (value) => facetLabel(id, value)),
      };
    });
    return [
      { id: "show", label: t("Show"), options: statuses.map(([value, label]) => ({ value, label: t(label) })) },
      { id: "sounding", label: t("Sound"), multiple: true, options: [{ value: "on", label: t("With sound") }] },
      {
        id: "year",
        label: t(field === "released" ? "Year" : YEAR_LABELS[field]),
        range: { digits: 4, ...(hints ? { min: hints.from, max: hints.to } : {}) },
        options: presets.map(([label, from, to]) => ({ value: span(from, to), label: t(label) })),
      },
      ...facets.filter((group) => !group.folded),
      ...(families.length ? [{ id: "family", label: t("Family"), limit: 8, find: true, ...(families.length > LONG ? { sort: "count" as const } : {}), options: options(families) }] : []),
      { id: YEAR_FIELD, label: t("Year for"), folded: true, options: Object.entries(YEAR_LABELS).filter(([id]) => yearHints(id as YearField)).map(([value, label]) => ({ value, label: t(label) })) },
      ...facets.filter((group) => group.folded),
    ];
  }

  function countsFor({ kind, family, show, sounding, picks, limits }: State, found: readonly Item[], inKind: readonly Item[]) {
    const scoped = found.filter((item) => (kind === START || item.kind === kind) && (!family || item.family === family));
    const tagged = pickedItems(scoped, picks);
    const dated = yearItems(tagged, limits);
    const statusesLeft = soundItems(dated, sounding);
    const matchesShow = (item: Item) => show === "all" || item.status === show;
    const beforeYears = soundItems(tagged.filter(matchesShow), sounding);
    const facets = facetCounts(keys(soundItems(yearItems(scoped.filter(matchesShow), limits), sounding)), picks);
    return {
      show: Object.fromEntries(statuses.map(([value]) => [value, value === "all" ? statusesLeft.length : statusesLeft.filter((item) => item.status === value).length])),
      sounding: { on: soundItems(dated.filter(matchesShow), true).length },
      year: Object.fromEntries(presets.map(([, from, to]) => [span(from, to), yearItems(beforeYears, { ...limits, from, to }).length])),
      family: Object.fromEntries(familiesOf(inKind)),
      ...Object.fromEntries(FILTER_FACETS.map(({ id }) => [facetParam(id), Object.fromEntries(facets[id])])),
    };
  }

  function showSort() {
    sortName.textContent = t("Sort");
    const order = address.get("sort") ?? "default";
    const descending = order.startsWith("-");
    const sort = descending ? order.slice(1) : order;
    const at = [...sortButtons.children].indexOf(document.activeElement as Element);
    const choice = (label: string, pressed: boolean, next: string) => {
      const button = el("button", { type: "button", className: "fam-button", textContent: t(label) });
      button.setAttribute("aria-pressed", String(pressed));
      button.addEventListener("click", () => change({ sort: next }));
      return button;
    };
    sortButtons.replaceChildren(
      ...sorts.map(([value, title]) => choice(title, sort === value, descending ? `-${value}` : value)),
      choice(descending ? "↓ Descending" : "↑ Ascending", descending, descending ? sort : `-${sort}`),
    );
    refreshSort();
    if (at >= 0) (sortButtons.children[at] as HTMLElement).focus({ preventScroll: true });
  }

  function update(next: State, found: readonly Item[], inKind: readonly Item[]) {
    state = next;
    const { kind, query, limits } = next;
    const pane = address.get("pane");
    const selected = KINDS.find((entry) => entry.id === kind);
    kinds.setAttribute("aria-expanded", String(pane === "kinds"));
    byId("gallery-rail").hidden = pane !== "kinds";
    if (search.value.trim() !== query.trim()) search.value = query;
    setting = true;
    const wanted = [kind, language(), limits.field ?? "released"].join("|");
    if (wanted !== drawn) {
      // The first choices a bar has are the ones Clear goes back to.
      if (!drawn) bar.value = { show: ["built"], [YEAR_FIELD]: ["released"] };
      bar.groups = groupsFor(kind, limits.field ?? "released");
      drawn = wanted;
    }
    if (!same(bar.value, barValue(next))) bar.value = barValue(next);
    bar.extraChips = [
      ...(query.trim() ? [{ id: "search", label: query.trim() }] : []),
      ...(selected ? [{ id: "kind", label: t(selected.title) }] : []),
    ];
    if (pane === "filters") {
      bar.counts = countsFor(next, found, inKind);
      showSort();
    }
    bar.toggleAttribute("open", pane === "filters");
    setting = false;
  }

  return { update };
}
