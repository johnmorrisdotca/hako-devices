import { catalogueCounts, deviceByKey, groupLayout, groupSample, meshOf, STYLE_NAMES, type StyleName } from "../src/index.ts";
import { yearOf } from "../src/tags.ts";
import { applyParams } from "@johnmorrisdotca/kazoku-ui/address-state";
import { japanese, t } from "./words.ts";
import { byId, el, rove, scrollWithin, siteRoot } from "./dom.ts";
import { address, createFilters } from "./gallery-filters.ts";
import { allItems, countByKind, type Does, doesOf, drawingKey, featuredItems, type Item, isNarrowed, itemById, itemPath, KINDS, offeredItems, pickedItems, readPicks, readYears, realSize, type Show, sortedItems, soundItems, START, yearItems } from "./gallery-model.ts";

const MARKS: readonly (readonly [keyof Does, string, string])[] = [
  ["sound", "Has sound", "M3 9.5v5h3.5L11 18V6L6.5 9.5zM14 9a4 4 0 0 1 0 6M16.5 6.5a7.5 7.5 0 0 1 0 11"],
  ["press", "Keys and buttons press", "M5 10h14v9H5zM12 2v5M9.5 4.8 12 7.3l2.5-2.5"],
  ["open", "Opens", "M4 11v8h16v-8zM4 11 18 4"],
];
/** The small marks of what a machine, or any of a family, does. */
function marksOf(items: readonly Item[], only?: keyof Does): HTMLElement | null {
  const shown = MARKS.filter(([does]) => (!only || does === only) && items.some((item) => doesOf(item)[does]));
  if (shown.length === 0) return null;
  const words = shown.map(([, label]) => t(label)).join(japanese() ? "、" : ", ");
  const box = el("span", { className: "marks", title: words });
  box.dataset.testid = "marks";
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", words);
  for (const [does, , path] of shown) box.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 24 24" data-does="${does}" aria-hidden="true"><path d="${path}"/></svg>`);
  return box;
}

/** Machines are drawn this many at a time, more as the list is scrolled: the whole list is 2,300. */
const PAGE = 80;
export type GalleryStyle = StyleName | "both";

export interface GalleryHooks {
  /** A machine was chosen: the address is already on it. */
  onChoose(): void;
  onStyle(style: GalleryStyle): void;
}

const assets = new URL("assets/", siteRoot).href;
const fileOf = (key: string, style: StyleName, folder = "") => `${assets}${folder}${key}${style === "thin" ? "" : `.${style}`}.svg`;
function drawingImg(key: string, style: StyleName, label: string, folder = "") {
  const img = el("img", { src: fileOf(key, style, folder), alt: label, loading: "lazy", decoding: "async", width: 320, height: 220 });
  img.dataset.style = style;
  return img;
}

export function createGallery(hooks: GalleryHooks) {
  const railBox = byId("gallery-rail");
  const scroller = byId("gallery-scroll");
  const grid = byId("gallery-tiles");
  const end = byId("gallery-end");
  const countNode = byId("gallery-count");
  const styleRow = byId("gallery-style");
  const refreshRail = rove(railBox);
  const filters = createFilters(render, go, (items) => marksOf(items, "sound"));
  const refreshTiles = rove(grid);

  /** The machine on show, and the one the address names: a first visit shows one and names none. */
  let currentId: string | null = null;
  let namedId: string | null = null;
  let rows = new Map<string, HTMLButtonElement>();
  let rowsStyle = "";
  let list: readonly Item[] = [];
  let drawn = 0;
  let tileNodes = new Map<string, HTMLElement>();

  const show = () => address.get("show") as Show;
  const style = () => address.get("style") as GalleryStyle;
  const artStyle = (): StyleName => (style() === "both" ? "thin" : (style() as StyleName));
  function selection(narrowed: boolean) {
    const asked = address.get("kind");
    const linked = !asked && !narrowed && namedId ? itemById(namedId) : undefined;
    const kind = KINDS.find((entry) => entry.id === asked)?.id ?? linked?.kind ?? START;
    const family = asked && asked !== START && kind === START ? null : address.get("family") ?? linked?.family ?? null;
    return { kind, family };
  }
  /** A step along the row is a step for Back: it gets a history entry, where a search or a filter only changes the address. */
  function go(changes: Record<string, string | null>, item?: Item) {
    address.flush();
    const url = item ? new URL(itemPath(item), siteRoot) : new URL(location.href);
    url.search = applyParams(location.search, changes);
    history.pushState(history.state, "", url);
    render();
  }

  // ----------------------------------------------------------- the kinds
  function kindArt(pictures: readonly string[]) {
    const art = el("span", { className: "group-art" });
    const chosen = groupSample(pictures);
    groupLayout(chosen.length).forEach((place, i) => {
      const img = el("img", { src: chosen[i], alt: "", loading: "lazy", decoding: "async", width: 320, height: 220 });
      img.style.cssText = `left:${place.x}%;top:${place.y}%;width:${place.width}%;z-index:${place.order};transform:translate(-50%,-50%) rotate(${place.rotate}deg)`;
      art.append(img);
    });
    return art;
  }
  const picturesOf = (items: readonly Item[]) => {
    const drawings = items.map((item) => (item.part ? fileOf(item.key, artStyle(), "parts/") : drawingKey(item) ? fileOf(drawingKey(item) as string, artStyle()) : null)).filter((file): file is string => file !== null);
    return drawings.length ? drawings : [`${assets}coming-soon.svg`];
  };
  function kindRow(id: string, title: string, pictures: readonly string[]) {
    const count = el("span", { className: "tile-size" });
    const label = el("span", { className: "tile-name", textContent: t(title) });
    const art = kindArt(pictures);
    const node = el("button", { type: "button", className: "fam-button group-card" }, art, el("span", { className: "group-words" }, label, count));
    node.dataset.testid = "gallery-card";
    node.dataset.group = id;
    const marks = id === START ? null : marksOf(allItems().filter((item) => item.kind === id), "sound");
    if (marks) art.append(marks);
    node.addEventListener("click", () => {
      go({ kind: id, family: null, pane: null });
      byId("gallery-kinds").focus();
    });
    return node;
  }
  function buildRows() {
    rows = new Map();
    railBox.replaceChildren();
    const start = kindRow(START, "Start here", picturesOf(featuredItems()));
    rows.set(START, start);
    railBox.append(start);
    for (const kind of KINDS) {
      const members = allItems().filter((item) => item.kind === kind.id);
      const node = kindRow(kind.id, kind.title, picturesOf(members));
      rows.set(kind.id, node);
      railBox.append(node);
    }
    rowsStyle = artStyle();
  }
  const shortcuts = [[START, "Start here"], ["consoles", "Consoles"], ["laptops", "Laptops"], ["phones", "Phones"]].map(([id, title]) => {
    const button = el("button", { type: "button", className: "fam-button" });
    button.addEventListener("click", () => go({ kind: id, family: null, pane: null }));
    byId("kind-shortcuts").insertBefore(button, byId("gallery-kinds"));
    return { id, title, button };
  });
  function renderKinds(shown: readonly Item[], everything: boolean, now: string) {
    if (rowsStyle !== artStyle()) buildRows();
    const counts = countByKind(shown);
    const start = rows.get(START) as HTMLButtonElement;
    const name = start.querySelector(".tile-name") as HTMLElement;
    const size = start.querySelector(".tile-size") as HTMLElement;
    name.textContent = t(everything ? "Everything" : "Start here");
    size.textContent = String(everything ? shown.length : featuredItems().length);
    start.disabled = !shown.length;
    start.setAttribute("aria-pressed", String(now === START));
    for (const kind of KINDS) {
      const node = rows.get(kind.id) as HTMLButtonElement;
      const count = counts.get(kind.id) ?? 0;
      node.disabled = count === 0;
      node.dataset.count = String(count);
      (node.querySelector(".tile-size") as HTMLElement).textContent = String(count);
      node.setAttribute("aria-pressed", String(now === kind.id));
    }
    for (const { id, title, button } of shortcuts) {
      button.textContent = t(id === START && everything ? "Everything" : title);
      button.disabled = rows.get(id)?.disabled ?? true;
      button.setAttribute("aria-pressed", String(now === id));
    }
    refreshRail();
  }

  // ----------------------------------------------------------- the machines
  const serial = (index: number) => String(index + 1).padStart(2, "0");
  function chooseItem(item: Item) {
    go({ kind: scroller.dataset.kind ?? START, family: scroller.dataset.family || null, colour: null }, item);
    hooks.onChoose();
  }
  const previous = byId<HTMLButtonElement>("previous-device");
  const next = byId<HTMLButtonElement>("next-device");
  let position = -1;
  previous.addEventListener("click", () => chooseItem(list[position <= 0 ? list.length - 1 : position - 1]));
  next.addEventListener("click", () => chooseItem(list[(position + 1) % list.length]));

  function tile(item: Item, index: number): HTMLElement {
    const built = item.status === "built";
    const mesh = drawingKey(item);
    const folder = item.part ? "parts/" : "";
    const art = el("span", { className: "tile-art" });
    if (!built || !mesh) art.append(el("img", { src: `${assets}coming-soon.svg`, alt: "", loading: "lazy", decoding: "async", width: 320, height: 220 }));
    else if (style() === "both") {
      art.dataset.both = "";
      for (const one of STYLE_NAMES) art.append(drawingImg(mesh, one, `${item.name}, ${japanese() ? t(one[0].toUpperCase() + one.slice(1)) : one}`, folder));
    } else art.append(drawingImg(mesh, style() as StyleName, item.name, folder));
    const name = el("span", { className: "tile-name", textContent: t(item.name) });
    name.dataset.testid = "tile-name";
    const size = realSize(item);
    const covered = item.entry !== null && "mesh" in item.entry;
    const note = t(!built ? "Coming soon" : covered ? `Drawn as ${deviceByKey(meshOf(item.key) ?? "")?.name ?? mesh}` : size ? `${size[0]} by ${size[1]} by ${size[2]} mm` : "No real size");
    const node = el("button", { type: "button", className: "fam-chip tile", title: `${item.name} · ${note}` }, art, name, el("span", { className: "tile-size", textContent: note }));
    const marks = marksOf([item]);
    if (marks) art.append(marks);
    node.dataset.testid = item.part ? "part-tile" : "tile";
    node.dataset.key = item.key;
    node.dataset.status = item.status;
    node.setAttribute("aria-pressed", String(item.id === currentId));
    node.dataset.number = serial(drawn + index);
    node.dataset.kind = item.kind;
    if (!item.part) node.dataset.year = String(yearOf(item.key) ?? "");
    node.addEventListener("click", () => chooseItem(item));
    tileNodes.set(item.id, node);
    return node;
  }
  function drawMore() {
    const chunk = list.slice(drawn, drawn + PAGE);
    grid.append(...chunk.map(tile));
    drawn += chunk.length;
    end.hidden = drawn >= list.length;
    refreshTiles();
  }
  new IntersectionObserver(
    ([seen]) => {
      if (seen.isIntersecting && drawn < list.length) drawMore();
    },
    { root: scroller, rootMargin: "400px" },
  ).observe(end);
  let listKey = "";
  function renderTiles(items: readonly Item[], key: string, sort: string) {
    const wanted = `${key}|${style()}`;
    if (wanted === listKey) return false;
    listKey = wanted;
    list = sortedItems(items, sort);
    drawn = 0;
    tileNodes = new Map();
    grid.replaceChildren();
    scroller.scrollTo(0, 0);
    grid.dataset.both = style() === "both" ? "true" : "false";
    scroller.dataset.total = String(items.length);
    drawMore();
    return true;
  }
  /** Marks the machine on show, drawing as far as it if it is further down this list. */
  function markCurrent() {
    position = list.findIndex((item) => item.id === currentId);
    const number = byId("device-number");
    number.textContent = position < 0 ? "" : serial(position);
    number.parentElement!.hidden = position < 0;
    previous.disabled = next.disabled = !list.length || (position === 0 && list.length === 1);
    for (const [id, node] of tileNodes) node.setAttribute("aria-pressed", String(id === currentId));
    if (!currentId || (!namedId && grid.dataset.start !== "true")) {
      refreshTiles();
      return;
    }
    while (position >= drawn) drawMore();
    refreshTiles();
    const node = tileNodes.get(currentId);
    if (position >= 0 && node && !grid.contains(document.activeElement)) scrollWithin(scroller, node);
  }

  // ----------------------------------------------------------- all of it
  function render() {
    const query = address.get("q") ?? "";
    const picks = readPicks((name) => address.get(name));
    const limits = readYears((name) => address.get(name));
    const sounding = address.get("sounding") === "on";
    const sort = address.get("sort") ?? "default";
    const narrowed = sounding || isNarrowed(query, picks, limits);
    const { kind, family } = selection(narrowed);
    const found = offeredItems(allItems(), "all", query);
    const status = show();
    const offered = status === "all" ? found : found.filter((item) => item.status === status);
    const shown = pickedItems(soundItems(yearItems(offered, limits), sounding), picks);
    const inKind = kind === START ? shown : shown.filter((item) => item.kind === kind);
    const matches = family === null ? inKind : inKind.filter((item) => item.family === family);
    const everything = narrowed || status !== "built" || sort !== "default";
    const start = kind === START && !everything && family === null;
    const counts = catalogueCounts();
    countNode.textContent = t(start ? `${counts.built} of ${counts.total} built` : matches.length ? `${matches.length} of ${allItems().length} items` : "Nothing matches.");
    filters.update({ named: namedId !== null, kind, family, show: status, sounding, query, picks, limits }, found, inKind);
    renderKinds(shown, everything, kind);
    for (const button of styleRow.querySelectorAll("button")) button.setAttribute("aria-pressed", String(button.dataset.value === style()));

    grid.dataset.start = String(start);
    scroller.dataset.kind = kind;
    scroller.dataset.family = family ?? "";
    const key = [status, sounding, query.trim().toLowerCase(), JSON.stringify(picks), JSON.stringify(limits), kind, family ?? "", sort].join("|");
    renderTiles(start ? featuredItems() : matches, key, sort);
    markCurrent();
  }

  for (const value of [...STYLE_NAMES, "both"] as const) {
    const button = el("button", { type: "button", textContent: t(value === "both" ? "Both" : value[0].toUpperCase() + value.slice(1)) });
    button.dataset.value = value;
    button.dataset.label = value === "both" ? "Both" : value[0].toUpperCase() + value.slice(1);
    button.dataset.testid = `style-${value}`;
    button.addEventListener("click", () => {
      address.set("style", value);
      hooks.onStyle(value);
      render();
    });
    styleRow.append(button);
  }

  return {
    reveal() {
      markCurrent();
    },
    /** Reads the address again: on load, on Back and Forward, and when a link changed it. */
    sync(shownId: string | null, named: string | null) {
      currentId = shownId;
      namedId = named;
      const item = named ? itemById(named) : undefined;
      if (item?.status === "planned" && !address.get("kind") && show() === "built") address.set("show", "all");
      render();
    },
    style,
    /** Writes everything again in the page's language. */
    relabel() {
      for (const button of styleRow.querySelectorAll("button")) button.textContent = t(button.dataset.label as string);
      filters.relabel();
      rowsStyle = "";
      listKey = "";
      render();
    },
  };
}
