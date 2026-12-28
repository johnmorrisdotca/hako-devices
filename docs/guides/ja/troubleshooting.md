---
title: 問題が起きたとき
section: troubleshooting
order: 1
description: 線画が出ない、3Dビューにならない、「Coming soon」が出る、ビルダーのエラー、React についてです。
---

## 3Dビューにならない理由を調べる

`<hako-device>` は、今の表示を `data-view` に、線画のままになった理由を `data-why` に書きます。イベントも発生させます。

```js no-run
document.addEventListener("hako-fallback", (event) => console.log(event.detail.reason));
document.addEventListener("hako-error", (event) => console.log(event.detail.error));
```

| `data-why` | 意味 |
| --- | --- |
| `off` | `mode="drawing"` が指定されている |
| `reduced-data` | 利用者がデータの節約を求めている |
| `no-webgl` | ブラウザーが WebGL で描画できない |
| `context-lost` | ブラウザー側で WebGL のコンテキストが失われた |
| `error` | 読み込みか組み立てに失敗した。`hako-error` イベントで確認できる |
| `planned` | まだメッシュがない機器 |
| `unknown-key` | そのキーはどの一覧にもない |

3Dビューは、要素が画面内か、その近くにあるときだけ作られます。`<hako-lineup>` は、`mode="auto"` を指定しない限り線画を表示します。

## バンドルすると画像が表示されない

要素は、自分のモジュールの隣の `./assets/` にある `.svg` と `.glb` を探します。バンドラーはモジュールを移動しますが、これらのファイルはコピーしないので、ブラウザーでは404エラーになります。サイトがそのまま配信するフォルダーにコピーしてください。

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

three.js はピア依存のパッケージです。バンドラーを使う場合はインストールしてください（`npm install three`）。バンドラーを使わない場合は、`three` と `three/addons/` の両方を書いたインポートマップが必要です。[script タグで読み込むページ](from-a-cdn.md)をご覧ください。

## 「Coming soon」が表示される

`key` 属性にはカタログのキーを指定します。別名は使えません。先に [findMachine](api:findMachine) で名前を調べてください。`status: "planned"` の機器には、まだメッシュがありません。

## buildDevice や deviceByKey で見つからない

[deviceByKey](api:deviceByKey) と [buildDevice](api:buildDevice) が扱うのは、専用のメッシュを持つ機器だけです。多くの実在の機器は、別の機器のメッシュで描かれます。描画に使われる機器のキーは [meshOf](api:meshOf) で調べられます。[embedCode](api:embedCode) の `svg`、`data`、`module` にも同じ制限があるので、`meshOf` が返すキーを渡してください。

```ts
import { findMachine, meshOf } from "@johnmorrisdotca/hako-devices";
import { buildDevice } from "@johnmorrisdotca/hako-devices/build";

console.log(findMachine("Trash Can")?.key); // mac-pro-late-2013
console.log(meshOf("apple-tv-hd")); // apple-tv-4k-1st-generation

const mesh = meshOf("apple-tv-hd");
if (mesh) console.log(buildDevice(mesh).svg().startsWith("<svg")); // true
```

## build が FitError を投げる

指定した部品は組み合わせられません。エラーの `report` に理由があります。組み立てる前に調べるには [check](api:check) を使います。組み立てられる最も近い組み合わせは [nearestWorking](api:nearestWorking) で調べられます。

```ts
import { build, FitError } from "@johnmorrisdotca/hako-devices/build";

try {
  build({ board: "pi3b", hat: "poe-plus" });
} catch (error) {
  if (error instanceof FitError) console.log(error.report.issues[0].code); // no-poe-pins
}
```

## コンテンツセキュリティポリシーにブロックされる

`img-src` と `connect-src` で、assets のフォルダーを許可してください。`style` ではなく `drawing-style` 属性を使ってください。厳しいポリシーでは、`style` 属性が違反として報告されます。

## React

React は `key` と `style` を自分で使うため、`device` と `drawingStyle` を使ってください。React 19 では、`ref` プロパティで要素を参照できます。React 18 は関数コンポーネントに `ref` を渡さないので、自分で用意したラッパー要素から探してください。

## 絞り込みで機器が出ない

出典のない情報は推測せず、空のままにします。CPU のタグがない機器は、CPU の絞り込みに出ません。色の一覧が空の場合は、まだ誰も確認していないという意味です。
