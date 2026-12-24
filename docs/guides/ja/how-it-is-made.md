---
title: 一つの記述からモデルと線画ができるまで
section: explanation
order: 1
description: 機器の記述から、3Dモデル、線画、小さな絵ができるまでの流れです。
---

機器の記述は一つだけです。`board` と、その上に載せるものを指定するか、機器まるごとを `base` で指定します。3Dモデル、線画、実寸で描くための数値は、すべてこの記述から作られます。

```ts
import { check } from "@johnmorrisdotca/hako-devices";
import { build } from "@johnmorrisdotca/hako-devices/build";

const description = { board: "pi4", case: "armor", hat: "pitft-28" } as const;
console.log(check(description).ok); // true

const machine = build(description);
console.log(machine.glb().bytes.byteLength > 0); // true
console.log(machine.svg("thin").startsWith("<svg")); // true
console.log(machine.metrics().mmPerUnit > 0); // true
```

## 最初に確認する

[check](api:check) は部品の表（実際の寸法と取り付け方）だけを読みます。three.js が不要なので、フォームで入力が変わるたびに呼べます。[build](api:build) は最初にこれを呼び、組み合わせられない機器には `FitError` を投げます。

## 位置は一つ、出力は二つ

どの部品も、ミリメートルで位置が決まっています。モデルと線画は、同じ位置に部品を置く必要があります。コードでは次の二つの方法のどちらかを使います。

- 部品ごとにメッシュ用の関数と線画用の関数があり、両方が同じ配置の座標系を使う。
- または、機器を単純な形の一覧一つで表し、メッシュと線画の両方がその一覧を読む。

## 3Dモデル

ビルダーは、ミリメートル単位の立体を素材ごとに集めます。書き出し処理は、それを一つの `.glb` にします。単位はメートルで、底面の中央を原点にし、地面の上に立ちます。ファンのように動く部分は、別のメッシュになります。テクスチャも乱数も使わないので、同じ記述からは必ず同じバイト列ができます。

## 線画

線画は、幅320、高さ220の SVG です。メッシュを撮影した絵ではありません。単純な形を使ってもう一度描きます。[frameFor](api:frameFor) が置くカメラから見た絵で、これは3D表示が始まるときのカメラと同じです。そのため、線画から3D表示へ、ずれずに切り替わります。

その後で[スタイル](../../styles.md)が、線の色、線の太さ、一部の塗りを変えます。形は変えません。線画にはミリメートルとの関係も記録され、[実寸で描く](../../scale.md)ときに使います。

## 小さな絵

縮小画像だけを作る別の仕組みはありません。一覧では、同じ線画を小さく表示します。キーが `client-` で始まる機器には、`client-<kind>-small.svg` も作ります。同じ線画の線を2.6倍太くしたもので、幅48ピクセルくらいで表示するためのものです。

## 用意済みのファイルと、ページ内で作る場合

パッケージをビルドするとき、すべての機器と部品を一度作り、`dist/assets` に保存します。カタログの機器では、`<hako-device>` はこのファイルを読み込みます。最初に線画を表示し、要素が画面に入ると `.glb` を読みます。`build` で自分で記述した機器や、独自の `print` を付けた機器には、用意済みのファイルがありません。そのため要素がブラウザー内で作り、線画にも three.js が必要です。
