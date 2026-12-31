import { createAddressState } from "@johnmorrisdotca/kazoku-ui/address-state";
import { hakoLanguageOf } from "../src/index.ts";
import { facetCounts, facetOrder, FILTER_FACETS, type FilterFacetId, type Picks, TAGS } from "../src/tags.ts";
import { byId, el, rove } from "./dom.ts";
import { allItems, facetParam, familiesOf, type Item, KINDS, pickedItems, type Show, soundItems, START, YEAR_FIELD, YEAR_FROM, YEAR_LABELS, YEAR_TO, yearItems, type YearLimits, yearsSet } from "./gallery-model.ts";
import { japanese, t } from "./words.ts";
import { yearFilter } from "./year-filter.ts";

export const address = createAddressState({ defaults: { show: "built", style: "thin", pane: "closed", sounding: "off", sort: "default" } });
const tags = new Map<string, (typeof TAGS)[number]>(TAGS.map((tag) => [tag.id, tag]));
const tagTitle = { en: "Device kind", ja: "機器の種類", fr: "Type d’appareil" };
const language = () => hakoLanguageOf(document.documentElement.lang);
const presets: readonly [string, number | null, number | null][] = [
  ["Any", null, null],
  ["Before 1980", null, 1979],
  ["1980 to 1999", 1980, 1999],
  ["2000 to 2009", 2000, 2009],
  ["2010 to 2019", 2010, 2019],
  ["2020 and later", 2020, null],
];
const statuses: readonly [Show, string][] = [["all", "All"], ["built", "Built"], ["planned", "Coming soon"]];
const sorts = [["default", "Default"], ["year", "Year"], ["name", "Name"]] as const;
const facetLabel = (id: FilterFacetId, value: string) => {
  if (id === "tag") return tags.get(value)?.[language()] ?? value;
  if (id === "cores") return t(`${value} ${value === "1" ? "core" : "cores"}`);
  return t(value);
};
const keys = (items: readonly Item[]) => items.filter((item) => item.part === null).map((item) => item.key);

type Changes = Record<string, string | null>;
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

function choice(label: string, pressed: boolean, click: () => void, count?: number) {
  const button = el("button", { type: "button", className: "fam-button", disabled: count === 0 }, el("span", { textContent: label }));
  if (count !== undefined) button.append(el("span", { className: "choice-count", textContent: String(count) }));
  button.setAttribute("aria-pressed", String(pressed));
  button.addEventListener("click", click);
  return button;
}

function row(node: HTMLElement) {
  const title = el("span", { className: "fam-label" });
  const options = el("div");
  options.setAttribute("role", "group");
  const choices = el("span", { className: "choices" });
  options.append(choices);
  node.append(title, options);
  const refresh = rove(choices);
  return (label: string, buttons: HTMLElement[]) => {
    title.textContent = label;
    options.setAttribute("aria-label", label);
    const focused = document.activeElement;
    const index = [...choices.children].findIndex((child) => child === focused);
    const value = focused instanceof HTMLElement && index >= 0 ? focused.dataset.value : undefined;
    choices.replaceChildren(...buttons);
    refresh();
    if (index < 0) return;
    const next = value === undefined ? buttons[index] : buttons.find((button) => button.dataset.value === value);
    (next && !next.matches(":disabled") ? next : options.querySelector<HTMLElement>('button[tabindex="0"]'))?.focus({ preventScroll: true });
  };
}

const phone = window.matchMedia("(max-width: 700px)");

function longRow(node: HTMLElement) {
  const update = row(node);
  const find = el("input", { type: "search", className: "step-search" });
  const options = node.querySelector("div")!;
  const choices = options.querySelector<HTMLElement>(".choices")!;
  const facet = node.dataset.facet;
  let expanded = (facet === "maker" || facet === "type") && facet === address.get("facet");
  let draw: () => void;
  find.addEventListener("input", () => {
    expanded = false;
    draw();
  });
  const more = el("button", { type: "button", className: "fam-button" });
  more.addEventListener("click", () => {
    expanded = !expanded;
    find.value = "";
    draw();
  });
  options.append(find, more);
  return {
    reset() {
      find.value = "";
      expanded = false;
    },
    show(label: string, any: HTMLButtonElement, values: readonly string[], long: boolean, name: (value: string) => string, make: (value: string) => HTMLButtonElement) {
      const overflow = values.length > (long || phone.matches ? 8 : 12);
      if (!overflow) {
        find.value = "";
        expanded = false;
      }
      find.hidden = more.hidden = !overflow;
      find.placeholder = t("Find");
      find.setAttribute("aria-label", japanese() ? `${label}を検索` : `Find ${label}`);
      draw = () => {
        const query = find.value.trim().toLowerCase();
        choices.classList.toggle("full-list", expanded || !!query);
        let visible = values;
        if (query) visible = values.filter((value) => name(value).toLowerCase().includes(query));
        else if (overflow && !expanded) visible = values.slice(0, phone.matches ? (long ? 3 : 6) : 8);
        const buttons = visible.map((value) => {
          const button = make(value);
          button.dataset.value = value;
          return button;
        });
        more.textContent = expanded ? t("Fewer") : t(`All ${values.length}`);
        more.setAttribute("aria-expanded", String(expanded));
        if (!long || !any.disabled) buttons.unshift(any);
        update(label, buttons.length ? buttons : [el("span", { textContent: t("Nothing matches.") })]);
      };
      draw();
    },
  };
}

export function createFilters(render: () => void, go: (changes: Changes) => void, familyMark: (items: readonly Item[]) => HTMLElement | null) {
  const search = byId<HTMLInputElement>("gallery-search");
  const kinds = byId("gallery-kinds");
  const filters = byId("filters");
  const panel = byId("filter-panel");
  const active = byId("active-filters");
  const showRow = row(byId("gallery-filter"));
  const soundRow = row(byId("sound-filter"));
  const yearRow = row(byId("year-row"));
  const sortRow = row(byId("sort"));
  const steps = byId("gallery-steps");
  steps.hidden = false;
  const familyRow = longRow(steps);
  let familyKind = "";
  const group = byId("gallery-facets");
  const more = el("div", { className: "filter-row", id: "more-filters" });
  group.append(steps, more);
  const moreRow = row(more);
  const facets = FILTER_FACETS.map(({ id, title }) => {
    const node = el("div", { className: "filter-row", id: `filter-row-${id}` });
    node.dataset.testid = "gallery-facet";
    node.dataset.facet = id;
    const controls = longRow(node);
    if (id === "maker" || id === "type") {
      steps.before(node);
      return { id, title, node, button: null, controls };
    }
    group.append(node);
    const button = el("button", { type: "button", className: "fam-button" });
    button.dataset.value = id;
    button.setAttribute("aria-controls", node.id);
    button.addEventListener("click", () => change({ facet: address.get("facet") === id ? null : id }));
    return { id, title, node, button, controls };
  });
  phone.addEventListener("change", render);
  let totals: ReturnType<typeof facetCounts> | undefined;

  let linked: Changes = {};
  let named = false;
  function change(changes: Changes) {
    address.setMany("pane" in changes ? changes : { ...linked, ...changes });
    render();
  }
  function setYears({ field, from, to }: YearLimits) {
    change({ [YEAR_FIELD]: field === "released" ? null : field ?? null, [YEAR_FROM]: from === null ? null : String(from), [YEAR_TO]: to === null ? null : String(to) });
  }
  const years = yearFilter(() => setYears(years.range()));
  byId("year-row").querySelector("div")!.append(years.node);
  function clear() {
    search.value = "";
    familyRow.reset();
    for (const { controls } of facets) controls.reset();
    change({
      q: null, kind: named ? START : null, family: null, show: "built", sounding: "off", facet: null, sort: "default",
      [YEAR_FIELD]: null, [YEAR_FROM]: null, [YEAR_TO]: null,
      ...Object.fromEntries(FILTER_FACETS.map(({ id }) => [facetParam(id), null])),
    });
    search.focus();
  }
  byId("clear-filters").addEventListener("click", clear);
  search.addEventListener("input", () => change({ q: search.value.trim() ? search.value : null }));
  for (const [button, name] of [[kinds, "kinds"], [filters, "filters"]] as const) {
    button.addEventListener("click", () => change({ pane: address.get("pane") === name ? null : name }));
  }
  byId("filter-bar").addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.target instanceof HTMLInputElement) return;
    const pane = address.get("pane");
    if (pane !== "filters" && pane !== "kinds") return;
    change({ pane: null });
    (pane === "filters" ? filters : kinds).focus();
  });

  function chip(label: string, remove: () => void) {
    const button = el("button", { type: "button", className: "fam-button", textContent: `${label} ×` });
    button.setAttribute("aria-label", t(`Remove ${label}`));
    button.addEventListener("click", () => {
      remove();
      (active.querySelector("button") ?? search).focus();
    });
    active.append(button);
  }

  function update(state: State, found: readonly Item[], inKind: readonly Item[]) {
    const { kind, family, show, sounding, query, picks, limits } = state;
    const selected = KINDS.find((entry) => entry.id === kind);
    named = state.named;
    linked = named && !address.get("kind") ? { kind, family } : {};
    const pane = address.get("pane");
    kinds.setAttribute("aria-expanded", String(pane === "kinds"));
    filters.setAttribute("aria-expanded", String(pane === "filters"));
    byId("gallery-rail").hidden = pane !== "kinds";
    panel.hidden = pane !== "filters";
    if (search.value.trim() !== query.trim()) search.value = query;
    const toggle = (id: FilterFacetId, value: string) => {
      const now = picks[id] ?? [];
      const next = now.includes(value) ? now.filter((other) => other !== value) : [...now, value];
      change({ [facetParam(id)]: next.length ? next.join("|") : null });
    };
    active.replaceChildren();
    if (query.trim()) chip(query.trim(), () => change({ q: null }));
    if (selected) chip(t(selected.title), () => go({ kind: named ? START : null, family: null }));
    if (family) chip(t(family), () => go({ kind, family: null }));
    if (show !== "built") chip(t(show === "all" ? "All" : "Coming soon"), () => change({ show: "built" }));
    if (sounding) chip(t("With sound"), () => change({ sounding: "off" }));
    const { field = "released", from, to } = limits;
    if (yearsSet(limits)) {
      const span = from !== null && to !== null ? `${from}–${to}` : from !== null ? `≥ ${from}` : `≤ ${to}`;
      chip(`${t(YEAR_LABELS[field])} ${span}`, () => setYears({ field, from: null, to: null }));
    }
    for (const { id } of facets) {
      for (const value of picks[id] ?? []) chip(facetLabel(id, value), () => toggle(id, value));
    }
    active.hidden = !active.childElementCount;
    filters.textContent = active.hidden ? t("Filters") : `${t("Filters")} (${active.childElementCount})`;
    if (panel.hidden) return;

    const scoped = found.filter((item) => (kind === START || item.kind === kind) && (!family || item.family === family));
    const tagged = pickedItems(scoped, picks);
    const dated = yearItems(tagged, limits);
    const statusesLeft = soundItems(dated, sounding);
    showRow(t("Show"), statuses.map(([value, label]) => {
      const count = value === "all" ? statusesLeft.length : statusesLeft.filter((item) => item.status === value).length;
      const button = choice(t(label), show === value, () => change({ show: value }), count);
      button.dataset.testid = `filter-${value}`;
      button.dataset.value = value;
      return button;
    }));
    const matchesShow = (item: Item) => show === "all" || item.status === show;
    const audible = dated.filter(matchesShow);
    const sound = choice(t("With sound"), sounding, () => change({ sounding: sounding ? "off" : "on" }), soundItems(audible, true).length);
    sound.id = "gallery-sound";
    sound.dataset.testid = "gallery-sound";
    soundRow(t("Sound"), [choice(t("Any"), !sounding, () => change({ sounding: "off" }), audible.length), sound]);

    const beforeYears = soundItems(tagged.filter(matchesShow), sounding);
    yearRow(t("Year"), presets.map(([label, low, high]) => {
      const range = { field, from: low, to: high };
      return choice(t(label), from === low && to === high, () => setYears(range), yearItems(beforeYears, range).length);
    }));
    years.show(limits);

    if (familyKind !== kind) familyRow.reset();
    familyKind = kind;
    const members = kind === START ? allItems() : allItems().filter((item) => item.kind === kind);
    const families = familiesOf(members);
    const remaining = familiesOf(inKind);
    const familyCounts = new Map(remaining);
    const long = families.length > 12;
    const ordered = long ? [...remaining].sort((a, b) => b[1] - a[1]) : families;
    const allFamilies = choice(t("Any"), !family, () => go({ kind, family: null }), inKind.length);
    allFamilies.dataset.testid = "gallery-family-all";
    familyRow.show(t("Family"), allFamilies, ordered.map(([value]) => value), long, t, (value) => {
      const button = choice(t(value), family === value, () => go({ kind, family: value }), familyCounts.get(value) ?? 0);
      button.dataset.testid = "gallery-family";
      button.dataset.family = value;
      const mark = familyMark(inKind.filter((item) => item.family === value));
      if (mark) button.append(mark);
      return button;
    });

    const offered = soundItems(yearItems(scoped.filter(matchesShow), limits), sounding);
    totals ??= facetCounts(keys(allItems()), {});
    const counts = facetCounts(keys(offered), picks);
    const matches = pickedItems(offered, picks).length;
    const questions: HTMLButtonElement[] = [];
    const openFacet = address.get("facet");
    for (const { id, title, node, button, controls } of facets) {
      const label = id === "tag" ? tagTitle[language()] : t(title);
      const picked = picks[id] ?? [];
      const name = (value: string) => facetLabel(id, value);
      if (button) {
        const open = openFacet === id;
        const values = picked.map(name).join(japanese() ? "、" : ", ");
        button.textContent = values ? label + (japanese() ? "：" : ": ") + values : label;
        button.setAttribute("aria-expanded", String(open));
        button.classList.toggle("chosen", !!values);
        questions.push(button);
        node.hidden = !open;
        if (!open) continue;
      }
      const param = facetParam(id);
      const total = picked.length ? pickedItems(offered, { ...picks, [id]: [] }).length : matches;
      const any = choice(t("Any"), !picked.length, () => change({ [param]: null }), total);
      const long = totals[id].size > 12;
      const values = facetOrder(id, long ? counts[id] : totals[id]);
      if (long && !["decade", "discontinued", "cores", "ram"].includes(id)) {
        values.sort((a, b) => (counts[id].get(b) ?? 0) - (counts[id].get(a) ?? 0));
      }
      controls.show(label, any, values, long, name, (value) => {
        const button = choice(name(value), picked.includes(value), () => toggle(id, value), counts[id].get(value) ?? 0);
        button.dataset.testid = "facet-chip";
        button.dataset.facet = id;
        return button;
      });
    }
    moreRow(t("More"), questions);

    const order = address.get("sort") ?? "default";
    const descending = order.startsWith("-");
    const sort = descending ? order.slice(1) : order;
    const buttons = sorts.map(([value, title]) => choice(t(title), sort === value, () => change({ sort: descending ? `-${value}` : value })));
    buttons.push(choice(t(descending ? "↓ Descending" : "↑ Ascending"), descending, () => change({ sort: descending ? sort : `-${sort}` })));
    sortRow(t("Sort"), buttons);
  }

  return { update, relabel: years.relabel };
}
