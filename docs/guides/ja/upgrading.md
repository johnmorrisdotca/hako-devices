---
title: バージョンアップ
section: upgrading
order: 1
description: 古いバージョンから移るときに、変える必要がある点です。
---

1.0.0 からは、セマンティックバージョニングに従います。パッチ版では線画は変わりません。マイナー版では機器や指定項目が増え、機器を描き直すこともあります。メジャー版では、キーやエクスポートを削除するか、API が変わります。描き直した機器は、すべて[変更履歴](../../../CHANGELOG.md)に書きます。

## 1.x の間で更新する

コードを変える必要はありません。マイナー版では、機器の見た目が変わることがあります。線画をそのまま保つには、`1.10.1` のようにバージョンを固定してください。

## 1.9.0 より前から移る

`HakoLanguage` に `"fr"` が増えました。すべての言語が必要な TypeScript の表には、フランス語の項目を追加してください。

```ts
import type { HakoLanguage } from "@johnmorrisdotca/hako-devices";

const titles: Record<HakoLanguage, string> = { en: "Devices", ja: "機器", fr: "Appareils" };
console.log(Object.keys(titles).join()); // en,ja,fr
```

## 0.x から 1.x に移る

CDN の `@0` は古いリリースのままです。`@1` に変えてください。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hako-devices@1/dist/element.js"></script>
```

## 古い 0.x から移る

今使っているバージョンより新しい行を確認してください。

| 変わったバージョン | 変える点 |
| --- | --- |
| 0.16.0 | MacBook の製品シリーズ名は `MacBook`、IO ボードに載せた Compute Module 4 は `Compute Module` です。以前はどちらも `Generic` でした |
| 0.13.0 | 一部の CPU の値が `ARM11` のように短くなりました。保存した CPU の絞り込みを直してください |
| 0.8.0 と 0.12.1 | その機器についての出典がないタグを削除したため、絞り込みの結果が減ることがあります |
| 0.8.0 | Mac の OS は `Mac OS`、`Mac OS X`、`OS X`、`macOS` のどれかです。すべての Mac を選ぶには四つとも必要です |
| 0.6.0 | Jetson Orin Nano のキーは `nvidia-jetson-orin-nano` です |
| 0.4.0 | `mac-pro` は2023年のタワー型、`mac-pro-2019` は2019年のものです。`macintosh-128k` と `power-mac-g5-2003` のファミリーは `classics` ではなく `classic-macs` です |
