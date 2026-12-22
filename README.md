<p align="center"><a href="https://johnmorrisdotca.github.io/hako-devices/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hako-devices/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/hako-devices/main/docs/images/thumbnail.png" alt="Hako Devices: a laptop, a Raspberry Pi with its touch screen, a two-bay NAS and an early compact Mac, in 3D." width="1200"></picture></a></p>

<h1 align="center">Hako Devices <sub>箱</sub></h1>

<p align="center"><strong>Line drawings and 3D views of computers, that you drop into a page and assemble from parts.</strong><br>
Boards, hats, cases, NAS boxes, desktops, laptops, tablets, game consoles, old phones and more: a <code>.svg</code> and a <code>.glb</code> for each, a web component that shows the drawing first and crossfades to 3D, and a typed model that checks whether a machine really goes together.</p>

<p align="center" lang="ja"><strong>ページに置いたり、部品から組み立てたりできるコンピューターの線画と3Dビューです。</strong><br>
基板、HAT、ケース、NAS、デスクトップパソコン、ノートパソコン、タブレット、ゲーム機、昔の携帯電話など、それぞれに <code>.svg</code> と <code>.glb</code> があります。ウェブコンポーネントは線画を先に表示し、徐々に3Dビューに切り替えます。型のあるモデルで、機器が実際に組み立てられるかも確認できます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/hako-devices/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/hako-devices/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/hako-devices"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/hako-devices?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/hako-devices/"><strong>Open the demo →</strong></a> · <a href="./docs/parts.md">Build from parts</a> · <a href="./docs/element.md">The element</a> · <a href="./docs/embed.md">Use one on your site</a> · <a href="./docs/scale.md">To scale</a> · <a href="./docs/styles.md">Styles</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/hako-devices/"><strong>デモを開く →</strong></a> · <a href="./docs/parts.md">部品から組み立てる</a> · <a href="./docs/element.md">要素</a> · <a href="./docs/embed.md">自分のサイトに埋め込む</a> · <a href="./docs/scale.md">実寸スケール</a> · <a href="./docs/styles.md">スタイル</a></p>

<p align="center"><img alt="The gallery on a night-blue page: a list of kinds beside line drawings of machines, and one machine large in 3D with its options, its facts and the code to copy." src="https://raw.githubusercontent.com/johnmorrisdotca/hako-devices/main/docs/images/gallery.jpg" width="820"></p>

<p align="center"><img alt="The part builder: a small computer in a finned case with a touch screen hat, in 3D, beside its choices and the code to copy." src="https://raw.githubusercontent.com/johnmorrisdotca/hako-devices/main/docs/images/builder.jpg" width="820"></p>

## One minute / 1分で試す

```sh
npm install @johnmorrisdotca/hako-devices three
```

```html
<script type="module">
  import "@johnmorrisdotca/hako-devices/element";
</script>

<hako-device key="pi4"></hako-device>
<hako-device build='{"board":"pi4","case":"armor","hat":"pitft-28"}'></hako-device>
```

That is all a page needs with a bundler. The drawing shows at once; when the element comes on screen and the browser can draw WebGL, the 3D view takes over without a jump. Drag to turn it, or use the arrow keys; [the family's view controls](docs/element.md#the-familys-view-controls) add tilt, zoom and move. With no WebGL, under Save-Data, or on any failure, the drawing stays.

バンドラーを使うなら、ページに必要なのはこれだけです。線画はすぐに表示されます。要素が画面に入り、ブラウザーが WebGL で描画できる場合は、なめらかに3Dビューに切り替わります。ドラッグするか矢印キーを押すと回せます。[ファミリー共通の表示操作](docs/element.md#the-familys-view-controls)を使うと、傾けたり、拡大・縮小したり、表示位置を動かしたりできます。WebGL が使えない場合、Save-Data が有効な場合、または処理に失敗した場合は、線画がそのまま残ります。

## Put one on your own site / 自分のサイトに埋め込む

These drawings are yours to use on a page of your own. The demo copies the code for the machine on the screen: the element, an iframe of the embed page when a site cannot run script, a module, the SVG, and a data address for an image. [docs/embed.md](docs/embed.md) has each one.

これらの線画は自分のページで使えます。デモでは、表示中の機器を埋め込むコードをコピーできます。要素、スクリプトを実行できないサイト向けの埋め込みページの iframe、モジュール、SVG、画像用のデータ URL が選べます。それぞれの使い方は [docs/embed.md](docs/embed.md) に載っています。

`embedCode` lives on `@johnmorrisdotca/hako-devices/embed`, because the SVG is made with three.js. Reading the attributes does not need it.

SVG の生成に three.js を使うため、`embedCode` は `@johnmorrisdotca/hako-devices/embed` から読み込みます。属性を読むだけなら three.js は必要ありません。

```ts
import { attributesFromOptions, deviceFromParams, deviceToParams, embedCode } from "@johnmorrisdotca/hako-devices/embed";

const options = { key: "pi4", drawingStyle: "thick", fireflies: true };
const attributes = attributesFromOptions(options);
attributes.key; // "pi4"
attributes.fireflies; // ""
deviceFromParams(deviceToParams(options)).drawingStyle; // "thick"
embedCode(options, "iframe").includes("embed.html"); // true
embedCode(options, "element").includes("fireflies"); // true
```

Build one from a script, in Node or a browser:

Node やブラウザーで、スクリプトから組み立てられます。

```ts
import { build } from "@johnmorrisdotca/hako-devices/build";

const machine = build({ board: "pi4", case: "armor", hat: "pitft-28" });
machine.report.ok; // true
machine.glb().bytes; // a .glb file's bytes
machine.svg("thin"); // the drawing
```

Ask whether it fits without building, with no three.js at all:

実際に組み立てなくても、部品が合うか確認できます。three.js は一切必要ありません。

```ts
import { check } from "@johnmorrisdotca/hako-devices";

const report = check({ board: "pi4", case: "argon", hat: "pitft-28" });
report.ok; // false
report.issues[0].message; // "Faceted metal case (Argon ONE style) closes over the header, so a hat cannot reach it."
```

## What is in it / パッケージの内容

| Entry / エントリーポイント | What / 内容 | Needs / 依存先 |
| --- | --- | --- |
| `@johnmorrisdotca/hako-devices` | The catalogue (`DEVICES`, `catalogue()`, `statusOf`), the parts (`PARTS`), the fit check (`check`), what fits a set of choices and the nearest set that works (`whatFits`, `nearestWorking`, `fillNeeded`), the camera rule (`frameFor`), `findMachine(keyOrAlias)`, mapping helpers (`piKey`, `macKey`, `nasKey`, `pcKey`, `deviceKeyOf`), styles, scale helpers, screen pictures<br>カタログ（`DEVICES`、`catalogue()`、`statusOf`）、部品（`PARTS`）、部品が合うかの確認（`check`）、選んだ部品と組み合わせられるものや、元の選択に最も近い組み立て可能な組み合わせ（`whatFits`、`nearestWorking`、`fillNeeded`）、カメラの構図を決める `frameFor`、`findMachine(keyOrAlias)`、キーの対応を調べる関数（`piKey`、`macKey`、`nasKey`、`pcKey`、`deviceKeyOf`）、スタイル、縮尺を扱う関数、画面用の画像 | Nothing<br>なし |
| `.../tags` | `TAGS`, `findMachines(text, picks)`, `tagIdsOf(key)`, `FACETS`, `tagsOf(key)`, `matchesPicks(key, picks)`, `facetCounts(keys, picks)`, `yearOf(key)`, `inYears(key, { from, to })`, `yearSpan(keys)`: filter machines by what they are (brand, type, decade, discontinued year, CPU, memory, operating system, wireless, weight, colour...). Its own entry because the table is large<br>上の定数と関数で、機器をブランド、種類、年代、販売終了年、CPU、メモリ、OS、無線通信、重さ、色などで絞り込めます。データの表が大きいため、エントリーポイントを分けています。 | Nothing<br>なし |
| `.../build` | `build(description)`, `buildDevice(key)`, `buildPart(id)`: one mesh and one drawing. `toGlb`, `Drawing`, `Box`<br>`build(description)`、`buildDevice(key)`、`buildPart(id)` は、メッシュと線画を1つずつ作ります。`toGlb`、`Drawing`、`Box` もあります。 | `three` |
| `.../element` | `<hako-device>` and `<hako-lineup>`: load `three` only when a 3D view is wanted<br>`<hako-device>` と `<hako-lineup>` は、3Dビューが必要な場合にだけ `three` を読み込みます。 | `three` for 3D<br>3Dには `three` |
| `.../embed` | `embedCode`: the element, an iframe, a module, the SVG or a data address<br>`embedCode` は、要素、iframe、モジュール、SVG、データ URL のいずれかを返します。 | `three` for the SVG<br>SVG には `three` |
| `.../react` | A thin `<HakoDevice>` wrapper<br>最小限の処理を加える `<HakoDevice>` ラッパーです。 | `react` |
| `.../machines.json` | The machine list as static JSON: key, name, maker, family, year, status, tags, kind IDs and, for drawn devices, size and ports<br>機器の一覧を収めた静的な JSON です。キー、名前、メーカー、製品系列、年、状態、タグ、機器の種類の ID があり、線画のある機器には寸法とポートもあります。 | Nothing<br>なし |
| `.../assets/*` | Ready files: `pi4.glb`, `pi4.svg`, `pi4.thick.svg`, `parts/armor.glb`, `coming-soon.svg`<br>すぐに使えるファイルです。 | Nothing<br>なし |

## Build computers from parts / 部品からコンピューターを組み立てる

A description names a base and what goes on it. Parts attach by mount: a hat on a 40-pin header, a case around a board's sockets, a screen module on a hat's display header, a board on a display's back, a drive in a bay, a stand under a tablet. Each is checked by real millimetres and mount type, and one description makes the mesh and the drawing, so they never disagree.

```ts
import { build } from "@johnmorrisdotca/hako-devices/build";

build({ board: "pi3b", hat: "oled-bonnet" });
build({ board: "pi-zero-2w", case: "unipi" });
build({ board: "pi-zero-2w", solderHeader: true, hat: "oled-bonnet" });
build({ board: "pi5", cooler: "active-cooler", hat: "poe-plus" });
build({ base: "nas-4bay", drives: ["hdd-35", "hdd-35", null, null] });
build({ base: "ipad", stand: null });
```

[docs/parts.md](docs/parts.md) has every part and every rule.

## Styles / スタイル

A drawing style is one small table of settings: line weight, colours, fills. `thin` is the default and `thick` the other, and every device and part is made in each, so another style is one entry. See [docs/styles.md](docs/styles.md).

```html
<hako-device key="pi4" drawing-style="thick"></hako-device>
```

`style="thick"` works too, but `style` is HTML's global attribute and a strict content security policy reports it, so `drawing-style` is the one to use.

## To scale / 実寸スケール

By default each drawing fills its own picture, so a small board looks as big as a tower. With `scale="real"` it has its true size, and `<hako-lineup>` stands machines side by side on one baseline. Lines keep the width their style sets at any size. See [docs/scale.md](docs/scale.md).

```html
<hako-device key="pi-zero" scale="real" unit="2px/mm"></hako-device>
<hako-lineup keys="pi-zero,pi5,nas-2bay" unit="1px/mm" ruler labels></hako-lineup>
```

## A live screen / 画面に描く

Paint a device's screen with your own words or your own canvas. See [docs/element.md](docs/element.md).

```js
const device = document.querySelector("hako-device");
device.paintScreen({ title: "Kitchen", lines: ["3 screens are on"], status: "good" });
device.paintScreen((ctx, width, height) => ctx.fillRect(0, 0, width, height));
```

## React

React keeps `key` for itself, so the wrapper's prop is `device`:

```jsx
import { HakoDevice } from "@johnmorrisdotca/hako-devices/react";

<HakoDevice device="pi4" drawingStyle="thick" />;
<HakoDevice build={{ board: "pi4", case: "armor", hat: "pitft-28" }} />;
```

## No logos, and a word on trademarks / ロゴと商標について

**No mesh or drawing carries a logo, a mark or brand printing.** There is a neutral `print` option, so you can paint your own words on a device at your own risk:

```html
<hako-device key="mac-studio" print="Studio One"></hako-device>
```

Product names appear only as plain descriptive words in the catalogue and the docs. All trademarks belong to their owners, and this project is not affiliated with, sponsored by or endorsed by any of them. The drawings and meshes are original work drawn from plain geometry and published sizes.

## Filter by what a machine is / 機器の特徴で絞り込む

Every machine on the list has a brand and a type, and most a decade. Where a page gives them, it also has the year it was discontinued, its CPU and CPU maker, cores, memory, operating system, screen, ports, wireless (Wi-Fi, Bluetooth, cellular), weight, colour, generation and parts. Every tag names the page it came from, and a test fails on one that does not. A fact with no source is left out, never guessed, so a filter by operating system or colour leaves out machines nobody has sourced yet, and a page about a family is never applied to its models. [docs/machines.md](docs/machines.md#tags) has the kinds and the rules.

```ts
import { catalogue } from "@johnmorrisdotca/hako-devices";
import { matchesPicks } from "@johnmorrisdotca/hako-devices/tags";

const intelLaptops = catalogue().filter(({ key }) => matchesPicks(key, { type: ["Laptop"], cpuMaker: ["Intel"] }));
const wifiMacsOfThe2000s = catalogue().filter(({ key }) => matchesPicks(key, { maker: ["Apple"], decade: ["2000s"], wireless: ["Wi-Fi"], os: ["Mac OS X"] }));
```

To filter by date, `yearOf(key)` gives the year a machine came out, or `null` where no sure year is known, and `inYears(key, { from, to })` keeps a span, both ends included. With a limit set, a machine of unknown year is left out. `yearSpan(keys)` gives the first and last year of a list.

```ts
import { catalogue } from "@johnmorrisdotca/hako-devices";
import { inYears } from "@johnmorrisdotca/hako-devices/tags";

const upTo2010 = catalogue().filter(({ key }) => inYears(key, { to: 2010 }));
```

## Search by device kind / 機器の種類で探す

The gallery search and `findMachines` match names, keys, aliases and device kinds in English, Japanese and French. In the gallery, open **Filters** and choose **Device kind** to browse by tag. The tags come from the catalogue's device types and include broader kinds. For example, a laptop also carries `computer`.

```ts
import { findMachines } from "@johnmorrisdotca/hako-devices/tags";

findMachines("ノートパソコン").some(({ key }) => key === "macbook"); // true
findMachines("handheld console").some(({ key }) => key === "game-gear"); // true
findMachines("single-board computer", { tag: "single-board-computer" }).some(({ key }) => key === "pi4"); // true
```

Each catalogue entry and JSON machine has sorted `tagIds`. Use `TAGS` for the labels and parent IDs, `tagIdsOf(key)` for one machine, and `facetCounts(keys, picks).tag` for counts by kind. The `tag` pick combines with facets such as `maker`. An array of tags accepts any of its IDs.

## Find a machine by a nickname / 通称で機器を探す

Every machine has a key and can have aliases: other names it goes by. `findMachine` takes either.

```ts
import { findMachine } from "@johnmorrisdotca/hako-devices";

findMachine("trash-can")?.key; // "mac-pro-late-2013"
findMachine("raspberry-pi-zero")?.key; // "rpi-zero"
```

[docs/machines.md](docs/machines.md#aliases) has the rules. The aliases are in the machine list as JSON, below, and the demo's search matches them.

## The machine list as JSON / 機器の一覧（JSON）

Every machine is also one static file, for a page or a script that wants the list and no code: `@johnmorrisdotca/hako-devices/machines.json`, and https://johnmorrisdotca.github.io/hako-devices/machines.json on the demo site (it allows other sites to read it). Each machine has its `key`, `name`, `aliases`, `maker`, `family`, `status`, `mesh`, `tags`, `tagIds` and, for a drawn device, `size` in millimetres and `ports`. [docs/machines.md](docs/machines.md) has every field, and what is left out and why.

**When machines are added, the list is regenerated and published with them.** Run `pnpm wishlist` and then `pnpm machines`, and commit `data/machines.json` with the machine. `pnpm check` fails when the file is out of date, so a machine cannot go in without it; the build ships the file in the package and every push to `main` puts it on the demo site.

## Groups and colours / グループと色

`groupLayout` and `groupSample` lay out a group's picture, a few of its machines in a bunch. `FINISHES` lists a machine's other colours that have a drawing, each a device of its own. See [docs/assets.md](docs/assets.md).

**What colours a machine came in** is in its own entry point, because the table is large: `coloursOf(key)` from `@johnmorrisdotca/hako-devices/colours` gives each colour's name in the maker's word, the pages that say so, a swatch that says how it is known, and the key of its drawing, or null when it has none. An empty list means nobody has checked that machine yet, not that it has no colours; a colour with no drawing is still listed. `<hako-device body-colour="#e8a0b4">` shows the colour on the body of the mesh, in the 3D view.

```ts
import { coloursOf, colouredKeys } from "@johnmorrisdotca/hako-devices/colours";

coloursOf("imac-1998")[0].name; // "Bondi Blue"
coloursOf("macbook-air-m2-2022").length; // 4
coloursOf("macbook-air-m2-2022").find(({ name }) => name === "Silver")?.drawing; // "macbook-air-13-silver"
coloursOf("macbook-air-m2-2022").find(({ name }) => name === "Starlight")?.drawing; // null
coloursOf("a-machine-nobody-has").length; // 0
colouredKeys().length > 300; // true
```

## Versions / バージョン

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

| Version | What changes in it |
| --- | --- |
| Patch (1.0.**1**) | Fixes that do not change any drawing. |
| Minor (1.**1**.0) | New devices, devices redrawn, and new options. A redrawn device is always named in the [changelog](./CHANGELOG.md), and its `revision` goes up in `revisions.json`. |
| Major (**2**.0.0) | Removing a key or an export, or a breaking change to the API. |

A device key is a promise: it is never removed, and never renamed so that it stops working. If a device is renamed, the old key still gives the same device, and `RENAMED_IDS` lists it. A part id (`parts/<id>` in the files) is permanent too.

Each device has a `revision` (1, 2, 3 and on) and `revisedIn`, the version where its current drawings first shipped. Both are on every built machine in `machines.json`, and `@johnmorrisdotca/hako-devices/revisions.json` holds the whole history, for every device and for every part under `parts/<id>`. A revision follows the drawings, the SVG in every style. A change to a 3D mesh alone is named in the changelog, but is not counted as a revision.

```js
import list from "@johnmorrisdotca/hako-devices/machines.json" with { type: "json" };

const pi4 = list.machines.find((machine) => machine.key === "pi4");
console.log(pi4.revision, pi4.revisedIn); // 1 0.1.0
```

If your pages need a device to look exactly as it does today, pin an exact version (`"@johnmorrisdotca/hako-devices": "1.0.0"`, or `hako-devices@1.0.0` in a CDN address) rather than a range or `@1`. Old versions stay on npm and on the CDN. The package does not keep old drawings inside itself.

## Languages / 言語

The few words an element says itself (a ruler's spoken name, a machine still to be drawn, the tilt button) are English,
Japanese or French: the element's own `lang`, the nearest one above it, or the page's. A machine's name is a product name and
stays as it is. `HAKO_STRINGS`, `hakoLanguageOf` and `hakoSay` are exported, and every line is listed beside its English
in [docs/strings-ja.md](docs/strings-ja.md) and [docs/strings-fr.md](docs/strings-fr.md). The guides are in Japanese too.

## Coming soon / 準備中

The catalogue also lists machines with no mesh yet (`status: "planned"`). They have a name and no shape: the gallery and `<hako-device key="...">` show the one "Coming soon" picture for each, and `catalogue()`, `statusOf(key)` and `catalogueCounts()` say which is which. [docs/wishlist.md](docs/wishlist.md) is the list.

## Help fill it in / 一覧を充実させるには

**This list has gaps, and you can help close them.** Thousands of machines are listed, and many are missing a size, a CPU, a year or a date. Most are still waiting for a drawing, and some drawings are missing details a real owner would spot at once. If you know a machine, or have one on your desk, you can make this better:

- **Add a fact you can source:** a size, a CPU, a release or end-of-support date, or where a button or camera really sits.
- **Correct something wrong:** a wrong fact matters more than a missing one, so these come first.
- **Add a machine that is missing,** or a whole product line nobody has listed yet.
- **Look at a drawing beside the real thing** and tell us what is off.

A blank is always fine. A guess never is: every fact names the page it came from, so please link yours. [Open an issue](https://github.com/johnmorrisdotca/hako-devices/issues) with the machine, the fact and the link, or send a pull request following [CONTRIBUTING.md](CONTRIBUTING.md#add-or-correct-a-fact).

**Want to draw machines?** [Building machines](docs/building-machines.md) has the steps, the mistakes to avoid and ready prompts for directing a coding agent to the same standard.

## Development / 開発

`pnpm lint` runs Biome. `pnpm check` also checks strict TypeScript, builds and checks the packed package, and runs Vitest with a coverage floor. `pnpm verify` adds the docs' examples and Playwright, including desktop screenshots on Linux and axe accessibility scans. [Contributing](CONTRIBUTING.md#commands) has the commands.

`pnpm lint` は Biome を実行します。`pnpm check` は TypeScript の厳密な型検査、ビルド、配布パッケージの検査、Vitest のカバレッジ下限の確認も行います。`pnpm verify` では、ドキュメントの使用例と、Linux でのデスクトップ画面の比較および axe のアクセシビリティ検査を含む Playwright テストも実行します。コマンドは [Contributing](CONTRIBUTING.md#commands) を参照してください。

## The name / 名前

Hako is the Japanese word 箱 for a box.

## The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Hako Devices is one of forty-three packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games, one engine.
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): world conquest on a real map.

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): collectible card frames.
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a colour-card shedding game.
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a crossword tile race.
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaires.

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a turning cube, 2×2 to 7×7.
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on many grids.
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a line-joining logic puzzle.

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): small Japanese text tools.
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rockets as drawings and 3D.
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): addresses in seven countries.
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computers, phones and consoles, drawn.
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and months as SVG.
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.

**Emblems & heraldry**

- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.


**This package is Hako Devices.** The demos of all forty-three share one header and footer, so each links the rest.
<!-- family:end -->

## The rest / その他

[CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) · [CHANGELOG.md](CHANGELOG.md) · [NOTICE.md](NOTICE.md) · MIT licence
