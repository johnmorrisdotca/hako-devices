---
title: 問題が起きたとき
section: troubleshooting
order: 1
description: 線画が出ない、3D表示にならない、「Coming soon」が出る、ビルダーのエラー、React についてです。
---

## 3D表示にならない理由を調べる

`<hako-device>` は、今の表示を `data-view` に、線画のままになった理由を `data-why` に書きます。イベントも送ります。

```js no-run
document.addEventListener("hako-fallback", (event) => console.log(event.detail.reason));
document.addEventListener("hako-error", (event) => console.log(event.detail.error));
```

| `data-why` | 意味 |
| --- | --- |
| `off` | `mode="drawing"` が指定されている |
| `reduced-data` | 利用者がデータの節約を求めている |
| `no-webgl` | ブラウザーが WebGL を表示できない |
| `context-lost` | ブラウザーが WebGL のキャンバスを回収した |
| `error` | 読み込みか組み立てに失敗した。`hako-error` を確認する |
| `planned` | まだメッシュがない機器 |
| `unknown-key` | そのキーはどの一覧にもない |

3D表示は、要素が画面内か、その近くにあるときだけ作られます。`<hako-lineup>` は、`mode="auto"` を指定しない限り線画を表示します。

## バンドルした後に絵が出ない

要素は、自分のモジュールの隣の `./assets/` にある `.svg` と `.glb` を探します。バンドラーはモジュールを移動しますが、このファイルはコピーしないので、ブラウザーは404になります。サイトがそのまま配信するフォルダーにコピーしてください。

```sh
cp -r node_modules/@johnmorrisdotca/hako-devices/dist/assets public/hako
```

次に、ファイルの場所を要素に伝えます。要素ごとに `assets="/hako/"` を指定するか、次のように一度にまとめて指定します。

```ts no-run
import { setAssetBase } from "@johnmorrisdotca/hako-devices/element";

setAssetBase("/hako/");
```

サイトが実際にファイルを配信するアドレスを指定してください。CDN から要素を読み込む場合、この作業は不要です。

## three というモジュールが見つからない

three.js は peer dependency です。バンドラーを使う場合はインストールしてください（`npm install three`）。バンドラーを使わない場合は、`three` と `three/addons/` の両方を書いた import map が必要です。[script タグを使うページ](from-a-cdn.md)をご覧ください。

## 「Coming soon」が表示される

`key` 属性にはカタログのキーを指定します。別名は使えません。先に [findMachine](api:findMachine) で名前を調べてください。`status: "planned"` の機器には、まだメッシュがありません。

## buildDevice や deviceByKey で見つからない

[deviceByKey](api:deviceByKey) と [buildDevice](api:buildDevice) が扱うのは、自分のメッシュを持つ機器だけです。多くの実在の機器は、別の機器のメッシュで描かれます。そのキーは [meshOf](api:meshOf) で分かります。[embedCode](api:embedCode) の `svg`、`data`、`module` にも同じ制限があるので、`meshOf` が返すキーを渡してください。

```ts
import { findMachine, meshOf } from "@johnmorrisdotca/hako-devices";
import { buildDevice } from "@johnmorrisdotca/hako-devices/build";

console.log(findMachine("Trash Can")?.key); // mac-pro-late-2013
console.log(meshOf("apple-tv-hd")); // apple-tv-4k-1st-generation

const mesh = meshOf("apple-tv-hd");
if (mesh) console.log(buildDevice(mesh).svg().startsWith("<svg")); // true
```

## build が FitError を投げる

部品の組み合わせが合いません。エラーの `report` に理由があります。組み立てる前に調べるには [check](api:check) を使います。一番近い、組み立てられる組み合わせは [nearestWorking](api:nearestWorking) で分かります。

```ts
import { build, FitError } from "@johnmorrisdotca/hako-devices/build";

try {
  build({ board: "pi3b", hat: "poe-plus" });
} catch (error) {
  if (error instanceof FitError) console.log(error.report.issues[0].code); // no-poe-pins
}
```

## Content Security Policy で止められる

`img-src` と `connect-src` で、assets のフォルダーを許可してください。`style` ではなく `drawing-style` 属性を使ってください。厳しい設定では、`style` 属性が違反として報告されます。

## React

React は `key` と `style` を自分で使うため、`device` と `drawingStyle` を使ってください。`ref` は React 19 では要素に届きます。React 18 は関数コンポーネントに `ref` を渡さないので、自分の外側の要素を通して探してください。

## 絞り込みで機器が出ない

出典のない情報は推測せず、空のままにします。CPU のタグがない機器は、CPU の絞り込みに出ません。色の一覧が空の場合は、まだ誰も確認していないという意味です。
