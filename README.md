<p align="center"><a href="https://johnmorrisdotca.github.io/hako-devices/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hako-devices/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/hako-devices/main/docs/images/thumbnail.png" alt="Hako Devices: a laptop, a Raspberry Pi with its touch screen, a two-bay NAS and an early compact Mac, in 3D." width="1200"></picture></a></p>

<h1 align="center">Hako Devices <sub>箱</sub></h1>

<p align="center"><strong>Line drawings and 3D views of computers, phones, consoles and NAS boxes, from published sizes, that you drop into a page and assemble from parts.</strong><br>
Boards, hats, cases, NAS boxes, desktops, laptops, tablets, game consoles, old phones and more: a <code>.svg</code> and a <code>.glb</code> for each, a web component that shows the drawing first and crossfades to 3D, and a typed model that checks whether a machine really goes together.</p>

<p align="center" lang="ja"><strong>公開された寸法から、コンピューター、スマートフォン、ゲーム機、NASの線画と3Dビューを描きます。ページに置いたり、部品から組み立てたりできます。</strong><br>
基板、HAT、ケース、NAS、デスクトップパソコン、ノートパソコン、タブレット、ゲーム機、昔の携帯電話など、それぞれに <code>.svg</code> と <code>.glb</code> があります。ウェブコンポーネントは線画を先に表示し、徐々に3Dビューに切り替えます。型付きモデルで、機器が実際に組み立てられるかも確認できます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/hako-devices/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/hako-devices/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/hako-devices"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/hako-devices?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/hako-devices/"><strong>Open the demo →</strong></a> · <a href="./docs/parts.md">Build from parts</a> · <a href="./docs/element.md">The element</a> · <a href="./docs/embed.md">Use one on your site</a> · <a href="./docs/scale.md">To scale</a> · <a href="./docs/styles.md">Styles</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/hako-devices/"><strong>デモを開く →</strong></a> · <a href="./docs/parts.md">部品から組み立てる</a> · <a href="./docs/element.md">カスタム要素</a> · <a href="./docs/embed.md">自分のサイトに埋め込む</a> · <a href="./docs/scale.md">実寸表示</a> · <a href="./docs/styles.md">スタイル</a></p>

<p align="center"><img alt="The site, a bright catalogue: a Game Boy turns large in 3D on yellow, with its maker, year and size, beside numbered, coloured tiles of other devices." src="https://raw.githubusercontent.com/johnmorrisdotca/hako-devices/main/docs/images/hero.jpg" width="820"></p>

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

Each device and part has a permanent page, such as [Raspberry Pi 4](https://johnmorrisdotca.github.io/hako-devices/device/pi4/) or [the Armor case](https://johnmorrisdotca.github.io/hako-devices/part/armor/). The QR code opens that page without your filters or view settings.

機器や部品には、それぞれ専用のページがあります。たとえば、[Raspberry Pi 4](https://johnmorrisdotca.github.io/hako-devices/device/pi4/) や [Armor ケース](https://johnmorrisdotca.github.io/hako-devices/part/armor/) です。QR コードから開くと、絞り込みや表示の設定は引き継がれません。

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

| Entry / エントリーポイント | What / 内容 | Needs / 必要なもの |
| --- | --- | --- |
| `@johnmorrisdotca/hako-devices` | The catalogue (`DEVICES`, `catalogue()`, `statusOf`), the parts (`PARTS`), the fit check (`check`), what fits a set of choices and the nearest set that works (`whatFits`, `nearestWorking`, `fillNeeded`), the camera rule (`frameFor`), `findMachine(keyOrAlias)`, mapping helpers (`piKey`, `macKey`, `nasKey`, `pcKey`, `deviceKeyOf`), styles, scale helpers, screen pictures<br>カタログ（`DEVICES`、`catalogue()`、`statusOf`）、部品（`PARTS`）、部品が合うかの確認（`check`）、選んだ部品と組み合わせられるものや、元の選択に最も近い組み立て可能な組み合わせ（`whatFits`、`nearestWorking`、`fillNeeded`）、カメラの構図を決める `frameFor`、`findMachine(keyOrAlias)`、キーの対応を調べる関数（`piKey`、`macKey`、`nasKey`、`pcKey`、`deviceKeyOf`）、スタイル、縮尺を扱う関数、画面用の画像 | Nothing<br>なし |
| `.../tags` | `TAGS`, `findMachines(text, picks)`, `tagIdsOf(key)`, `FACETS`, `tagsOf(key)`, `matchesPicks(key, picks)`, `facetCounts(keys, picks)`, `yearOf(key)`, `datesOf(key)`, `inYears(key, { field, from, to })`, `yearSpan(keys, field)`: filter machines by what they are (brand, type, decade, discontinued year, CPU, memory, operating system, wireless, weight, colour...). Its own entry because the table is large<br>上の定数と関数で、機器をブランド、種類、年代、販売終了年、CPU、メモリ、OS、無線通信、重さ、色などで絞り込めます。データの表が大きいため、エントリーポイントを分けています。 | Nothing<br>なし |
| `.../build` | `build(description)`, `buildDevice(key)`, `buildPart(id)`: one mesh and one drawing. `toGlb`, `Drawing`, `Box`<br>`build(description)`、`buildDevice(key)`、`buildPart(id)` は、メッシュと線画を1つずつ作ります。`toGlb`、`Drawing`、`Box` もあります。 | `three` |
| `.../element` | `<hako-device>` and `<hako-lineup>`: load `three` only when a 3D view is wanted<br>`<hako-device>` と `<hako-lineup>` は、3Dビューが必要な場合にだけ `three` を読み込みます。 | `three` for 3D<br>3Dには `three` |
| `.../embed` | `embedCode`: the element, an iframe, a module, the SVG or a data address<br>`embedCode` は、要素、iframe、モジュール、SVG、データ URL のいずれかを返します。 | `three` for the SVG<br>SVG には `three` |
| `.../react` | A thin `<HakoDevice>` wrapper<br>シンプルな `<HakoDevice>` ラッパーです。 | `react` |
| `.../machines.json` | The machine list as static JSON: key, name, maker, family, release year, dates, status, tags, kind IDs and, for drawn devices, size and ports<br>機器の一覧を収めた静的な JSON です。キー、名前、メーカー、シリーズ、発売年、日付、状態、タグ、機器の種類の ID があり、線画のある機器には寸法とポートもあります。 | Nothing<br>なし |
| `.../assets/*` | Ready files: `pi4.glb`, `pi4.svg`, `pi4.thick.svg`, `parts/armor.glb`, `coming-soon.svg`<br>すぐに使えるファイルです。 | Nothing<br>なし |

## Build computers from parts / 部品からコンピューターを組み立てる

A description names a base and what goes on it. Parts attach by mount: a hat on a 40-pin header, a case around a board's sockets, a screen module on a hat's display header, a board on a display's back, a drive in a bay, a stand under a tablet. Each is checked by real millimetres and mount type, and one description makes the mesh and the drawing, so they never disagree.

組み立ての記述には、土台と、そこに取り付ける部品を指定します。部品にはそれぞれ取り付け先があります。HAT は40ピンヘッダーに、ケースは基板の端子を囲むように、画面モジュールは HAT の画面用ヘッダーに、基板はディスプレイの背面に、ドライブはベイに、スタンドはタブレットの下に取り付けます。どの部品もミリメートル単位の実寸と取り付け方式で確認します。同じ記述からメッシュと線画を作るので、両者に食い違いはありません。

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

すべての部品と組み立てのルールは [docs/parts.md](docs/parts.md) に載っています。

## Styles / スタイル

A drawing style is one small table of settings: line weight, colours, fills. `thin` is the default and `thick` the other, and every device and part is made in each, so another style is one entry. See [docs/styles.md](docs/styles.md).

線画のスタイルは、線の太さ、色、塗りつぶしをまとめた小さな設定表で決まります。標準は `thin` で、もう一つは `thick` です。どの機器や部品も各スタイルで作られるので、新しいスタイルは表に1項目足すだけです。[docs/styles.md](docs/styles.md) をご覧ください。

```html
<hako-device key="pi4" drawing-style="thick"></hako-device>
```

`style="thick"` works too, but `style` is HTML's global attribute and a strict content security policy reports it, so `drawing-style` is the one to use.

`style="thick"` も動きますが、`style` は HTML のグローバル属性で、厳しいコンテンツセキュリティポリシーでは違反として報告されるため、`drawing-style` を使います。

## To scale / 実寸で表示

By default each drawing fills its own picture, so a small board looks as big as a tower. With `scale="real"` it has its true size, and `<hako-lineup>` stands machines side by side on one baseline. Lines keep the width their style sets at any size. See [docs/scale.md](docs/scale.md).

標準では、どの線画もそれぞれの画像いっぱいに表示されるので、小さな基板もタワー型の機器と同じ大きさに見えます。`scale="real"` では実寸に沿った大きさになり、`<hako-lineup>` は機器の底を同じ線にそろえて横に並べます。表示サイズにかかわらず、線の太さはスタイルの設定どおりです。[docs/scale.md](docs/scale.md) をご覧ください。

```html
<hako-device key="pi-zero" scale="real" unit="2px/mm"></hako-device>
<hako-lineup keys="pi-zero,pi5,nas-2bay" unit="1px/mm" ruler labels></hako-lineup>
```

## A live screen / 画面に描く

Paint a device's screen with your own words or your own canvas. See [docs/element.md](docs/element.md).

機器の画面に好きな文字を表示したり、自分のキャンバスで絵を描いたりできます。[docs/element.md](docs/element.md) をご覧ください。

```js
const device = document.querySelector("hako-device");
device.paintScreen({ title: "Kitchen", lines: ["3 screens are on"], status: "good" });
device.paintScreen((ctx, width, height) => ctx.fillRect(0, 0, width, height));
```

## React

React keeps `key` for itself, so the wrapper's prop is `device`:

React では `key` は予約されているため、ラッパーのプロパティには `device` を使います。

```jsx
import { HakoDevice } from "@johnmorrisdotca/hako-devices/react";

<HakoDevice device="pi4" drawingStyle="thick" />;
<HakoDevice build={{ board: "pi4", case: "armor", hat: "pitft-28" }} />;
```

## Battery labels and trademarks / 電池のラベルと商標

Eight cells show the real products with their makers’ names and labels. Duracell Coppertop and Energizer MAX each come in AA, AAA, C and D. The other drawings and meshes carry no logos. Words printed on the real device, such as a model name or “HDMI”, are drawn in plain lettering of our own.

On a machine with round cells, use `cells="energizer"` or `cells="plain"` to change the batteries behind the door. The default is `duracell`. A cell named in `with` takes priority in its own place. Each cell is a model of its own (`duracell-aaa.glb` and so on), loaded when it can first be seen: if you serve the files yourself, serve the cells too.

```html
<hako-device key="palm-iii" cells="energizer" open="battery: 1"></hako-device>
```

All trademarks belong to their owners. Duracell and Energizer are trademarks of their respective owners. This project is not affiliated with, sponsored by or endorsed by either maker. The package’s MIT licence does not cover these marks.

実物を紹介するため、8種類の乾電池にメーカー名とラベルを描いています。Duracell Coppertop と Energizer MAX はそれぞれ単3形、単4形、単2形、単1形です。ほかの線画やメッシュにはロゴを入れていません。機種名や「HDMI」など、実物に印刷されている文字は、独自のシンプルな書体で描いています。

乾電池を使う機器では、`cells="energizer"` または `cells="plain"` で、ふたの中の電池を選べます。初期設定は `duracell` です。`with` で電池を指定した場所では、その指定が優先されます。電池は1本ずつ別のモデル（`duracell-aaa.glb` など）で、見えるようになったときに読み込みます。ファイルを自分で配信する場合は、電池のモデルも一緒に置いてください。

商標はすべて各権利者のものです。Duracell と Energizer はそれぞれの権利者の商標です。このプロジェクトはどちらのメーカーとも提携しておらず、協賛や推奨も受けていません。このパッケージの MIT ライセンスは、これらの商標には適用されません。

You can add your own words with `print` at your own risk. / `print` で好きな文字を入れられます。ご自身の責任でお使いください。

```html
<hako-device key="mac-studio" print="Studio One"></hako-device>
```

## Filter by what a machine is / 機器の特徴で絞り込む

Every machine on the list has a brand and a type, and most a decade. Where a page gives them, it also has the year it was discontinued, its CPU and CPU maker, cores, memory, operating system, screen, ports, wireless (Wi-Fi, Bluetooth, cellular), weight, colour, generation and parts. Every tag names the page it came from, and a test fails on one that does not. A fact with no source is left out, never guessed, so a filter by operating system or colour leaves out machines nobody has sourced yet, and a page about a family is never applied to its models. [docs/machines.md](docs/machines.md#tags) has the kinds and the rules.

一覧のすべての機器にブランドと種類があり、ほとんどの機器に年代もあります。出典のページに情報があれば、販売終了年、CPU とそのメーカー、コア数、メモリ、OS、画面、ポート、無線通信（Wi-Fi、Bluetooth、モバイル通信）、重さ、色、世代、部品も載せています。すべてのタグに出典のページを記録し、出典がないタグがあればテストは失敗します。出典がない情報は推測で埋めずに省きます。そのため、OS や色で絞り込むと、該当する情報の出典がまだない機器は結果に入りません。シリーズ全体を扱うページを、個々のモデルの出典にすることもありません。タグの種類とルールは [docs/machines.md](docs/machines.md#tags) に載っています。

```ts
import { catalogue } from "@johnmorrisdotca/hako-devices";
import { matchesPicks } from "@johnmorrisdotca/hako-devices/tags";

const intelLaptops = catalogue().filter(({ key }) => matchesPicks(key, { type: ["Laptop"], cpuMaker: ["Intel"] }));
const wifiMacsOfThe2000s = catalogue().filter(({ key }) => matchesPicks(key, { maker: ["Apple"], decade: ["2000s"], wireless: ["Wi-Fi"], os: ["Mac OS X"] }));
```

To filter by date, `yearOf(key)` gives the year a machine came out, or `null` where no sure year is known, and `inYears(key, { from, to })` keeps a span, both ends included. With a limit set, a machine of unknown year is left out. `yearSpan(keys)` gives the first and last year of a list.

年で絞り込むには、`yearOf(key)` で機器の発売年を調べられます。年がはっきりしない場合は `null` が返ります。`inYears(key, { from, to })` は、指定した範囲の機器だけを残し、始まりの年と終わりの年も含みます。どちらかの境界を指定すると、年がわからない機器は結果に入りません。`yearSpan(keys)` は一覧の中で最も早い年と最も遅い年を返します。

In the gallery, choose which year to use under **Filters**. In code, set `field` to `"discontinued"`, `"lastUpdate"` or `"supportEnded"`. The last recorded update can come before the end of support. `datesOf(key)` gives the four dates as `YYYY-MM-DD` or `null` for each unknown date.

ギャラリーの **絞り込み** で、どの年で絞り込むかを選べます。コードでは `field` に `"discontinued"`（販売終了）、`"lastUpdate"`（最後の更新）、`"supportEnded"`（サポート終了）のいずれかを指定します。最後に記録された更新の後もサポートが続くことがあります。`datesOf(key)` は4つの日付を `YYYY-MM-DD` 形式で返し、不明な日付は `null` になります。

```ts
import { catalogue } from "@johnmorrisdotca/hako-devices";
import { datesOf, inYears } from "@johnmorrisdotca/hako-devices/tags";

const upTo2010 = catalogue().filter(({ key }) => inYears(key, { to: 2010 }));
const salesEnded = catalogue().filter(({ key }) => inYears(key, { field: "discontinued", to: 2010 }));
datesOf("ipad-2").lastUpdate; // "2019-07-22"
```

## Search by device kind / 機器の種類で探す

The gallery search and `findMachines` match names, keys, aliases and device kinds in English, Japanese and French. In the gallery, open **Filters** and choose **Device kind** to browse by tag. The tags come from the catalogue's device types and include broader kinds. For example, a laptop also carries `computer`.

ギャラリーの検索と `findMachines` では、英語、日本語、フランス語で、名前、キー、通称、機器の種類を探せます。ギャラリーでタグから探すには、**Filters（絞り込み）** を開き、**機器の種類**を選びます。タグはカタログにある機器の種類をもとにしており、より広い種類も含みます。たとえば、ノートパソコンには `computer` のタグも付きます。

```ts
import { findMachines } from "@johnmorrisdotca/hako-devices/tags";

findMachines("ノートパソコン").some(({ key }) => key === "macbook"); // true
findMachines("handheld console").some(({ key }) => key === "game-gear"); // true
findMachines("single-board computer", { tag: "single-board-computer" }).some(({ key }) => key === "pi4"); // true
```

Each catalogue entry and JSON machine has sorted `tagIds`. Use `TAGS` for the labels and parent IDs, `tagIdsOf(key)` for one machine, and `facetCounts(keys, picks).tag` for counts by kind. The `tag` pick combines with facets such as `maker`. An array of tags accepts any of its IDs.

カタログと JSON の各機器には、並べ替え済みの `tagIds` があります。タグの表示名と親の ID には `TAGS`、1台分のタグ ID には `tagIdsOf(key)`、種類ごとの件数には `facetCounts(keys, picks).tag` を使います。`tag` は `maker` などの絞り込み条件と組み合わせられます。タグを配列で指定すると、その中のどれか一つの ID に合う機器が見つかります。

## Find a machine by a nickname / 通称で機器を探す

Every machine has a key and can have aliases: other names it goes by. `findMachine` takes either.

すべての機器にはキーがあり、通称が付いていることもあります。`findMachine` にはキーと通称のどちらも渡せます。

```ts
import { findMachine } from "@johnmorrisdotca/hako-devices";

findMachine("trash-can")?.key; // "mac-pro-late-2013"
findMachine("raspberry-pi-zero")?.key; // "rpi-zero"
```

[docs/machines.md](docs/machines.md#aliases) has the rules. The aliases are in the machine list as JSON, below, and the demo's search matches them.

通称のルールは [docs/machines.md](docs/machines.md#aliases) に載っています。通称は下で紹介する機器一覧の JSON に含まれ、デモでも通称で検索できます。

## The machine list as JSON / 機器の一覧（JSON）

Every machine is also one static file, for a page or a script that wants the list and no code: `@johnmorrisdotca/hako-devices/machines.json`, and https://johnmorrisdotca.github.io/hako-devices/machines.json on the demo site (it allows other sites to read it). Each machine has its `key`, `name`, `aliases`, `maker`, `family`, `year`, `released`, `discontinued`, `lastUpdate`, `supportEnded`, `status`, `mesh`, `tags`, `tagIds` and, for a drawn device, `size` in millimetres and `ports`. [docs/machines.md](docs/machines.md) has every field, and what is left out and why.

パッケージのコードを読み込まずに、ページやスクリプトで一覧だけを使えるよう、全機器を一つの静的ファイルにまとめています。`@johnmorrisdotca/hako-devices/machines.json` と、デモサイトの https://johnmorrisdotca.github.io/hako-devices/machines.json から取得できます。デモサイトのファイルはほかのサイトからも読み込めます。各機器に `key`、`name`、`aliases`、`maker`、`family`、`year`、`released`、`discontinued`、`lastUpdate`、`supportEnded`、`status`、`mesh`、`tags`、`tagIds` があり、線画のある機器にはミリメートル単位の `size` と `ports` もあります。[docs/machines.md](docs/machines.md) に、すべての項目と、省かれる情報やその理由が載っています。

**When machines are added, the list is regenerated and published with them.** Run `pnpm wishlist` and then `pnpm machines`, and commit `data/machines.json` with the machine. `pnpm check` fails when the file is out of date, so a machine cannot go in without it; the build ships the file in the package and every push to `main` puts it on the demo site.

**機器を追加するときは、一覧を作り直し、追加した機器と一緒に公開します。** `pnpm wishlist`、`pnpm machines` の順に実行し、機器の追加と一緒に `data/machines.json` をコミットしてください。ファイルが古いと `pnpm check` が失敗するので、一覧を更新せずに機器を追加することはできません。ビルド時にファイルが配布パッケージに入り、`main` にプッシュするたびにデモサイトにも載ります。

## Groups and colours / グループと色

`groupLayout` and `groupSample` lay out a group's picture, a few of its machines in a bunch. `FINISHES` lists a machine's other colours that have a drawing, each a device of its own. See [docs/assets.md](docs/assets.md).

`groupLayout` と `groupSample` は、グループから数台を選んで一枚の画像に並べます。`FINISHES` には、線画がある別の色が載っていて、色ごとに別の機器として扱います。[docs/assets.md](docs/assets.md) をご覧ください。

**What colours a machine came in** is in its own entry point, because the table is large: `coloursOf(key)` from `@johnmorrisdotca/hako-devices/colours` gives each colour's name in the maker's word, the pages that say so, a swatch that says how it is known, and the key of its drawing, or null when it has none. An empty list means nobody has checked that machine yet, not that it has no colours; a colour with no drawing is still listed. `<hako-device body-colour="#e8a0b4">` shows the colour on the body of the mesh, in the 3D view.

**機器にどんな色があったか**をまとめた表は大きいため、別のエントリーポイントにしています。`@johnmorrisdotca/hako-devices/colours` の `coloursOf(key)` は、メーカーが使う色の名前、その色があったことを示すページ、色見本（どうやって色を確認したかも分かります）、その色の線画のキーを返します。線画がなければ、そのキーは `null` です。一覧が空なのは、その機器の色がまだ確認されていないという意味で、色がなかったという意味ではありません。線画がない色も一覧に載ります。`<hako-device body-colour="#e8a0b4">` を指定すると、3Dビューでメッシュの本体にその色が付きます。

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

1.0.0 以降、このパッケージは[セマンティック バージョニング](https://semver.org/)に従います。

| Version / バージョン | What changes in it / 変更内容 |
| --- | --- |
| Patch (1.0.**1**) | Fixes that do not change any drawing.<br>線画が変わらない修正です。 |
| Minor (1.**1**.0) | New devices, devices redrawn, and new options. A redrawn device is always named in the [changelog](./CHANGELOG.md), and its `revision` goes up in `revisions.json`.<br>新しい機器、描き直した機器、新しいオプションが入ります。描き直した機器は必ず[変更履歴](./CHANGELOG.md)に記載し、`revisions.json` の `revision` を増やします。 |
| Major (**2**.0.0) | Removing a key or an export, or a breaking change to the API.<br>キーやエクスポートの削除、または互換性がなくなる API の変更です。 |

A device key is a promise: it is never removed, and never renamed so that it stops working. If a device is renamed, the old key still gives the same device, and `RENAMED_IDS` lists it. A part id (`parts/<id>` in the files) is permanent too.

機器のキーは、今後も使えるようにします。キーを削除したり、名前を変えて使えなくしたりすることはありません。機器の名前が変わっても、以前のキーで同じ機器を取得でき、そのキーは `RENAMED_IDS` に載ります。部品の ID（ファイル内では `parts/<id>`）も変わりません。

Each device has a `revision` (1, 2, 3 and on) and `revisedIn`, the version where its current drawings first shipped. Both are on every built machine in `machines.json`, and `@johnmorrisdotca/hako-devices/revisions.json` holds the whole history, for every device and for every part under `parts/<id>`. A revision follows the drawings, the SVG in every style. A change to a 3D mesh alone is named in the changelog, but is not counted as a revision.

各機器には `revision`（1、2、3 と続く改訂番号）と、現在の線画を初めて配布したバージョンを示す `revisedIn` があります。`machines.json` では作成済みのすべての機器にこの2項目があり、`@johnmorrisdotca/hako-devices/revisions.json` には各機器と `parts/<id>` 以下の各部品の履歴がすべて載っています。改訂番号は、各スタイルの SVG 線画の変更に合わせて増えます。3Dメッシュだけの変更は変更履歴に記載しますが、改訂番号は増えません。

```js
import list from "@johnmorrisdotca/hako-devices/machines.json" with { type: "json" };

const pi4 = list.machines.find((machine) => machine.key === "pi4");
console.log(pi4.revision, pi4.revisedIn); // 1 0.1.0
```

If your pages need a device to look exactly as it does today, pin an exact version (`"@johnmorrisdotca/hako-devices": "1.0.0"`, or `hako-devices@1.0.0` in a CDN address) rather than a range or `@1`. Old versions stay on npm and on the CDN. The package does not keep old drawings inside itself.

ページ上で機器の見た目を今とまったく同じに保つ必要がある場合は、バージョン範囲や `@1` ではなく、特定のバージョンに固定してください（`"@johnmorrisdotca/hako-devices": "1.0.0"`、または CDN のアドレスに `hako-devices@1.0.0`）。古いバージョンは npm と CDN に残ります。パッケージ自体には古い線画を残しません。

## Languages / 言語

The few words an element says itself (a ruler's spoken name, a machine still to be drawn, the tilt button) are English,
Japanese or French: the element's own `lang`, the nearest one above it, or the page's. A machine's name is a product name and
stays as it is. `HAKO_STRINGS`, `hakoLanguageOf` and `hakoSay` are exported, and every line is listed beside its English
in [docs/strings-ja.md](docs/strings-ja.md) and [docs/strings-fr.md](docs/strings-fr.md). The guides are in Japanese too.

要素自体が出す短い文言（読み上げ用の定規の名前、まだ線画がない機器の表示、傾けて回すボタンのラベル）は、英語、日本語、フランス語のいずれかになります。要素自身の `lang`、言語を指定した最も近い祖先要素、ページの順に言語を決めます。機器の名前は製品名なので、そのまま表示します。`HAKO_STRINGS`、`hakoLanguageOf`、`hakoSay` をエクスポートしており、すべての文言が英語と並べて [docs/strings-ja.md](docs/strings-ja.md) と [docs/strings-fr.md](docs/strings-fr.md) に載っています。ガイドも日本語で読めます。

## Coming soon / 準備中

The catalogue also lists machines with no mesh yet (`status: "planned"`). They have a name and no shape: the gallery and `<hako-device key="...">` show the one "Coming soon" picture for each, and `catalogue()`, `statusOf(key)` and `catalogueCounts()` say which is which. [docs/wishlist.md](docs/wishlist.md) is the list.

カタログには、まだメッシュがない機器（`status: "planned"`）も載っています。名前だけで形はないので、ギャラリーでも `<hako-device key="...">` でも、どの機器にも同じ「準備中」の画像が表示されます。`catalogue()`、`statusOf(key)`、`catalogueCounts()` で作成済みか準備中かを確認できます。一覧は [docs/wishlist.md](docs/wishlist.md) にあります。

## Help fill it in / 一覧を充実させるには

**This list has gaps, and you can help close them.** Thousands of machines are listed, and many are missing a size, a CPU, a year or a date. Most are still waiting for a drawing, and some drawings are missing details a real owner would spot at once. If you know a machine, or have one on your desk, you can make this better:

**この一覧にはまだ空欄があり、情報を補うお手伝いをお願いしています。** 数千台の機器を載せていますが、寸法、CPU、年、日付の情報がない機器も多くあります。ほとんどはまだ線画がなく、線画があっても、実物を持っていればすぐに気づくような細部が抜けていることがあります。よく知っている機器や手元にある機器があれば、次のような形で協力できます。

- **Add a fact you can source:** a size, a CPU, a release or end-of-support date, or where a button or camera really sits.
  <br>**出典を示せる情報を追加してください。** 寸法、CPU、発売日やサポート終了日、ボタンやカメラの実際の位置などです。
- **Correct something wrong:** a wrong fact matters more than a missing one, so these come first.
  <br>**間違いを直してください。** 情報がないことよりも誤った情報のほうが問題なので、修正を優先します。
- **Add a machine that is missing,** or a whole product line nobody has listed yet.
  <br>**一覧にない機器を追加してください。** まだ何も載っていないシリーズをまとめて追加することもできます。
- **Look at a drawing beside the real thing** and tell us what is off.
  <br>**実物と線画を見比べて**、違うところを教えてください。

A blank is always fine. A guess never is: every fact names the page it came from, so please link yours. [Open an issue](https://github.com/johnmorrisdotca/hako-devices/issues) with the machine, the fact and the link, or send a pull request following [CONTRIBUTING.md](CONTRIBUTING.md#add-or-correct-a-fact).

わからない情報は空欄のままでかまいません。推測では埋めません。どの情報にも出典のページを添えているので、リンクを付けてください。機器、情報、出典へのリンクを添えて [Issue を作成](https://github.com/johnmorrisdotca/hako-devices/issues)するか、[CONTRIBUTING.md](CONTRIBUTING.md#add-or-correct-a-fact) に沿ってプルリクエストを送ってください。

**Want to draw machines?** [Building machines](docs/building-machines.md) has the steps, the mistakes to avoid and ready prompts for directing a coding agent to the same standard.

**機器を描いてみたいですか？** [機器の作り方](docs/building-machines.md)には、手順、避けたい間違い、コーディングエージェントに同じ基準で作業を頼むための、そのまま使える指示文が載っています。

## Development / 開発

`pnpm lint` runs Biome. `pnpm check` also checks strict TypeScript, builds and checks the packed package, and runs Vitest with a coverage floor. `pnpm verify` adds the docs' examples and Playwright, including desktop screenshots on Linux and axe accessibility scans. [Contributing](CONTRIBUTING.md#commands) has the commands.

`pnpm lint` は Biome を実行します。`pnpm check` は TypeScript の厳密な型検査、ビルド、配布パッケージの検査、Vitest のカバレッジ下限の確認も行います。`pnpm verify` では、ドキュメントの使用例と、Linux でのデスクトップ画面の比較および axe のアクセシビリティ検査を含む Playwright テストも実行します。コマンドは [Contributing](CONTRIBUTING.md#commands) を参照してください。

<a name="the-name"></a>

## The name / 名前

Hako is the Japanese word 箱 for a box.

Hako は、日本語の「箱」のことです。

## The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Hako Devices is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Hako Devices は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

| Name / 名前 | Description / 説明 | Version | Downloads<br>last month |
| :-- | :-- | :-- | --: |
| **Drawings / 図とイラスト** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/chizu.webp" width="40" align="middle" alt=""> **[Chizu](https://github.com/johnmorrisdotca/chizu)** 地図 | Maps of the world and its regions<br>世界と各地域の地図 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/chizu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/chizu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/dougu-sports.webp" width="40" align="middle" alt=""> **[Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports)** 道具 | Sports emblems and gear as SVG<br>SVG のスポーツのエンブレムと用具 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dougu-sports-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dougu-sports-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/fuda-cards.webp" width="40" align="middle" alt=""> **[Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards)** 札 | Frames for collectible cards<br>コレクション用のカード枠 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/fuda-cards-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/fuda-cards-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hako-devices.webp" width="40" align="middle" alt=""> **[Hako Devices](https://github.com/johnmorrisdotca/hako-devices)** 箱 | Computer, phone and console drawings<br>コンピューター、携帯電話、ゲーム機の図 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hako-devices-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hako-devices-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hata.webp" width="40" align="middle" alt=""> **[Hata](https://github.com/johnmorrisdotca/hata)** 旗 | Flags as SVG<br>SVG の旗 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hata-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hata-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kamon-crests.webp" width="40" align="middle" alt=""> **[Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests)** 家紋 | Japanese family crests as SVG<br>日本の家紋を SVG で | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kamon-crests-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kamon-crests-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/koyomi-calendars.webp" width="40" align="middle" alt=""> **[Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars)** 暦 | Calendar icons and calendars as SVG<br>SVG のカレンダーアイコンと月間カレンダー | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/koyomi-calendars-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/koyomi-calendars-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kyogijo-stadiums.webp" width="40" align="middle" alt=""> **[Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums)** 競技場 | Sports venues drawn to scale<br>縮尺どおりに描いた競技場 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kyogijo-stadiums-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kyogijo-stadiums-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/senshu-jerseys.webp" width="40" align="middle" alt=""> **[Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys)** 選手 | Sports jerseys and kits as SVG<br>SVG のスポーツ用ジャージとユニフォーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/senshu-jerseys-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/senshu-jerseys-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/taisen-brackets.webp" width="40" align="middle" alt=""> **[Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets)** 対戦 | Tournament brackets as SVG<br>SVG のトーナメント表 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/taisen-brackets-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/taisen-brackets-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tatemono-towers.webp" width="40" align="middle" alt=""> **[Tatemono Towers](https://github.com/johnmorrisdotca/tatemono-towers)** 建物 | Towers and buildings drawn to scale<br>縮尺どおりに描いた塔や建物 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tatemono-towers-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tatemono-towers-d.svg) |
| **Games / ゲーム** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/domino.webp" width="40" align="middle" alt=""> **[Domino](https://github.com/johnmorrisdotca/domino)** ドミノ | Dominoes and Mexican Train<br>ドミノとメキシカントレイン | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/domino-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/domino-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/gunjin.webp" width="40" align="middle" alt=""> **[Gunjin](https://github.com/johnmorrisdotca/gunjin)** 軍人 | Hidden-rank strategy games<br>駒の階級を隠して遊ぶ戦略ゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/gunjin-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/gunjin-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hitotsu.webp" width="40" align="middle" alt=""> **[Hitotsu](https://github.com/johnmorrisdotca/hitotsu)** 一つ | A coloured-card shedding game<br>色つきのカードを出し切るゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hitotsu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hitotsu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/houseki.webp" width="40" align="middle" alt=""> **[Houseki](https://github.com/johnmorrisdotca/houseki)** 宝石 | Gem matching puzzles<br>宝石をそろえるパズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/houseki-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/houseki-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/jarajara.webp" width="40" align="middle" alt=""> **[Jarajara](https://github.com/johnmorrisdotca/jarajara)** ジャラジャラ | Mahjong tiles as SVG<br>SVG の麻雀牌 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jarajara-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jarajara-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/jirai.webp" width="40" align="middle" alt=""> **[Jirai](https://github.com/johnmorrisdotca/jirai)** 地雷 | Minesweeper with no guessing<br>当てずっぽうに頼らず解けるマインスイーパー | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jirai-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jirai-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/karakuri.webp" width="40" align="middle" alt=""> **[Karakuri](https://github.com/johnmorrisdotca/karakuri)** からくり | Eight hyper-casual puzzles<br>手軽に遊べる8種類のパズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/karakuri-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/karakuri-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kazu.webp" width="40" align="middle" alt=""> **[Kazu](https://github.com/johnmorrisdotca/kazu)** 数 | Sudoku and other number puzzles<br>ナンプレなどの数字パズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kazu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kazu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/korokoro.webp" width="40" align="middle" alt=""> **[Korokoro](https://github.com/johnmorrisdotca/korokoro)** コロコロ | Dice and their odds<br>ダイスと出目の確率 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/korokoro-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/korokoro-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kumimoji.webp" width="40" align="middle" alt=""> **[Kumimoji](https://github.com/johnmorrisdotca/kumimoji)** 組み文字 | A fast crossword tile game<br>文字タイルをクロスワードのように並べて速さを競うゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kumimoji-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kumimoji-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kyuubu.webp" width="40" align="middle" alt=""> **[Kyuubu](https://github.com/johnmorrisdotca/kyuubu)** キューブ | A cube puzzle, 2×2 to 7×7<br>回して遊ぶキューブパズル（2×2〜7×7） | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kyuubu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kyuubu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/meikyuu.webp" width="40" align="middle" alt=""> **[Meikyuu](https://github.com/johnmorrisdotca/meikyuu)** 迷宮 | Mazes on grids of many shapes<br>さまざまな形のマスで作る迷路 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/meikyuu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/meikyuu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/narabe.webp" width="40" align="middle" alt=""> **[Narabe](https://github.com/johnmorrisdotca/narabe)** 並べ | Abstract board games on one engine<br>一つのエンジンで動くアブストラクトゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/narabe-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/narabe-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/sugoroku.webp" width="40" align="middle" alt=""> **[Sugoroku](https://github.com/johnmorrisdotca/sugoroku)** 双六 | Backgammon and its variants<br>バックギャモンとその派生ルール | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/sugoroku-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/sugoroku-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/suido.webp" width="40" align="middle" alt=""> **[Suido](https://github.com/johnmorrisdotca/suido)** 水道 | A pipe puzzle<br>パイプをつなぐパズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/suido-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/suido-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tenka.webp" width="40" align="middle" alt=""> **[Tenka](https://github.com/johnmorrisdotca/tenka)** 天下 | A conquest game on a real map<br>実際の地図で遊ぶ征服ゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tenka-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tenka-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tobiishi.webp" width="40" align="middle" alt=""> **[Tobiishi](https://github.com/johnmorrisdotca/tobiishi)** 飛び石 | Peg solitaire<br>ペグ・ソリティア | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tobiishi-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tobiishi-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/toranpu.webp" width="40" align="middle" alt=""> **[Toranpu](https://github.com/johnmorrisdotca/toranpu)** トランプ | Playing cards and solitaire<br>トランプとソリティア | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/toranpu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/toranpu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tsunagi.webp" width="40" align="middle" alt=""> **[Tsunagi](https://github.com/johnmorrisdotca/tsunagi)** 繋ぎ | A connect-the-pairs puzzle<br>線をつなぐ論理パズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tsunagi-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tsunagi-d.svg) |
| **Look-ups / 辞典・データ** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/bushu.webp" width="40" align="middle" alt=""> **[Bushu](https://github.com/johnmorrisdotca/bushu)** 部首 | Find a kanji by its parts<br>漢字を部品から探す | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/bushu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/bushu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/darekana.webp" width="40" align="middle" alt=""> **[Darekana](https://github.com/johnmorrisdotca/darekana)** 誰かな | Japanese family names looked up<br>日本の名字を調べる | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/darekana-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/darekana-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/jisho.webp" width="40" align="middle" alt=""> **[Jisho](https://github.com/johnmorrisdotca/jisho)** 辞書 | Japanese words and kanji<br>日本語の単語と漢字 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jisho-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jisho-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kinshu.webp" width="40" align="middle" alt=""> **[Kinshu](https://github.com/johnmorrisdotca/kinshu)** 金種 | Currencies, cash and exchange rates<br>通貨、現金、為替レート | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kinshu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kinshu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kotoba.webp" width="40" align="middle" alt=""> **[Kotoba](https://github.com/johnmorrisdotca/kotoba)** 言葉 | Word lists and word-game rules<br>単語リストとことば遊びのルール | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kotoba-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kotoba-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kuni.webp" width="40" align="middle" alt=""> **[Kuni](https://github.com/johnmorrisdotca/kuni)** 国 | Countries and their regions<br>世界の国と行政区画 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kuni-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kuni-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/meigen-sports.webp" width="40" align="middle" alt=""> **[Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports)** 名言 | Sports quotations and history<br>スポーツの名言と歴史 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/meigen-sports-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/meigen-sports-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/nanori.webp" width="40" align="middle" alt=""> **[Nanori](https://github.com/johnmorrisdotca/nanori)** 名乗り | Japanese names for test data<br>テストデータ用の日本人の名前 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/nanori-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/nanori-d.svg) |
| **Text tools / テキストツール** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/address-plus.webp" width="40" align="middle" alt=""> **[Address Plus](https://github.com/johnmorrisdotca/address-plus)** アドレスプラス | Address parsing and formatting<br>住所の解析と整形 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/address-plus-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/address-plus-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/dokokana.webp" width="40" align="middle" alt=""> **[Dokokana](https://github.com/johnmorrisdotca/dokokana)** どこかな | Japanese name search<br>日本人の名前の検索 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dokokana-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dokokana-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hikidashi.webp" width="40" align="middle" alt=""> **[Hikidashi](https://github.com/johnmorrisdotca/hikidashi)** 引き出し | Tools for Japanese text<br>日本語の文章に使える小さなツール | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hikidashi-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hikidashi-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kirimoji.webp" width="40" align="middle" alt=""> **[Kirimoji](https://github.com/johnmorrisdotca/kirimoji)** 切り文字 | A Japanese word splitter, with readings<br>日本語の文章の分かち書きと読み | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kirimoji-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kirimoji-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/korasiku.webp" width="40" align="middle" alt=""> **[Korasiku](https://github.com/johnmorrisdotca/korasiku)** コラシック | Many terms found in a text at once<br>文章の中の多くの語をまとめて検索 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/korasiku-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/korasiku-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/ludishtein.webp" width="40" align="middle" alt=""> **[Ludishtein](https://github.com/johnmorrisdotca/ludishtein)** ルーディシュタイン | The closest word in a list<br>いちばん近い単語の検索 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/ludishtein-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/ludishtein-d.svg) |
| **Developer tools / 開発ツール** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/rest-in-pieces.webp" width="40" align="middle" alt=""> **[REST in Pieces](https://github.com/spxis/rest-in-pieces)** レスト・イン・ピーシーズ | Seeded test data and REST APIs<br>シード値で再現できるテストデータと REST API | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/rest-in-pieces-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/rest-in-pieces-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/sumilabu-client.webp" width="40" align="middle" alt=""> **[SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client)** スミラブ・クライアント | A ticket and telemetry client<br>チケットとテレメトリーのクライアント | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/sumilabu-client-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/sumilabu-client-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tane.webp" width="40" align="middle" alt=""> **[Tane](https://github.com/johnmorrisdotca/tane)** 種 | Seeded random numbers<br>シード値で再現できる乱数 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tane-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tane-d.svg) |
| **Fonts / フォント** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/asanova.webp" width="40" align="middle" alt=""> **[Asanova](https://github.com/johnmorrisdotca/asanova)** アサノヴァ | A single-case Latin and kana display font<br>欧文大文字とかなの見出し用書体 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/asanova-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/asanova-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/dotastra.webp" width="40" align="middle" alt=""> **[Dotastra](https://github.com/johnmorrisdotca/dotastra)** ドタストラ | An alphabet of bars and dots<br>棒と点だけのアルファベットのフォント | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dotastra-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dotastra-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kamon-font.webp" width="40" align="middle" alt=""> **[Kamon Font](https://github.com/johnmorrisdotca/kamon-font)** 家紋フォント | Japanese family crests as a font<br>日本の家紋を収録したフォント | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kamon-font-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kamon-font-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/michroma-jp.webp" width="40" align="middle" alt=""> **[Microma JP](https://github.com/johnmorrisdotca/michroma-jp)** ミクロマ | A wide Latin and kana display font<br>横長の欧文・かなの見出し用書体 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/michroma-jp-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/michroma-jp-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/moji-editor.webp" width="40" align="middle" alt=""> **[Moji Editor](https://github.com/johnmorrisdotca/moji-editor)** 文字エディター | An open-source glyph editor<br>フォントの字形を描くオープンソースのエディター | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/moji-editor-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/moji-editor-d.svg) |
| **Space Program X** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/chikyu-earth.webp" width="40" align="middle" alt=""> **[Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth)** 地球 | A line-drawn globe<br>線画の地球儀 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/chikyu-earth-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/chikyu-earth-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hoshi-stars.webp" width="40" align="middle" alt=""> **[Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars)** 星 | Stars, constellations and sky maps<br>恒星、星座、星図 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hoshi-stars-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hoshi-stars-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/uchusen-rockets.webp" width="40" align="middle" alt=""> **[Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets)** 宇宙船 | Rocket drawings and 3D views<br>ロケットの図と3D表示 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/uchusen-rockets-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/uchusen-rockets-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/wakusei-planets.webp" width="40" align="middle" alt=""> **[Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets)** 惑星 | The Sun, planets and moons<br>太陽、惑星、衛星 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/wakusei-planets-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/wakusei-planets-d.svg) |

**This package is Hako Devices.** All the demos share one header and footer and link to each other.

**このパッケージは Hako Devices です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## The rest / その他

[CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) · [CHANGELOG.md](CHANGELOG.md) · [NOTICE.md](NOTICE.md) · MIT licence

[CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) · [CHANGELOG.md](CHANGELOG.md) · [NOTICE.md](NOTICE.md) · MITライセンス
