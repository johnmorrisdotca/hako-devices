---
title: script タグで読み込むページ
section: how-to
order: 2
description: インストールせずに、jsDelivr または unpkg から要素を読み込みます。
---

どちらのページも、保存してブラウザーで開いてください。インポートマップは3Dビューが使う three.js を指し、モジュールのスクリプトが `<hako-device>` を定義します。線画はすぐに表示され、ブラウザーが対応していれば3Dビューに切り替わります。`@0` は 0.x の最新版を指します。

この2つのファイルは `examples/` にあり、下のコードはそのファイルと同じ内容です。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hako Devices from jsDelivr</title>
    <script type="importmap">
      { "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/" } }
    </script>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hako-devices@0/dist/element.js"></script>
  </head>
  <body>
    <hako-device key="pi4" drawing-style="thick" style="max-width: 360px"></hako-device>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hako Devices from unpkg</title>
    <script type="importmap">
      { "imports": { "three": "https://unpkg.com/three@0.186.1/build/three.module.js", "three/addons/": "https://unpkg.com/three@0.186.1/examples/jsm/" } }
    </script>
    <script type="module" src="https://unpkg.com/@johnmorrisdotca/hako-devices@0/dist/element.js"></script>
  </head>
  <body>
    <hako-device key="pi4" drawing-style="thick" style="max-width: 360px"></hako-device>
  </body>
</html>
```

## バージョン

1.0.0からは、セマンティックバージョニングに従います。

- パッチ（1.0.1）：絵が変わらない修正。
- マイナー（1.1.0）：新しい機器、描き直した機器、新しいオプション。
- メジャー（2.0.0）：キーや公開している機能を消すこと、互換性のない変更。

機器のキーは約束です。1.0.0からは、キーを消しません。名前を変えて、前のキーが使えなくなることもありません。機器のキーを変えても、古いキーは今までどおり同じ機器を指します。一覧は `RENAMED_IDS` にあります。

機器の絵が変わるのは、マイナーバージョンのときだけで、変更履歴にその機器の名前を書きます。絵が変わるたびに、その機器の `revision`（改訂）が一つ増え、`revisedIn` にそのバージョンが入ります。すべての改訂は `@johnmorrisdotca/hako-devices/revisions.json` で見られます。

絵を今のまま変えたくないときは、パッケージのバージョンを固定してください。CDNのアドレスでは、`@1` を `@1.0.0` に変えます。古いバージョンはnpmとCDNに残ります。パッケージの中に古い絵は入れません。
