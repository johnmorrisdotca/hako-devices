# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Eight clocks that tell the time: an LED clock radio, a flip clock radio, a nixie clock, an LCD desk clock, a twin bell alarm clock, a tambour mantel clock, a school wall clock and a ship’s clock. / 時刻を表示できる時計を8種類追加しました。LEDクロックラジオ、パタパタ時計つきラジオ、ニキシー管時計、液晶の置き時計、ツインベルの目覚まし時計、タンブール型の置き時計、学校の掛け時計、船舶時計です。
- `setClock(model, when)` sets the hands and digits of a clock's .glb in any three.js scene. On the element, `time="21:05"` shows a time and `time="now"` keeps the reader's own. / `setClock(model, when)` で、three.jsのシーンに置いた時計の針や数字を好きな時刻に合わせられます。要素では `time="21:05"` で時刻を指定でき、`time="now"` で見ている人の現在時刻を表示します。
- Projectors for a home cinema, 16 mm film, slides, a classroom and a pocket; an upright arcade cabinet, a coin laundry’s washing machine and an office water cooler; and two inventions, a hologram projector for the palm and a hologram game table. / ホームシアター用、16ミリフィルム、スライド、教室用のOHP、小型の5種類のプロジェクター、アップライト型ゲーム筐体、コインランドリーの洗濯機、ボトル式ウォーターサーバー、そして空想の機械として手のひらホログラム投影機とホログラムゲーム台を追加しました。
- `turnPart(model, name, radians)` turns a part of a device's .glb in any three.js scene: a film projector's `reel-feed` and `reel-take-up`, a slide projector's `tray`, a washing machine's `drum`. / `turnPart(model, name, radians)` で、three.jsのシーンに置いた機器の部品を回せます。映写機の `reel-feed` と `reel-take-up`、スライド映写機の `tray`、洗濯機の `drum` などです。
- What stands on a computer desk: two curved monitors, a flat one and a beige picture tube; arms for one screen, two and five; a light bar; three keyboards, two mice, a speaker, headphones on a stand, a dial-up modem, a rack of servers and a gaming tower with a glass side. `turnPart` turns the tower’s `fan-1`, `fan-2`, `fan-3`, `fan-back` and `fan-cooler` and the gaming mouse’s `wheel`. / パソコン机の周辺を追加しました。曲面モニター2種、平面モニター、ベージュのブラウン管モニター、1・2・5画面用のアーム、ライトバー、キーボード3種、マウス2種、スピーカー、スタンド付きヘッドホン、ダイヤルアップモデム、サーバーラック、ガラスパネルのゲーミングPCです。`turnPart` でPCの `fan-1`・`fan-2`・`fan-3`・`fan-back`・`fan-cooler` と、ゲーミングマウスの `wheel` を回せます。
- Twelve more clocks: a cuckoo clock, a carriage clock, a pendulum wall clock, a two-sided station clock, a sunburst, a cat whose eyes follow its tail, digits behind wood, a projection alarm, a kitchen timer, a folding travel alarm, a 1970s fluorescent pod and a clock that tells the time in words. / 時計をさらに12種類追加しました。鳩時計、キャリッジクロック、振り子の掛け時計、両面の駅の時計、サンバースト、しっぽと一緒に目が動く猫の時計、木目のLED時計、投影式の目覚まし、キッチンタイマー、折りたたみの携帯用目覚まし、1970年代風の蛍光表示管の時計、文字で時刻を読む時計です。
- A console television of about 1950 with a round picture tube, a pocket television of the early 1980s and a drawing toy with two knobs, all with knobs that `turnPart` turns. / 1950年ごろの丸型ブラウン管のコンソールテレビ、1980年代初めのポケットテレビ、つまみ2つのお絵描きボードを追加しました。つまみは `turnPart` で回せます。
- `foldLid(model, open)` shuts and opens the lid of the black 16-inch MacBook Pro and the ThinkPad T480 in a three.js scene, with the picture still in it. / `foldLid(model, open)` で、three.jsのシーンに置いた16インチMacBook Pro（黒）とThinkPad T480のふたを、画面を映したまま開け閉めできます。
- A Japanese drinks vending machine in white and in red, with thirty buttons and a flap, and an air conditioner's outdoor unit with a fan that turns. / 飲み物の自動販売機（白と赤、ボタン30個と取り出し口のふた付き）と、ファンが回るエアコンの室外機を追加しました。
- A link to a device's page, sent in a message, shows that device's picture. / 機器の専用ページのリンクをメッセージで送ると、その機器の絵が表示されます。

## [1.19.0] - 2026-12-30

### Changed

- The site has a new look: a bright mail-order catalogue, with the chosen device large beside numbered, coloured tiles. Two more skins, Museum and Box, are in the Menu under Skin. The choice is remembered, and `?skin=museum` opens the page with it. / サイトの見た目を一新し、明るい通販カタログ風にしました。選んだ機器を大きく表示し、その横に番号と色の付いたタイルが並びます。メニューの「着せ替え」で、「ミュージアム」と「箱」の2種類にも切り替えられます。選んだ見た目は、次に開いたときもそのままです。アドレスに `?skin=museum` を付けると、ミュージアムの見た目で開きます。

### Added

- Devices and parts have permanent pages such as `device/pi4/` and `part/armor/`. Scan the QR code beside the name to open the page. / 機器や部品に `device/pi4/` や `part/armor/` などの専用ページができました。名前の横の QR コードを読み取ると、そのページが開きます。

## [1.18.0] - 2026-12-30

### Added

- The BBC Micro and Master, Acorn Electron, ZX80, ZX81, ZX Spectrum+ and 128, Commodore 16, and the Apple II, IIe, IIc and IIc Plus have separate keys with their letters on them. / BBC Micro と Master、Acorn Electron、ZX80、ZX81、ZX Spectrum+ と 128、Commodore 16、Apple II、IIe、IIc、IIc Plus のキーを一つずつ描き、文字も入れました。

### Fixed

- Every key and button that moves can now be pressed in 3D, with its sound. Before, 323 devices, among them the Apple Wireless Keyboard, the iPad keyboards, Numeric Keypad II and the NeXT keyboard, had keys that did nothing when clicked. / 動くように作ったキーとボタンを、3D ですべて押せるようにしました。押すと音も鳴ります。これまでは、Apple Wireless Keyboard、iPad 用キーボード、Numeric Keypad II、NeXT キーボードなど 323 機種で、クリックしても反応しませんでした。
- The buttons of the Game Boy, Game Gear, Nintendo DS, Nintendo 3DS and the Nintendo 64 controller go down when pressed. / ゲームボーイ、ゲームギア、ニンテンドー DS、ニンテンドー 3DS、NINTENDO 64 コントローラーのボタンが、押すと沈むようになりました。
- The recent MacBooks have their down arrow key. / 最近の MacBook に、抜けていた下矢印キーを描きました。

## [1.17.0] - 2026-12-30

### Changed

- **Browse has one search and filter bar across the whole width.** The search box, Kinds, Filters, how many match and Clear are on one line, and each choice that is on is a small button with an x under it. Every choice shows how many devices it would leave. The main questions are always there, and the others (memory, ports, weight and so on) open one at a time beside "More". The list can be sorted by year or name. The drawing style is now in the Look tab. / 「一覧」の検索と絞り込みを、横幅いっぱいの一つの帯にまとめました。検索欄、「種類」、「絞り込み」、一致する数、「クリア」が一行に並び、選んだ条件はその下に小さなボタンで出ます。×を押すと、その条件だけを外せます。どの選択肢にも、選ぶと残る機器の数が付きます。よく使う条件はいつも出ていて、メモリー、端子、重さなどは「その他の条件」から一つずつ開けます。発売年や名前で並べ替えることもできます。線の太さは「見た目」タブに移りました。
- Printed words have new lettering: each letter is one clean shape with round curves, letters no longer touch and neighbouring words no longer run together. / 印刷されている文字を作り直しました。一文字ずつがすっきりした一つの形になり、曲線も丸くなりました。文字どうしが触れたり、隣の単語とくっついたりすることもなくなりました。
- The Raspberry Pi boards carry the word “Raspberry” in plain lettering, without the berry mark. / Raspberry Pi の基板に、シンプルな文字で「Raspberry」と描きました。ラズベリーの実のマークは描いていません。
- Storage devices, controllers, small consoles, boards and other accessories carry the names their photographs show, and words that crossed a part were moved to their own place or left off. / ストレージ機器、コントローラー、小型のゲーム機、基板、そのほかの周辺機器に、写真で確認できる名前を描きました。部品に重なっていた文字は、本来の位置に移すか、省きました。
- Action cameras, Palm and Visor handhelds, MessagePads, Apple printers, more telephones and many Galaxy Tab, Nexus and Surface tablets carry the names their photographs show. Where a name is printed, the blank frame that stood for it is gone. No logos are drawn. / アクションカメラ、Palm と Visor の携帯端末、MessagePad、Apple のプリンター、さらに多くの電話機、そして Galaxy Tab、Nexus、Surface の多くのタブレットに、写真で確認できる名前を描きました。名前を描いたところでは、代わりに置いていた空白の枠をなくしました。ロゴは描いていません。
- Consoles and their controllers carry the words printed on them, where a photograph shows them: the Atari, Sega, Nintendo, PlayStation, Xbox, ColecoVision and Intellivision machines, makers’ and model names included. No logos are drawn. / Atari、セガ、任天堂、PlayStation、Xbox、ColecoVision、Intellivision の本体とコントローラーに、写真で確認できる文字を描きました。メーカー名と機種名も含みます。ロゴは描いていません。
- The Macintosh desktops carry the names on their fronts, “PowerPC” where it is printed, and the Macintosh Portable and the clamshell iBooks the name by the picture. / デスクトップ型の Macintosh には、前面の機種名を描き、印刷されている機種には「PowerPC」も描きました。Macintosh Portable とクラムシェル型の iBook には、画面のそばに機種名を描いています。
- The MacBooks, MacBook Airs, MacBook Pros, iBooks and PowerBooks carry their names, where a photograph shows them: under the picture or on the deck, and “PowerPC” above the picture on the PowerBooks that have it. No logos are drawn. / MacBook、MacBook Air、MacBook Pro、iBook、PowerBook に、写真で確認できる機種名を描きました。場所は画面の下か、キーボードのある面です。「PowerPC」と印刷されている PowerBook には、画面の上にその文字も描いています。ロゴは描いていません。
- The backs of iPhones from the first to the XR and of the iPods carry their printed words, where a photograph of that model shows them: “iPhone” and “iPod”, the capacity, and the maker’s lines of small print. No logos are drawn. / iPod と、初代から XR までの iPhone の背面に、その機種の写真で確認できる文字を描きました。内容は「iPhone」「iPod」の名前、容量、メーカーが入れている細かい文字です。ロゴは描いていません。
- The Game & Watch games carry the words printed on them: the series’ name in words, each game’s name and the labels by the keys. A printed M or N no longer loses its legs at small sizes. / ゲーム＆ウオッチの本体に印刷されている文字（シリーズ名、各ゲームの名前、ボタンのそばの表示）を描きました。小さく表示すると M や N の縦の線が消えてしまう問題も直しました。
- Telephones carry the maker’s name where their photographs show it, in our own plain lettering: Samsung Galaxy S and Note, Nokia, BlackBerry and Sony Ericsson. No logos are drawn. / 写真でメーカー名を確認できる携帯電話とスマートフォンに、独自のシンプルな文字でメーカー名を描きました。対象は Samsung の Galaxy S と Note、Nokia、BlackBerry、Sony Ericsson です。ロゴは描いていません。
- The NES, SNES and Nintendo 64 controllers show their full cords on their own and when plugged in. Use `wire="none"` to hide the cords and plugs. / NES、SNES、Nintendo 64 のコントローラーに、コード全体を描きました。単体でも、本体につないだ状態でも表示されます。`wire="none"` でコードとプラグを非表示にできます。
- The Super Famicom cord is estimated at 900 mm. Both Famicom leads now meet the outlets on the controllers. / スーパーファミコンのコードの長さは、推定で 900 mm です。ファミコンの 1P と 2P のコードは、どちらもコントローラー側の付け根につながるようになりました。

## [1.16.0] - 2026-12-29

### Changed

- Sockets are holes now, not dark paint: controller, power, sound and picture sockets, card slots and the connectors in the foot of a telephone open in their own shape, with contacts, pins or a tongue inside, on telephones, consoles, handhelds, network storage, home computers, keyboards and calculators. The Game Boy and the Galaxy Tab 7.0 gain their headphone socket, and the Macintosh SE the sockets on its back. / 端子を黒い塗りではなく、穴にしました。コントローラー、電源、音声と映像の端子、カードスロット、携帯電話の下部のコネクターが、それぞれの形に開き、中には接点やピン、舌状の板が見えます。対象は携帯電話、ゲーム機、携帯ゲーム機、ネットワークストレージ、ホームコンピューター、キーボード、電卓です。ゲームボーイと Galaxy Tab 7.0 にはイヤホン端子を、Macintosh SE には背面の端子を追加しました。
- The older home computers, the Apple II, IIGS, eMate 300, Wii U, Panasonic Q and the small set-top boxes have open sockets too, the board edges of the home computers showing their contacts. / 古いホームコンピューター、Apple II、IIGS、eMate 300、Wii U、パナソニック Q、小型のセットトップボックスも、端子が穴になりました。ホームコンピューターの基板の端には接点が見えます。
- All seven Apple TVs are drawn as themselves, the HD and the second 4K included: a readable “tv” on the lid where the real one has it (the third 4K has only the maker’s picture there, so none), real sockets behind with their words and signs, the status light, the foot and, where a photograph shows it, the underside’s lettering. / Apple TV 全7機種を、HD と第2世代の 4K も含めて、それぞれの姿どおりに描きました。実物にある機種は天面の「tv」の文字が読め（第3世代の 4K の天面はメーカーのマークだけなので、文字はありません）、背面の端子は本物の形で、文字と記号も付いています。ステータスランプと底の台座も描き、写真で確認できる機種は底面の文字も入れました。
- The first Chromecast has “chrome” beside where its picture mark is, and the first Fire TV and the first two Fire TV Sticks have “amazon” on top. / 初代 Chromecast には、マークの位置の横に「chrome」の文字が入り、初代 Fire TV と第2世代までの Fire TV Stick には上面に「amazon」の文字が入りました。
- Drew the Motorola V70, whose cover swings half round its round head, and fitted the Droid, Pageboy, Treo 180 and Ericsson T18 to their listed sizes. / 丸い上部を軸にしてカバーが半回転する Motorola V70 を描き、Droid、Pageboy、Treo 180、Ericsson T18 を公表されている寸法に合わせました。
- Game Boys, Game Gear, WonderSwans, Lynx, the Genesis, Saturn, NES, PC Engine, TurboGrafx-16, ZX Spectrum, the TI graphing calculators, the Walkman WM-2 and the Discman D-50 now carry the words printed on them, makers’ and model names included, in plain lettering of our own. No logos are drawn. / ゲームボーイ各種、ゲームギア、ワンダースワン各種、Lynx、Genesis、サターン、NES、PCエンジン、TurboGrafx-16、ZX Spectrum、TI のグラフ電卓、ウォークマン WM-2、ディスクマン D-50 に、本体に印刷されている文字を描きました。メーカー名や機種名も含め、独自のシンプルな書体です。ロゴは描いていません。
- The Genesis lid is black with a deep red band, the PC Engine is a warmer white whose edges show, and the loose strips down the side of the Game Boy Light are gone. / Genesis のふたは黒地に濃い赤の帯になりました。PCエンジンは暖かみのある白になり、輪郭が見えるようになりました。ゲームボーイライトの側面に浮いていた細い板はなくなりました。

### Fixed

- The small mains inlet is a figure of eight in dark plastic with two thin round pins, not a bright oval. The Xserve and the LaserWriters have a three-pin inlet, the Xbox One the two round barrels of its power brick’s lead, and the StyleWriter II, 1200 and Color StyleWriter 1500 a low-voltage jack. / 小型の電源差し込み口を、明るい楕円ではなく、暗い色の樹脂の8の字形（めがね型）にし、細い丸ピンを2本入れました。Xserve と LaserWriter は3ピンの差し込み口、Xbox One は電源アダプターのコードに合わせた丸い差し込み口2つ、StyleWriter II・1200・Color StyleWriter 1500 は低電圧の DC ジャックです。
- HDMI, Ethernet, USB and DisplayPort sockets are dark inside, with only a little of their metal showing. / HDMI、Ethernet、USB、DisplayPort の端子の中を暗くし、金属はわずかに見えるだけにしました。
- The Palm Tungsten T3, T5 and TX have the connector in their lower edge. The 64DD’s disk slot and top plug and the NeXT Color Printer’s paper slots are openings, not dark paint. / Palm Tungsten T3・T5・TX の下端にコネクターを追加しました。64DD のディスク挿入口と上面のコネクター、NeXT Color Printer の用紙の出し入れ口を、黒い塗りではなく穴にしました。
- The iSight stands as low as in the photograph, and the Atari 800’s 3D model is under the size limit. / iSight の高さを写真どおりの低さに直し、Atari 800 の3Dモデルをサイズの上限内に収めました。
- The HotSync connector and headphone sockets on the Palm handhelds' lower edge open with their contacts, and the Tungsten T gains its connector. / Palm の携帯端末の下端にある HotSync コネクターとイヤホン端子を、接点のある穴にしました。Tungsten T にはコネクターを追加しました。
- Faces turned up no longer wash out: from above, black stays black, red stays red and aluminium keeps its shading. The single lamp overhead is now two, one toward the front and one toward the back, so that dark devices are as readable from the first view as before. / 上向きの面が白っぽくならないようにしました。真上から見ても、黒は黒、赤は赤のままで、アルミの陰影も残ります。真上の照明1灯を前寄りと奥寄りの2灯に分け、暗い色の機器が最初の向きでもこれまでどおり見やすくなるようにしました。
- Closer to the photographs: the fronts of the Amiga 2000, 3000 and 4000 and the PCjr, the Neo Geo AES and CDZ, the Duo-RX, Saturn, SC-3000, Disk System, Mega-CD, Super Famicom Jr, Walkman WM-20, PC Engine CD-ROM², and the key colours of the Commodore 65, Color Computer, TRS-80, Falcon and CPC 6128. / 写真に合わせて直しました。Amiga 2000・3000・4000 と PCjr の前面、ネオジオ AES と CDZ、Duo-RX、サターン、SC-3000、ディスクシステム、メガCD、スーパーファミコンジュニア、ウォークマン WM-20、PCエンジン CD-ROM²、そして Commodore 65、Color Computer、TRS-80、Falcon、CPC 6128 のキーの色です。
- The newer drawings too: the shapes of the 3DO, Game.com, Osborne, Zodiac, PS5 Slim and Pippin; the Sharp EL-8, Bowmar 901B, Nomad Jukebox, Sansa Clip and both Curtas; and brushed aluminium on the Discman D-NE1, the second Apple Remote and the iSight. / 最近描いた機種も直しました。3DO、Game.com、Osborne、Zodiac、PS5 Slim、Pippin の形と、シャープ EL-8、Bowmar 901B、Nomad Jukebox、Sansa Clip、Curta 2機種の見た目です。ディスクマン D-NE1、2代目の Apple Remote、iSight はヘアライン仕上げのアルミにしました。
- The backs of the Macintosh Quadra 800, the Power Macintosh 7200 family and the beige G3 desktop have their sockets, and the Pippin’s controller sockets and the HP 48GX’s serial socket are open. / Macintosh Quadra 800、Power Macintosh 7200 シリーズ、ベージュの G3 デスクトップの背面に端子を追加し、Pippin のコントローラー端子と HP 48GX のシリアル端子を穴にしました。
- The Atari 800’s television lead is drawn to its plug, the IBM Simon and Timeport L7089 keys answer the keyboard, and the demo and docs pages have their icon. / Atari 800 のテレビ用コードをプラグまで描きました。IBM Simon と Timeport L7089 のキーがパソコンのキーボードに反応するようになり、デモとドキュメントのページにアイコンを付けました。
- The BlackBerry 7230 is dark navy, as photographed, and the Ericsson A1018’s face is a deeper teal. / BlackBerry 7230 を写真どおりの濃い紺色にし、Ericsson A1018 の前面をより深い青緑色にしました。
- The printed letter M no longer reads like a V. / 機器に印刷する文字の「M」が「V」に見えないように直しました。
- Small printed words no longer lose letters: the four Color StyleWriters read in full, the legs of M and N keep their width, and the shortest strokes, such as a dash or the dot of an i, stay in the line drawing. / 印刷の小さな文字が欠けないようにしました。Color StyleWriter の4機種の名前がすべて読めるようになり、M と N の縦の線は細くならず、短い線（ハイフンや i の点など）も線画に残ります。
- The Network Server 500 and 700 have sockets, card slot covers and power supplies on their backs, and the Surface Book and Surface Book 2 have their ridged hinge. / Network Server 500 と 700 の背面に端子、拡張スロットのふた、電源ユニットを追加し、Surface Book と Surface Book 2 を蛇腹のヒンジにしました。
- More of the newer drawings carry the words printed on them: phones, tablets, readers, laptops, monitors and home computers. / 最近描いた機種のうち、印刷されている文字まで描いたものが増えました（電話、タブレット、電子書籍リーダー、ノートパソコン、モニター、ホームコンピューター）。
- The WonderSwan Color and SwanCrystal have their deep blue and deep red, the Magic Trackpads read as aluminium with round corners, the first one’s battery tube is closed with its cap, and the sockets of the Shield TV are dark inside. / ワンダースワンカラーとスワンクリスタルを、それぞれ濃い青と濃い赤にしました。Magic Trackpad はアルミらしい色と丸い角になり、初代の筒状の電池室はキャップで閉じました。Shield TV の端子の中は暗くしました。
- Behind its two covers the Neo Geo Pocket now holds its two AAA batteries and its coin cell, which can be taken out and put back. / ネオジオポケットの2つのふたの中に、単4形電池2本とボタン電池を入れました。取り出したり、戻したりできます。

### Added

- Drew 27 more: the BlackBerry 6510, 7100t, 7130 and 8700, the Treo 180, 180g, 700w and 755p, the Palm Z22, VII, VIIx and Tungsten W, the Motorola Pageboy and Droid, the Sidekick iD and 2008, the razr 2025 and razr+ 2025, the Color StyleWriter 2200 and 2400, the Surface Laptop Studio 2, the Ericsson T18 and the Game & Watch TB-94, DC-95, DR-106, YM-801 and YM-901-S. Both Surface Laptop Studios show the hinge across the back of the screen. / さらに27機種を追加しました。BlackBerry 6510・7100t・7130・8700、Treo 180・180g・700w・755p、Palm Z22・VII・VIIx・Tungsten W、Motorola Pageboy と Droid、Sidekick iD と 2008、razr 2025 と razr+ 2025、Color StyleWriter 2200 と 2400、Surface Laptop Studio 2、Ericsson T18、ゲーム＆ウオッチの TB-94・DC-95・DR-106・YM-801・YM-901-S です。2機種の Surface Laptop Studio は、画面の背面を横切るヒンジも描きました。
- Twenty-two more boards and boxes: five ODROID, four Banana Pi, three Jetson, the BeagleBoard-X15 and PocketBeagle, the PINE A64 and ROCKPro64, the Orange Pi AIpro, the Arduino Uno Q, the Compute Module 4S and Simply NUC's three fanless boxes. The Pi 500+ has its key legends. / ボードと小型コンピューターをさらに22機種描きました。ODROID 5機種、Banana Pi 4機種、Jetson 3機種、BeagleBoard-X15 と PocketBeagle、PINE A64 と ROCKPro64、Orange Pi AIpro、Arduino Uno Q、Compute Module 4S、Simply NUC のファンレス機3機種です。Pi 500+ のキーに文字を入れました。
- Eighteen more Galaxy Tabs: the six Tab Active tablets and the Active Pro, six Tab A, three Tab E, the Tab Q and the 10.1N. / Galaxy Tab をさらに18機種描きました。Tab Active の6機種と Active Pro、Tab A 6機種、Tab E 3機種、Tab Q と 10.1N です。
- The last three of this round: the 14 and 16 inch MacBook Pro with the PROLED XDR display, and the Surface Neo, which was announced and never sold. / 今回の最後の3機種です。PROLED XDR ディスプレイの14インチと16インチの MacBook Pro と、発表されたものの発売されなかった Surface Neo です。
- Twenty-three more drawn from photographs: NeXT's mouse, colour display, colour board and colour printer, the 64DD, the OLED Switch, the 2015 Shield TVs, the third Fire TV, the Pi 500+, the Rift and three Quests, two Kindles, a Drobo, the TS-251A and TS-453A, and the first Tamagotchi with its ball chain, battery door and cell. / 写真をもとにさらに23機種を描きました。NeXT のマウス、カラーディスプレイ、カラーボード、カラープリンター、64DD、有機ELモデルの Switch、2015年の Shield TV、第3世代の Fire TV、Pi 500+、Rift と Quest 3機種、Kindle 2機種、Drobo、TS-251A と TS-453A、そして最初のたまごっち（ボールチェーン、電池ぶた、電池付き）です。
- Drew the Sidekick Slide, whose screen slides up, the Sidekick LX 2009, the Treo Pro, the Motorola Bravo pager, the MicroTAC, the Palm IIIc, the Color StyleWriter 2500, 4100 and 4500 and the Surface Laptop Studio. / 画面が上にスライドする Sidekick Slide、Sidekick LX 2009、Treo Pro、Motorola のポケットベル Bravo、MicroTAC、Palm IIIc、Color StyleWriter 2500・4100・4500、Surface Laptop Studio を追加しました。
- Drew 16 handhelds and phones: the Visor Neo and Pro, the Tungsten T, T2 and T5, the Treo 90, 270, 300 and 680, the Kyocera QCP-6035, the Ericsson T28, T39 and R380, the Sony Ericsson P900, and the Palm Pre and Pixi. Flips open and shut, and the Tungsten T and the Pre slide. / 携帯端末と電話を16機種追加しました。Visor Neo と Pro、Tungsten T・T2・T5、Treo 90・270・300・680、京セラ QCP-6035、Ericsson T28・T39・R380、Sony Ericsson P900、Palm Pre と Pixi です。ふたは開閉し、Tungsten T と Pre はスライドします。
- Drew 21 more Roku players: the first box of 2008, the Roku 2 and 3 of the rounded case, the Roku 4, the Premieres and Ultras, and the Streambar SE and Pro. / Roku プレーヤーをさらに21機種追加しました。2008年の初代の箱型モデル、角の丸い本体の Roku 2 と 3、Roku 4、Premiere と Ultra、Streambar SE と Pro です。
- Treo 600, 700p and 750, Visor Prism and Visor Edge, Palm TX, IBM Simon and Motorola Timeport L7089. / Treo 600・700p・750、Visor Prism、Visor Edge、Palm TX、IBM Simon、Motorola Timeport L7089 を追加しました。
- Five Sidekicks (Hiptop, Color, II, 3 and LX): the screen turns half a turn to uncover the keyboard. / Sidekick 5機種（Hiptop、Color、II、3、LX）を追加しました。画面が半回転してキーボードが現れます。
- Drew 16 more Game & Watch: seven upright Multi Screens and Rain Shower, which open and shut; Lion; the Cement Factory table top; the Donkey Kong Circus panorama; two Crystal Screens; and the three Micro Vs. System games with a controller for each player. / ゲーム＆ウオッチをさらに16機種描きました。縦開きのマルチスクリーン7機種とレインシャワー（開閉できます）、ライオン、テーブルトップのセメントファクトリー、パノラマスクリーンのドンキーコングサーカス、クリスタルスクリーン2機種、2人分のコントローラーが付いた「マイクロVS.システム」3機種です。
- Drew 19 Palm handhelds: the m100 family and its removable covers, the Zires, the Tungsten E, E2, C and T3, the i705, the LifeDrive and the Centro. Pens come out, covers and lids open, and the Zire 71 and Tungsten T3 slide. / Palm の携帯端末を19機種描きました。m100 シリーズと取り外せるカバー、Zire 各種、Tungsten E、E2、C、T3、i705、LifeDrive、Centro です。ペンは抜き出せて、カバーやふたは開きます。Zire 71 と Tungsten T3 はスライドします。
- Drew 33 Roku players, among them the Roku 2, the XDS, the Express, the Streaming Sticks and the Streambar; the Pixel 2 XL to the 5a; the Siemens S25 and S45; the Ericsson GH337, GA628, A1018 and R320; the Pixel 9 and 10 Pro Fold, which open and shut; the 2022 Apple Studio Display; the HD Chromecast with Google TV; and marked three BlackBerrys and three Palm IIIs as sharing a sister model’s case. / Roku 2、XDS、Express、Streaming Stick、Streambarなど、Rokuを33機種、Pixel 2 XLから5aまで、Siemens S25とS45、EricssonのGH337、GA628、A1018、R320、開いたり閉じたりできるPixel 9 Pro Foldと10 Pro Fold、2022年のApple Studio Display、HD版のChromecast with Google TVを描きました。BlackBerryの3機種とPalm IIIの3機種は、姉妹機と同じ本体を使っています。
- Twenty-five more: Surface Hubs, laptops, tablets and table computers, the XPS 13, VAIO 505, OmniBook 300, Psion Series 7, iPad and other keyboards, the Studio Display picture tube and two LaserWriters. / さらに25機種です。Surface Hub、ノートパソコン、タブレット、テーブル型コンピューター、XPS 13、VAIO 505、OmniBook 300、Psion Series 7、iPad などのキーボード、ブラウン管の Studio Display、LaserWriter 2機種です。
- Twenty-four telephones drawn from photographs: Nokia's later N-series, the 770 tablet and the Cityman 900, Siemens, Sony Ericsson, the HTC Dream and the first folding phones. / 写真をもとに電話24機種を描きました。Nokia の後期の N シリーズ、770 タブレット、Cityman 900、Siemens、Sony Ericsson、HTC Dream、初期の折りたたみ携帯電話です。
- Calculators (HP-48GX, Casio fx-82A, fx-7000G, CA-53W and SF-4000, Sharp EL-8, Busicom 141-PF, Canon Pocketronic, Bowmar 901B, HP 9100A, Curta Type II), music players (Rio PMP300, Discman D-NE1, MiniDisc MZ-1, Nomad Jukebox, ZEN Micro, iRiver H320, Sansa Clip), the Kobo eReader, the second Apple Remote, the iSight and the Apple Scanner. / 電卓（HP-48GX、カシオ fx-82A・fx-7000G・CA-53W・SF-4000、シャープ EL-8、ビジコン 141-PF、キヤノン Pocketronic、Bowmar 901B、HP 9100A、Curta Type II）、音楽プレーヤー（Rio PMP300、ディスクマン D-NE1、MiniDisc MZ-1、Nomad Jukebox、ZEN Micro、iRiver H320、Sansa Clip）、Kobo eReader、2代目の Apple Remote、iSight、Apple Scanner を追加しました。
- Eight early computers (Altair 8800, IMSAI 8080, Apple I, Osborne 1, Kaypro II, Compaq Portable, Toshiba T1100, Acorn Archimedes A3000), thirteen consoles (Pippin, 3DO, Telstar, Intellivision III, Odyssey 100, Sega Pico, PSX, both PlayStation 5 Slims, Channel F, Astrocade, Adventure Vision, R-Zone) and nine handhelds (Game.com, Playdate, Analogue Pocket, Steam Deck OLED, ROG Ally and Ally X, Legion Go, MSI Claw, Zodiac). / 初期のコンピューター8機種（Altair 8800、IMSAI 8080、Apple I、Osborne 1、Kaypro II、Compaq Portable、東芝 T1100、Acorn Archimedes A3000）、ゲーム機13機種（Pippin、3DO、Telstar、Intellivision III、Odyssey 100、キッズコンピュータ・ピコ、PSX、PlayStation 5 Slim の2機種、Channel F、Astrocade、Adventure Vision、R-Zone）、携帯ゲーム機9機種（Game.com、Playdate、Analogue Pocket、Steam Deck OLED、ROG Ally と Ally X、Legion Go、MSI Claw、Zodiac）を追加しました。
- Super Famicom Jr, Home Pong, PC Engine CD-ROM² unit and Duo-RX, two Color TV-Games, ThinkPad 700C and 701C, two Walkmans, five Psions, iPAQ H3600, eMate 300, NeXT keyboard and printer, Apple keyboard, printers and QuickTake cameras. / スーパーファミコンジュニア、ホームポン、PCエンジンのCD-ROM²とDuo-RX、カラーテレビゲーム2機種、ThinkPad 700C と 701C、ウォークマン2機種、Psion 5機種、iPAQ H3600、eMate 300、NeXT のキーボードとプリンター、Apple のキーボード、プリンター、QuickTake を追加しました。
- Saturn (model 2), Sega SC-3000, Famicom Disk System, iQue Player, Sharp C1 television, Mega-CD (model 1), PC Engine Shuttle and PC Engine LT. / セガサターン（後期型）、セガ SC-3000、ファミコン ディスクシステム、iQue Player、シャープのファミコンテレビ C1、メガCD（初代）、PCエンジン シャトルと PCエンジン LT を追加しました。
- TI SR-50, Sinclair Executive, TI-Nspire and TI-Nspire CX, and the Sharp Zaurus SL-5500. / TI SR-50、Sinclair Executive、TI-Nspire と TI-Nspire CX、シャープのザウルス SL-5500 を追加しました。
- Commodore CDTV, Philips NMS 8250, Sharp X68000, Sega Teradrive and Mega Jet. / Commodore CDTV、フィリップス NMS 8250、シャープ X68000、セガ テラドライブとメガジェットを追加しました。
- IBM PC 5150, XT and AT; Sony HiTBiT HB-75 and HB-F1; Panasonic FS-A1 and FS-A1GT. / IBM PC 5150、XT、AT、ソニー HiTBiT の HB-75 と HB-F1、パナソニック FS-A1 と FS-A1GT を追加しました。
- Wii Mini, AV Famicom, PC-FX, TurboDuo, Sega CD model 2, Odyssey², Twin Famicom, ColecoVision, Microvision, Panasonic Q and Intellivision II. / Wii Mini、AV ファミコン、PC-FX、TurboDuo、Sega CD（モデル2）、Odyssey²、ツインファミコン、ColecoVision、Microvision、パナソニック Q、Intellivision II を追加しました。
- Neo Geo AES, CD front loader, CD top loader and CDZ, and the PC Engine Duo-R, SuperGrafx and GT / TurboExpress. / ネオジオ AES、ネオジオ CD（フロントローディング型とトップローディング型）、ネオジオ CDZ と、PCエンジン Duo-R、PCエンジン スーパーグラフィックス、PCエンジン GT／TurboExpress を追加しました。
- Amiga 2000 and 3000, Commodore Plus/4, TRS-80 Model I and Model 100, Amstrad CPC 464 and Apple III. / Amiga 2000 と 3000、Commodore Plus/4、TRS-80 Model I と Model 100、Amstrad CPC 464、Apple III を追加しました。
- Amstrad CPC 6128, ZX Spectrum +2 and +3, Atari Falcon030 and XEGS, TRS-80 Color Computer, Amiga 4000, IBM PCjr and Wondermega. / Amstrad CPC 6128、ZX Spectrum +2 と +3、Atari Falcon030 と XEGS、TRS-80 Color Computer、Amiga 4000、IBM PCjr、ワンダーメガを追加しました。
- Commodore 65, Philips VG-8020, Sinclair QL, Yamaha CX5M, Atari Jaguar CD and 1040ST, Satellaview, Sharp Famicom Titler and Odyssey 200. / Commodore 65、フィリップス VG-8020、Sinclair QL、ヤマハ CX5M、Atari Jaguar CD と 1040ST、サテラビュー、シャープのファミコンタイトラー、Odyssey 200 を追加しました。
- Vectrex and its controller, Steam Deck LCD, Steam Controller with its cable and dock, THEA500 Mini and its gamepad, QuickTake 100 with its battery parts, and five iBook parts. / Vectrex とコントローラー、Steam Deck LCD、Steam Controller とそのケーブル、ドック、THEA500 Mini とゲームパッド、QuickTake 100 と電池まわりの部品、iBook の部品5点を追加しました。
- Joy-Con singles, pair and grip, Switch Pro Controller and its parts, Wii U with its GamePad, Pro Controller, stands and adapters, the Wii Nunchuk and the Game Boy Advance battery door. / Joy-Con（片方ずつと左右セット）とグリップ、Switch Pro コントローラーと部品、Wii U と GamePad、Pro コントローラー、スタンドと AC アダプター、Wii ヌンチャク、ゲームボーイアドバンスの電池ぶたを追加しました。
- Drew the Banana Pi BPI-R1, R2, R64 and W2 with working buttons and microSD slots. / Banana Pi の BPI-R1、R2、R64、W2 を描きました。ボタンを押せて、microSD カードを差し込めます。
- Drew the BeagleV-Ahead and BeagleBone AI-64, including the AI-64’s finned heatsink and microSD slot. / BeagleV-Ahead と BeagleBone AI-64 を描きました。AI-64 にはフィン付きのヒートシンクがあり、microSD カードを差し込めます。
- Drew the Jetson TK1 with its cooling fan, three working buttons and SD card slot. / Jetson TK1 を描きました。冷却ファンがあり、3つのボタンを押せて、SD カードを差し込めます。
- Xbox 360 S and E with sliding disc trays and USB covers. / Xbox 360 S と E を追加しました。ディスクトレイを引き出し、USB 端子のカバーを開けられます。
- 3DO FZ-1 and FZ-10 with a sliding tray and a hinged lid. / 3DO の FZ-1 と FZ-10 を追加しました。FZ-1 はトレイを引き出し、FZ-10 はふたを開けられます。
- Neo Geo Pocket and Pocket Color with clickable sticks and cartridge slots. / ネオジオポケットとネオジオポケットカラーを追加しました。スティックを押せて、カートリッジを差し込めます。
- WonderSwan, WonderSwan Color and SwanCrystal with two sets of direction buttons. / ワンダースワン、ワンダースワンカラー、スワンクリスタルを追加しました。方向ボタンは2組あります。
- Magnavox Odyssey with its wood trim and rear controller sockets. / Magnavox Odyssey を追加しました。木目の飾りと、背面のコントローラー端子を描きました。
- The three Magic Trackpads, with their pads, power switches and sockets. / Magic Trackpad の3世代を追加しました。操作面、電源スイッチ、端子を描きました。
- Amazon Echo and both HomePods, turned all the way round. / Amazon Echo と、HomePod（第1世代と第2世代）を追加しました。全周を描いているので、ぐるっと回して見られます。
- The first Apple TV with all its rear sockets, the 2017 Shield TV and the Raspberry Pi Pico 2 W. / 初代 Apple TV（背面の端子もすべて描きました）、2017年の Shield TV、Raspberry Pi Pico 2 W を追加しました。
- QNAP TS-431K and TS-231K. / QNAP の TS-431K と TS-231K を追加しました。
- Drew the Apple II, II Plus, IIe, IIc, IIc Plus and IIGS, and the BBC Micro, Master 128, Acorn Electron, ZX80, ZX81, Spectrum+, Spectrum 128 and Commodore 16. / Apple II、II Plus、IIe、IIc、IIc Plus、IIGSと、BBC Micro、Master 128、Acorn Electron、ZX80、ZX81、Spectrum+、Spectrum 128、Commodore 16を描きました。
- Drew nine more Apple picture-tube monitors and Apple's five clear easel displays, most of the monitors on the case of a sister model. / Appleのブラウン管モニターをさらに9機種と、透明なイーゼル型スタンドのディスプレイを5機種描きました。ブラウン管の多くは姉妹機の本体を使っています。
- Drew the round AirPort base stations and the tall one of 2013, the Network Server towers, the iSight camera, the aluminium Apple Remote, the third Apple TV 4K and the Fire TV Cubes. / 丸い AirPort（日本名 AirMac）ベースステーションと2013年の縦長のモデル、Network Server のタワー型本体、iSightカメラ、アルミのApple Remote、第3世代のApple TV 4K、Fire TV Cubeを描きました。
- Drew the Nexus 5X, the Pixel Tablet, the Kindle Paperwhite of 2012, the first Nook, the MessagePad 2000 and 2100 and the first ThinkPad X1 Carbon. / Nexus 5X、Pixel Tablet、2012年のKindle Paperwhite、初代Nook、MessagePad 2000と2100、初代ThinkPad X1 Carbonを描きました。
- Drew the Surface Studio and the Surface Books, with their rolled hinges; the 17-inch aluminium PowerBook G4; the ThinkPad T480, the Chromebook Pixel, the Pixelbook and the Eee PC 701. / Surface StudioとSurface Book（丸まる形のヒンジ付き）、17インチのアルミ製PowerBook G4、ThinkPad T480、Chromebook Pixel、Pixelbook、Eee PC 701を描きました。
- Drew the first Galaxy Note, the Nexus 6 and Nexus 10, the Galaxy Tab 7.7, S 8.4 and S 10.5, and marked three more BlackBerrys as sharing the 7230's case. / 初代Galaxy Note、Nexus 6とNexus 10、Galaxy Tab 7.7、S 8.4、S 10.5を描きました。さらに BlackBerry 3機種を、7230 と同じ本体を使う機種として加えました。
- Drew 42 Samsung Galaxy Tab tablets, from the 2011 models with a home key to the Tab S12 Ultra; white ones have a pale front in the line drawings. / SamsungのGalaxy Tabを42機種描きました。ホームボタンのある2011年のモデルから、Tab S12 Ultraまでです。白い機種は、線画でも前面が明るい色になります。
- Drew the BlackBerry 6210, 6230, 6280 and Curve 8320. / BlackBerryの6210、6230、6280とCurve 8320を描きました。
- Drew seven more Samsung Galaxy Tab tablets, the Amiga 500 Plus, the RAZR V3i, the Color StyleWriter 1500 and the second-generation AirTag, most on the case of a sister model. / Samsung Galaxy Tabをさらに7機種と、Amiga 500 Plus、RAZR V3i、Color StyleWriter 1500、第2世代のAirTagを描きました。多くは姉妹機の本体を使っています。
- Drew the Nokia G10, G20, G22, G50, C20, C22, C32 and 5.4, each back in the colour of its picture. / NokiaのG10、G20、G22、G50、C20、C22、C32と5.4を描きました。背面は写真の色です。
- Drew 15 Apple picture-tube monitors, from the AppleColor RGB of 1987 to the AppleVision 750; the Performa Display's stand tilts. / Appleのブラウン管モニターを15機種描きました。1987年のAppleColor RGBからAppleVision 750までです。Performa Displayは台が傾きます。
- Drew six Nokia sliders and five Communicators, which slide and unfold to show their keys. / Nokiaのスライド式の電話を6機種と、Communicatorを5機種描きました。スライドさせたり開いたりすると、キーが出てきます。
- Drew the Xbox One S and Xbox One X. / Xbox One SとXbox One Xを描きました。
- Drew ten BlackBerry devices, from the first pagers to the Torch, which slides open, with every key written on and pressing. / BlackBerryを10機種描きました。初めのころのポケベル型から、スライドして開くTorchまでです。どのキーにも文字があり、押せます。
- Drew fourteen Apple printers, from the ImageWriter to the StyleWriter. / Appleのプリンターを14機種描きました。ImageWriterからStyleWriterまでです。
- Drew eight Sony Ericsson and Motorola phones, with camera covers that slide on three of them. / Sony EricssonとMotorolaの電話を8機種描きました。そのうち3機種は、カメラのふたがスライドします。
- Drew eleven Nokia phones, the N-Gage pair and the N73 and N82 among them, with every key written on and pressing. / Nokiaの電話を11機種描きました。N-Gageの2機種とN73、N82も入っています。どのキーにも文字があり、押せます。
- Drew eight Hewlett-Packard calculators and the 200LX palmtop, with every key written on and pressing. / Hewlett-Packardの電卓と小型パソコン200LXを合わせて9機種描きました。どのキーにも文字があり、押せます。
- Drew nine Microsoft Surface tablets with kickstands that open. / MicrosoftのSurfaceタブレットを9機種描きました。キックスタンドは開閉できます。
- Drew the Apple Adjustable Keyboard with its two palm rests: it opens, the halves swinging apart about the back, and every key goes down. / Apple Adjustable Keyboard を、左右のパームレストと一緒に描きました。後ろを軸にして左右に開き、どのキーも押せます。
- Drew four more Apple keyboards: the wired aluminium keyboard with a number pad, the Lisa Keyboard, the AppleDesign Keyboard and the Newton Keyboard. Every key is written on and goes down when pressed. / Appleのキーボードをさらに4機種描きました。テンキー付きの有線アルミキーボード、Lisa、AppleDesign、Newtonのキーボードです。どのキーにも文字があり、押せます。
- Drew forty-three PowerBooks from before the G4: the 100 series, the Duo, the 190 and 5300, the 1400, the 500 series, the 2400c, the 3400c and the G3. Every key is written on and goes down when pressed. / G4より前の PowerBook を43機種描きました。100シリーズ、Duo、190と5300、1400、500シリーズ、2400c、3400c、G3です。どのキーにも文字があり、押せます。
- Drew seven folding phones with screens inside: the Surface Duo and Duo 2, the Pixel Fold, the Galaxy Z Fold2, Z Fold4, Z Fold7 and Z Flip4. They stand shut, half open or open, and their side keys press. The screens inside are lit, and a Duo turns right round until it is back to back. / 中に画面がある折りたたみスマートフォンを7機種描きました。Surface Duo と Duo 2、Pixel Fold、Galaxy Z Fold2、Z Fold4、Z Fold7、Z Flip4です。閉じた状態、半開き、開いた状態にできます。側面のボタンは押せます。中の画面は点灯し、Duoは背面どうしが合わさるまで開きます。
- Added the three clamshell iBooks to the catalogue, and their keyboard: the 1999 iBook, the FireWire iBook and the Special Edition. The lid, the handle and the CD tray move, and every key goes down when pressed. / クラムシェル型の iBook 3機種とそのキーボードをカタログに追加しました。1999年の iBook、FireWire の iBook、Special Edition です。ふた、取っ手、CDトレイが動きます。どのキーも押せます。
- Drew thirty iBooks and PowerBooks: the white 12 and 14-inch iBooks, the aluminium 12 and 15-inch PowerBooks and the titanium ones. Every key is written on and goes down when pressed. / iBook と PowerBook を30機種描きました。白い12インチと14インチの iBook、アルミの12インチと15インチの PowerBook、チタン製の PowerBook です。どのキーにも文字があり、押せます。
- Drew seven later Apple keyboards: the USB, Pro and white keyboards, the 2007 Wireless Keyboard and three Magic Keyboards. Every key is written on and goes down when pressed. / Appleの後のキーボードを7機種描きました。USB Keyboard、Pro Keyboard、白いApple Keyboard、2007年のWireless Keyboard、Magic Keyboardの3機種です。どのキーにも文字があり、押せます。
- Drew seven Apple desk keyboards and keypads: the Macintosh Plus Keyboard and Numeric Keypad, the M0116 and Desktop Bus keyboards, Apple Keyboard II and both Extended Keyboards. Every key is written on and goes down when pressed. / Appleのキーボードとテンキーを7機種描きました。Macintosh Plus Keyboard、Macintosh Numeric Keypad、M0116、Desktop Bus Keyboard、Apple Keyboard II、Extended Keyboardの2機種です。どのキーにも文字があり、押せます。
- Drew eleven Apple mice: the Lisa, Macintosh, Mouse II and IIe, both Desktop Bus mice, the Pro Mouse, the Mighty Mouse and three Magic Mice. Their buttons and tops click. / Appleのマウスを11機種描きました。Lisa、Macintosh、Mouse II、Mouse IIe、Desktop Bus Mouseの2機種、Pro Mouse、Mighty Mouse、Magic Mouseの3世代です。ボタンや本体の上面はクリックできます。
- Drew nine folding and sliding phones: the Nokia 6131, the Motorola PEBL U6 and KRZR K1, the Sony Ericsson Z530i, Z710i, W580i and W595, and the Samsung SGH-E250 and SGH-E900. They open or slide, and their keys go down. / 折りたたみ携帯とスライド式携帯を9機種描きました。Nokia 6131、Motorola PEBL U6とKRZR K1、Sony Ericsson Z530i、Z710i、W580i、W595、Samsung SGH-E250とSGH-E900です。開いたりスライドしたりして、キーは押せます。

## [1.15.0] - 2026-12-29

### Added

- Phones: more from Nokia, BlackBerry, Sony Ericsson, Motorola and Samsung, with flip, slider and folding models, the Pixel Fold, the Surface Duo and Duo 2, and the Nexus 5X. / 携帯電話とスマートフォン：Nokia、BlackBerry、Sony Ericsson、Motorola、Samsung の機種を増やしました。フリップ式、スライド式、折りたたみ式もあります。Pixel Fold、Surface Duo と Duo 2、Nexus 5X も追加しました。
- Apple laptops: PowerBooks from before the G4, the titanium and aluminium PowerBooks, and the white and clamshell iBooks. / Apple のノートパソコン：G4 より前の PowerBook、チタンとアルミの PowerBook、白い iBook とクラムシェル型の iBook を追加しました。
- Apple keyboards, mice and printers, from the Lisa to the Magic ones, with keys that go down. / Apple のキーボード、マウス、プリンター：Lisa の時代のものから Magic シリーズまで追加しました。キーは押せます。
- Apple servers and extras: Xserve and Xserve RAID, displays, AirPort, Time Capsule, Apple TV, Apple Pencils and the AirTag key ring. / Apple のサーバーと周辺機器：Xserve、Xserve RAID、ディスプレイ、AirPort（日本名 AirMac）、Time Capsule、Apple TV、Apple Pencil、AirTag のキーリングを追加しました。
- Music players: more iPods and iPod shuffles, nine Zunes, the Discman D-50 and the MiniDisc MZ-RH1. / 音楽プレーヤー：iPod と iPod shuffle の機種を増やし、Zune を9機種追加しました。ディスクマン D-50 と MiniDisc MZ-RH1 も追加しました。
- Nintendo: home consoles from the Color TV-Game to the Switch 2, the DS, 3DS and Game Boy Advance families, and many more Game & Watch. / Nintendo：カラーテレビゲームから Nintendo Switch 2 までの家庭用ゲーム機、DS・3DS・ゲームボーイアドバンスの各シリーズ、さらに多くのゲーム＆ウオッチを追加しました。
- More consoles: Sega, PlayStation, Atari, Xbox One, PC Engine CoreGrafx and the Intellivision controller. The PlayStation side gains the PocketStation, more PSPs, the Portal, the Classic, the 4 Slim and Pro and the 5 Digital Edition and Pro. / そのほかのゲーム機：セガ、PlayStation、Atari、Xbox One、PCエンジン コアグラフィックス、Intellivision のコントローラーを追加しました。PlayStation には PocketStation、PSP の追加機種、Portal、Classic、PS4 Slim と Pro、PS5 デジタル・エディションと Pro が加わりました。
- For the television: Fire TV Sticks and boxes, Chromecasts, and the 2019 Shield TV and Shield TV Pro. / テレビにつなぐ機器：Fire TV Stick、Fire TV、Chromecast、2019年モデルの Shield TV と Shield TV Pro を追加しました。
- Drew both sides of ten Banana Pi boards with working buttons. / Banana Pi のボード10機種の表と裏を描きました。ボタンを押せます。
- Boards and storage: Orange Pi, BeagleBoard, Raspberry Pi 1, Pico W, Pico 2 and Compute Modules, Jetson, Arduino Uno, Teensy 4.1, Le Potato, and Synology and QNAP boxes. / 基板と NAS：Orange Pi、BeagleBoard、Raspberry Pi 1、Pico W、Pico 2、Compute Module、Jetson、Arduino Uno、Teensy 4.1、Le Potato、Synology と QNAP の NAS を追加しました。
- Pocket and desk machines: TI and HP calculators, Newton MessagePads, Palm and Visor, the HP 200LX, Surface tablets, Atari home computers, the Atari Portfolio and the TI-99/4A. / 携帯型と卓上型の機器：TI と HP の電卓、Newton MessagePad、Palm と Visor、HP 200LX、Surface タブレット、Atari のホームコンピューター、Atari Portfolio、TI-99/4A を追加しました。
- Cables and earphones: nine cables with a plug at each end, thirteen for older sockets (SCSI, VGA, DVI, DVI-I, ADB, serial, PS/2, parallel printer, S-Video, RCA, SCART, optical digital and monitor mains), and wired earphones that plug into a headphone socket and come out again. / ケーブルとイヤホン：両端にプラグが付いたケーブルを9種類と、古い端子用のケーブルを13種類（SCSI、VGA、DVI、DVI-I、ADB、シリアル、PS/2、パラレルプリンター、Sビデオ、RCA、SCART、光デジタル、モニター用電源ケーブル）追加しました。有線イヤホンは、イヤホン端子に差し込んだり抜いたりできます。
- Batteries: Duracell Coppertop and Energizer MAX cells in AA, AAA, C and D. Choose them with `cells` or the gallery buttons; the default is Duracell. / 電池：Duracell Coppertop と Energizer MAX の単3形、単4形、単2形、単1形を追加しました。`cells` またはギャラリーのボタンで選べます。初期設定は Duracell です。
- Battery doors: the PSP-1000, first Kindle, HP-12C and HP-15C have batteries that come out and go back, and the QuickTake 100's cells slide out. / 電池ぶた：PSP-1000、初代 Kindle、HP-12C、HP-15C は電池を取り外して戻せます。QuickTake 100 の電池も引き出せます。
- Filters by year: find machines by the year sales ended or the year of their last recorded update, with exact dates where known. / 年で絞り込み：販売が終わった年や、最後に記録された更新の年で機器を絞り込めます。正確な日付が分かる場合は、それも表示します。
- Sound and light: the iPod wheel ticks under a sliding finger, and devices are lit as in a photographer's studio, with soft shadows and surface grain. / 音と光：iPod のクリックホイールを指でなぞると、カチカチと音がします。写真スタジオのような照明で、やわらかい影や表面の細かい質感が見えます。
- Battery doors: the TI-81, TI-83, TI-83 Plus, TI-83 Plus Silver Edition, TI-84 Plus and TI-89 have AAA cells and a backup coin cell that come out and go back, and so do the battery packs of the Xbox 360 controller and the first MessagePad. / 電池ぶた：TI-81、TI-83、TI-83 Plus、TI-83 Plus Silver Edition、TI-84 Plus、TI-89 の単4形電池とバックアップ用のボタン電池を取り出して戻せます。Xbox 360 コントローラーと初代 MessagePad の電池パックも同じです。

### Changed

- Without graphics hardware, the 3D view leaves out the cast shadow, the surface grain and the shading in gaps, so a device appears sooner. With it, the shadow is worked out at half the size, which looks nearly the same. / グラフィックス機能がない環境では、3D表示の落ちる影、素材の細かい質感、すき間の陰を省いて、機器を早く表示します。グラフィックス機能がある環境では、影を半分の解像度で計算します。見た目はほとんど変わりません。
- Ports: USB, Lightning, dock, FireWire, HDMI, DisplayPort, Ethernet, card, power and headphone sockets are real openings of their own size, with the contacts inside. / 端子：USB、Lightning、Dock、FireWire、HDMI、DisplayPort、Ethernet、カードスロット、電源、イヤホンの端子を、それぞれの大きさの本物の穴にしました。中の接点も見えます。
- Older ports: Macs, NeXT computers, laptops, desktops and Atari computers have real sockets on their backs, each an opening of its own shape that a plug goes into. / 古い端子：Mac、NeXT のコンピューター、ノートパソコン、デスクトップパソコン、Atari のコンピューターの背面の端子を、実物の形をした穴にしました。プラグを差し込めます。
- Pins and holes: sockets that take pins have a hole for every pin, and the plugs have pins that meet them. S-Video, ADB, PS/2 and other round sockets have a notched core in a metal ring. / ピンと穴：ピンを差し込む端子にはピンの数だけ穴があり、プラグのピンと位置が合います。Sビデオ、ADB、PS/2 などの丸い端子は、切り欠きのある芯が金属の輪の中にあります。
- Flip phones: the RAZR V3 and StarTAC are drawn again from photographs, and open and shut on their hinges. / 折りたたみ式の携帯電話：RAZR V3 と StarTAC を写真をもとに描き直しました。ヒンジで開け閉めできます。
- Flush screens: the screen of a phone, tablet or player is part of its body, with nothing laid on top or overhanging, and laptop lids have no corners sticking out. / 画面：スマートフォン、タブレット、音楽プレーヤーの画面を本体と一体にし、上に板が載ったり、はみ出したりしないようにしました。ノートパソコンのふたも、角が飛び出さなくなりました。
- Camera bumps: the backs of phones and iPads carry raised camera plates in the maker's shape, each lens in its own ring. / カメラ：スマートフォンと iPad の背面に、メーカーごとの形のカメラの出っ張りを付け、レンズごとにリングを描きました。
- Atari 5200: the metal band across both bodies is now a slightly darker matt aluminium, to match the photographs. / Atari 5200：本体2機種の上を横切る金属の帯を、写真に合わせて少し暗いつや消しのアルミにしました。
- iPod and Zune: the hold switches slide in a slot, MENU sits inside its key and some fronts are darker. / iPod と Zune：ホールドスイッチは溝の中を動きます。MENU の文字をボタンの中に収め、一部の前面の色を濃くしました。

- The demo now shows the device first, with tabs for choosing a machine, changing its look, reading its facts and copying code. / デモでは機器の絵を先に表示し、機器の選択、表示の変更、機器情報の確認、コードのコピーをタブで切り替えられるようにしました。
- A device's file no longer holds its battery cells: the view loads each cell's own model once, when it can first be seen. A `.glb` you build yourself gives each cell's name and position in its nodes' `holds`. / 機器のファイルには電池が入らなくなりました。電池が初めて見えるときに、電池そのもののモデルを一度だけ読み込みます。自分で作った `.glb` では、ノードの `holds` に電池の名前と位置が入ります。

## [1.14.0] - 2026-12-28

### Added

- Drew 18 Nokia phones with keys: the 1100, 1110, 2110, 3110, 3330, 3410, 3510, 3650, 5210, 6110, 6210, 6230, 6300, 6310, 6310i, 6600, 8310 and E71. Each key has its digit, letters or sign and goes down when pressed. / キーのある Nokia の携帯電話を18機種（1100、1110、2110、3110、3330、3410、3510、3650、5210、6110、6210、6230、6300、6310、6310i、6600、8310、E71）描きました。キーには数字、文字、記号があり、押すと沈みます。
- Drew the BlackBerry 7230, Bold 9000, Bold 9700, Curve 8310 and Curve 8900 and the Treo 650, each with its whole keyboard, and every key presses. / BlackBerry 7230、Bold 9000、Bold 9700、Curve 8310、Curve 8900 と Treo 650 を描きました。どれもキーボードのキーをすべて描いていて、押せます。
- Drew the Sony Ericsson T610 and T68i and the Siemens C35, ME45, S55 and SL45, with keys that press. / Sony Ericsson T610、T68i と Siemens C35、ME45、S55、SL45 を描きました。キーが押せます。
- Drew 13 more Pixel phones (Pixel, Pixel XL, 2, 3a, 3a XL, 4a, 5, 8, 8 Pro, 8a, 9, 9 Pro and 9 Pro XL), each with its own back, camera group and colour, and side buttons that press. / Pixel をさらに13機種（Pixel、Pixel XL、2、3a、3a XL、4a、5、8、8 Pro、8a、9、9 Pro、9 Pro XL）描きました。背面、カメラの配置、色は機種ごとに違い、側面のボタンも押せます。
- Drew 15 Galaxy S phones (S, S II, S III, S4, S5, S6, S8, S10, S20, S21, S22, S23, S24, S24+ and S24 Ultra), each with its own camera group and colour, and side buttons that press. / Galaxy S を15機種（S、S II、S III、S4、S5、S6、S8、S10、S20、S21、S22、S23、S24、S24+、S24 Ultra）描きました。カメラの配置と色は機種ごとに違い、側面のボタンも押せます。
- Drew the Nexus One, Nexus S, Galaxy Nexus, Nexus 4, Nexus 5 and Nexus 6P, the Galaxy Note II, Note 4 and Note7, the Xperia X10 and the Nokia XR20. Their side buttons press. / Nexus One、Nexus S、Galaxy Nexus、Nexus 4、Nexus 5、Nexus 6P、Galaxy Note II、Note 4、Note7、Xperia X10、Nokia XR20 を描きました。側面のボタンが押せます。
- Drew the iPad Air 13-inch (M2, M3 and M4) and the iPad mini (A20 Pro) from Apple's dimensional drawings: the power key and the volume keys press. / 13インチの iPad Air（M2・M3・M4）と iPad mini（A20 Pro）を、Apple の寸法図から描きました。電源ボタンと音量ボタンが押せます。
- Drew 18 Samsung Galaxy Tab tablets from photographs, from the first Tab to the Tab S10 FE. Their side buttons press. / Samsung の Galaxy Tab を、初代から Tab S10 FE まで18機種、写真をもとに描きました。側面のボタンが押せます。
- Drew the Nexus 7 of 2012 and of 2013 and the Nexus 9 from photographs. Their side buttons press. / Nexus 7（2012年モデルと2013年モデル）と Nexus 9 を、写真をもとに描きました。側面のボタンが押せます。
- Drew 12 Microsoft Surface tablets with their kickstands closed (Surface 2, the Pro 4 to the 11th edition and both Pro X): their side buttons press. / Microsoft の Surface を12機種（Surface 2、Pro 4 から第11世代まで、Pro X の2機種）、キックスタンドを閉じた状態で描きました。側面のボタンが押せます。
- Drew the Insta360 X4 with its battery: the four keys press, the cable's door opens and the battery comes out with the camera's side door on it. / Insta360 X4 とそのバッテリーを描きました。4つのボタンが押せて、USBカバーが開き、バッテリーはバッテリーカバーごと引き出せます。
- Drew the Insta360 ONE X with its battery: both front keys press, the battery door opens and the battery comes out. / Insta360 ONE X とそのバッテリーを描きました。前面の2つのボタンが押せて、バッテリーカバーが開き、バッテリーを取り出せます。
- Drew the Insta360 ONE X2 with its battery: the shutter and power keys press, the cable's door opens and the battery comes out with the camera's side door on it. / Insta360 ONE X2 とそのバッテリーを描きました。シャッターボタンと電源ボタンが押せて、USBカバーが開き、バッテリーはバッテリーカバーごと引き出せます。
- Drew the Insta360 X3 with its battery: the four keys press, the cable's door opens and the battery comes out with the camera's side door on it. / Insta360 X3 とそのバッテリーを描きました。4つのボタンが押せて、USBカバーが開き、バッテリーはバッテリーカバーごと引き出せます。
- Drew the DJI Osmo Action 3, Action 4 and Action 5 Pro with their battery: the shutter and quick-switch keys press, both doors open and the battery comes out. / DJI Osmo Action 3・Action 4・Action 5 Pro とそのバッテリーを描きました。シャッターボタンとクイックスイッチボタンが押せて、2つのカバーが開き、バッテリーを取り出せます。
- Drew the GoPro HERO3 Black, HERO3+ Black, HERO4 Black and HERO4 Silver with their batteries, and the clear waterproof case: a camera goes into the case, its keys press and its back swings down. / GoPro HERO3 Black・HERO3+ Black・HERO4 Black・HERO4 Silver とそのバッテリー、透明な防水ケースを描きました。カメラをケースに入れられます。ケースのボタンが押せて、背面のふたが下に開きます。
- Drew the GoPro HERO5 Black, HERO6 Black, HERO7 Black, HERO (2018) and HERO8 Black with the HERO5 to 8 battery: the shutter and mode keys press, the battery door opens and the battery comes out. / GoPro HERO5 Black・HERO6 Black・HERO7 Black・HERO（2018）・HERO8 Black と、HERO5〜8用のバッテリーを描きました。シャッターボタンとモードボタンが押せて、バッテリーカバーが開き、バッテリーを取り出せます。
- Drew the GoPro HERO9, 10, 11, 12 and 13 Black with their batteries: the shutter and mode keys press, the battery door opens and the battery slides out. / GoPro HERO9・10・11・12・13 Black と、それぞれに対応するバッテリーを描きました。シャッターボタンとモードボタンが押せて、バッテリーカバーが開き、バッテリーを取り出せます。
- Drew the GoPro HD HERO, HERO2, HERO4 Session, HERO5 Session and MAX and the first DJI Osmo Action. Their buttons press, the battery comes out of the HD HERO and HERO2, and the side door of the two Sessions opens. / GoPro HD HERO・HERO2・HERO4 Session・HERO5 Session・MAX と、初代の DJI Osmo Action を描きました。ボタンが押せます。HD HERO と HERO2 はバッテリーを取り出せて、2つの Session は側面のカバーが開きます。
- Drew the ThinkPad T440p, with its clickpad, round power button, sockets and a battery pack that slides out. / ThinkPad T440p を描きました。クリックパッド、丸い電源ボタン、端子、取り外せるバッテリーを描いています。
- Drew the ThinkPad X220 and X230, each with its own keyboard, the red pointing stick and the buttons under the space bar, hinges and sockets, and a battery pack that slides out of the back. / ThinkPad X220 と X230 を描きました。それぞれのキーボード、赤いトラックポイント、スペースキーの下のボタン、ヒンジ、端子を描いています。背面のバッテリーは取り外せます。
- The SG-1000 is here, with its stick wired into it. A cartridge goes into the slot, the red key and the stick's buttons press and the stick tilts. The SG-1000 cartridge now has its back. / SG-1000 と、本体につながったジョイスティックを追加しました。カートリッジをスロットに差し込めます。赤いボタンとジョイスティックのボタンが押せて、スティックも傾きます。SG-1000 のカートリッジに背面を描き足しました。

### Changed

- The black glass around the screen of the phones, iPads, iPods and watches now looks black, not middle grey. The white fronts of the silver iPads, iPod touch 5th and 6th, iPod nano 7th, Galaxy S4 and Galaxy S5 are drawn white, and the Galaxy Note7's front is blue. / スマートフォン、iPad、iPod、時計の画面のまわりの黒いガラスが、灰色ではなく黒く見えるようになりました。iPod touch 第5・第6世代、iPod nano 第7世代、Galaxy S4、Galaxy S5、シルバーの iPad は、実物どおり前面が白になり、Galaxy Note7 の前面は青になりました。
- The sockets and sizes of the two Surface Laptop 6 models now follow the maker's documents. / Surface Laptop 6 の2機種の端子とサイズを、メーカーの資料に合わせました。

## [1.13.0] - 2026-12-28

### Added

- Keys and mice sound like what they are: 28 new kinds of sound, among them home computer, mechanical, laptop, phone and calculator keys, older and quieter mice, battery doors, memory cards, floppy disks, pens and the keys of a cassette player. On nine keyboards the space bar, Enter, Backspace and Shift each sound different. Each kind is a small file, fetched when it is first heard. / キーやマウスが、機器に合わせた音で鳴るようになりました。新しい音は28種類で、昔のパソコン、メカニカルキーボード、ノートパソコン、電話、電卓のキーの音や、古いマウス、静かなマウス、電池ぶた、メモリーカード、フロッピーディスク、ペン、カセットプレーヤーのボタンの音などがあります。9種類のキーボードでは、スペース、Enter、Backspace、Shift の音がそれぞれ違います。音は種類ごとの小さなファイルに分かれていて、初めて鳴らすときに読み込みます。
- The demo shows which devices make a sound, open, or have keys to press. A family with a device that makes a sound is marked too. "With sound" lists only those that make a sound, and Large view fills the window with the device. / デモの一覧で、音が出る機器、開閉できる機器、キーやボタンを押せる機器に印が付くようになりました。音が出る機器のあるシリーズにも印が付きます。「音あり」を押すと音が出る機器だけが並び、「大きく表示」を押すと機器が画面いっぱいに表示されます。
- Drew 25 more laptop bodies, which cover 89 more MacBook, MacBook Air and MacBook Pro models from 2006 to 2025: the white polycarbonate, aluminium unibody, Retina, USB-C and wedge-shaped Air machines, each with its own keyboard layout, keys that go down, trackpad and sockets. / ノートパソコンの本体を25種類追加しました。2006年から2025年までの MacBook、MacBook Air、MacBook Pro の、さらに89機種に対応します。白いポリカーボネート製、アルミのユニボディ、Retina、USB-C、くさび形の Air などのモデルを、それぞれのキー配列、押せるキー、トラックパッド、端子まで描いています。
- Drew 8 Surface Laptop bodies, which cover 15 models: Surface Laptop to Surface Laptop 7th Edition and the Surface Laptop Go, each with its own keyboard, sockets and keys that go down. The key with the maker's mark is left blank. / Surface Laptop の本体を8種類描きました。初代 Surface Laptop から第7世代までと、Surface Laptop Go シリーズの、合わせて15機種に対応します。それぞれのキー配列、端子、押せるキーを描いています。実機でメーカーのマークが入っているキーは、無地にしています。
- Drew a SIM card in its frame, a punched card, a CD jewel case whose lid opens, DDR4 desktop and laptop memory modules, M.2 SSDs (2230 and 2280), a 2.5-inch SSD, the Raspberry Pi Pico, the xD-Picture Card, a 7-inch open reel tape, the first AirTag and Apple Pencil, the HomePod mini, and the Apple Remote and first two Siri Remotes with keys that press. / 台紙付きのSIMカード、パンチカード、ふたが開くCDケース、DDR4メモリー（デスクトップ用とノートパソコン用）、M.2 SSD（2230と2280）、2.5インチSSD、Raspberry Pi Pico、xDピクチャーカード、7インチのオープンリールテープ、初代の AirTag と Apple Pencil、HomePod mini、そしてキーが押せる Apple Remote と Siri Remote（第1世代と第2世代）を描きました。
- Drew ten more memory modules (30-pin and 72-pin SIMMs, SDRAM, DDR, DDR2, DDR3 and DDR5 DIMMs, the DDR5 laptop module, the RDRAM RIMM and a module under a heat spreader) and an M.2 SSD with a heat sink. / さらにメモリー10種（30ピンと72ピンのSIMM、SDRAM・DDR・DDR2・DDR3・DDR5のDIMM、ノートパソコン用のDDR5、RDRAMのRIMM、ヒートスプレッダー付きのモジュール）と、ヒートシンク付きの M.2 SSD を描きました。
- Drew the standard batteries (AA, AAA, C, D, 9 volt, CR123A, 18650, CR2032, CR2025, CR1616 and LR44) in wrappers of our own, and gave the AirTag its twist-off back and the Apple Remote its battery drawer, each with a cell that lifts out. / 定番の電池（単3形、単4形、単2形、単1形、9V形、CR123A、18650、CR2032、CR2025、CR1616、LR44）を独自のラベルで描きました。AirTag の裏ぶたは回して外せるようにし、Apple Remote には電池トレイを付けました。どちらの電池も取り出せます。
- The Game Boy Advance, Palm III, Pilot 1000, Visor Deluxe and Wii Remote have their batteries behind the door, each cell lifting out. / ゲームボーイアドバンス、Palm III、Pilot 1000、Visor Deluxe、Wii リモコンの電池ぶたの中に電池を入れました。電池は1本ずつ取り出せます。
- Drew twelve YubiKey security keys (5 NFC, 5C NFC, 5C, 5 Nano, 5C Nano, 5Ci, Bio, C Bio, 4, 4 Nano, NEO and the first Nano) with touch contacts that press, and added the security key type. / YubiKey のセキュリティキー12種（5 NFC、5C NFC、5C、5 Nano、5C Nano、5Ci、Bio、C Bio、4、4 Nano、NEO、初代Nano）を、押せるタッチ部分付きで描き、「セキュリティキー」という種類を追加しました。
- Drew the mSATA SSD and the Sega My Card. / mSATA SSD とセガのマイカードを描きました。
- Added the types disc case, open reel, paper media, memory module and storage drive, and a computer parts group in the demo. / 機器の種類にディスクケース、オープンリール、紙の記録媒体、メモリーモジュール、ストレージドライブを追加し、デモに「パソコンの部品」グループを追加しました。

### Changed

- Every keyboard has its letters: laptops, home computers, the Macintosh keyboards, the Raspberry Pi 400 and 500, the telephones, the BlackBerrys, the first Kindle and TheC64 Mini show the letter, sign or word of each key, in lettering of our own, and it goes down with its key. / どのキーボードのキーにも文字が入りました。ノートパソコン、昔のパソコン、Macintosh のキーボード、Raspberry Pi 400・500、電話、BlackBerry、初代 Kindle、TheC64 Mini のキーに、文字や記号、言葉が付き、キーと一緒に沈みます。字の形は独自に描いたものです。
- Every key of the Amiga 500, 600 and 1200, TheA1200 and the Commodore keyboards (VIC-20, 64, 64C, 128, SX-64, TheC64 and the Ultimate remakes) now goes down when it is clicked, touched or typed. / Amiga 500・600・1200、TheA1200 と、コモドールのキーボード（VIC-20、64、64C、128、SX-64、TheC64、Ultimate の復刻版）のキーが、クリックやタッチ、手元のキーボードの操作で一つずつ沈むようになりました。
- The laptops are drawn again: every key is a cap of its own above the deck or a black tray, laid out as on that machine, and goes down when it is clicked, touched or typed. / ノートパソコンを描き直しました。キーは一つ一つが本体の面や黒いくぼみから少し盛り上がっていて、実物と同じ並びです。クリックやタッチ、手元のキーボードの操作で沈みます。
- The Raspberry Pi 400 and 500 have their own key layouts, keys that can be told apart from the deck, a red foot on the 400, and keys that go down. / Raspberry Pi 400 と 500 は、実物どおりのキー配列になり、キーが本体の面と見分けやすくなりました。400 の底は赤です。キーは押すと沈みます。
- Every key of the Commodore PET 2001 goes down, and its tape deck's five keys are keys of their own. / Commodore PET 2001 のキーが一つずつ沈むようになり、テープ装置の5つのボタンも、1つずつ別々に押せるようになりました。
- The Macintosh Portable has its own keys, ball and slits, and every key goes down. / Macintosh Portable のキー、トラックボール、スリットを描き直し、キーが一つずつ沈むようになりました。
- The keys of the BlackBerry Bold 9900, Curve 8300 and 8520, the Nokia 3210 and 5110, the DynaTAC, StarTAC, RAZR V3 and Palm V are domed caps that stand out from the face and go down when pressed; the BlackBerrys and Nokias have the key shapes and layout of the real ones. / BlackBerry Bold 9900、Curve 8300・8520、Nokia 3210・5110、DynaTAC、StarTAC、RAZR V3、Palm V のキーは、表面から丸く盛り上がり、押すと沈みます。BlackBerry と Nokia は、実物に合わせた形と並びです。
- The line drawings of those phones and the Palm V no longer hide the screen or the keys behind the face plate. / これらの電話と Palm V の線画で、画面やキーが前面のパネルに隠れなくなりました。
- The Nokia 3210 and 5110 are drawn again from straight photographs, with smooth keys of the real shapes, the speaker openings, the screen surround and the curve of the body. The 5110's battery slides off the back and can be put in again. / Nokia 3210 と 5110 を、正面から撮った写真をもとに描き直しました。キーは実物と同じ形でなめらかになり、受話口の穴、画面の周り、本体の曲線も実物に合わせています。5110 の電池は、背面からスライドして外せて、付け直せます。
- The key corners and domed buttons of the BlackBerrys, the RAZR V3 and the Palm V are smooth, the bars between the Bold 9900's rows are single curves, and the BlackBerrys' call, back and end keys carry their signs. / BlackBerry、RAZR V3、Palm V のキーの角と、丸く盛り上がったボタンがなめらかになりました。Bold 9900 のキーの段の間のバーは、それぞれ一本の曲線になり、BlackBerry の通話、戻る、終話キーに記号が付きました。

## [1.12.1] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。
- On phones and tablets the demo's list comes first and the device under it, and picking a machine brings the device fully into sight. / スマートフォンとタブレットでは、デモの一覧が先に、機器がその下に出ます。機器を選ぶと、その全体が見える位置まで動きます。

## [1.12.0] - 2026-12-28

### Added

- Drew the 1994 QuickTake 100 with a sliding lens cover, five buttons, a hinged battery door and three removable AA cells. The open side cover still overlaps the power socket. / 1994年の QuickTake 100 を描きました。レンズカバーは横にスライドし、ボタンは5つあります。電池ぶたは開閉でき、単3形電池を3本取り外せます。側面のカバーを開いても、電源端子の一部が隠れます。

- Drew the 1999 Blueberry iBook with a folding handle, a removable keyboard and battery, and a sliding CD tray. The loaded tray and charging lead need further work. / 1999年のブルーベリー色の iBook を描きました。取っ手は折りたためます。キーボードとバッテリーは取り外せます。CDトレイは横に引き出せます。ディスクを載せたトレイと充電コードは修正が必要です。

- Framed the whole Steam Controller USB cable in both drawings and the 3D view. The plug contacts still need a close photograph. / Steam Controller の USB ケーブル全体を2種類の線画と3D表示に収めました。プラグの接点を確認するには接写が必要です。

- Removed the inset from the Steam Controller receiver and added the narrow joint between its two case halves. / Steam Controller のレシーバーの端面のくぼみを取り除き、ケースの上下を分ける細い継ぎ目を描きました。

- Corrected the Steam Controller’s AA polarity and contacts, curved the cover around both paddles and seated its catch. / Steam Controller の単3電池の向きと接点を直し、背面カバーの両端を曲げてパドルを外側に取り付け、留め具の隙間をなくしました。

- Routed the Steam Deck adapter lead around the case and added the casing seam, blade panel and holes in both blades. / Steam Deck の電源アダプターのケーブルを本体の外側に回し、ケースの継ぎ目、プラグの台座と両方の刃の穴を描きました。

- Drew the 2015 Steam Controller with two clickable pads, a tilting stick and a removable back with two paddles. Its USB lead connects to the controller or the receiver dock. / 2015年の Steam Controller に、押し込める2枚のパッド、傾けられるスティックと、2つのパドルが付いた取り外せる背面カバーを描きました。USB ケーブルはコントローラー本体にもレシーバーの台にも接続できます。

- Drew the 2022 Steam Deck LCD with two clickable trackpads, tilting sticks, four rear buttons and a microSD slot. The US power adapter connects with its full 1.5 m USB-C lead. / 2022年の Steam Deck LCD に、押し込める2枚のトラックパッド、傾けられるスティック、背面の4つのボタンと microSD カードスロットを描きました。米国向けの電源アダプターは1.5メートルの USB-C ケーブルで接続できます。

- Added the THEA500 Mini’s two-button optical mouse. Each button tips down into the shell, with a narrow gap that follows the slope. / THEA500 Mini 付属の2ボタンの光学式マウスを追加しました。左右のボタンはそれぞれ本体に向かって傾き、周囲の細い隙間は本体の傾斜に沿います。

- Both drawings of the THEC64 Mini joystick now show a smooth ball, a tapered shaft and the red collar, even with the stick tilted and plugged in. / THEC64 Mini のジョイスティックを接続して傾けたときも、2種類の線画に丸い握り、先に向かって太くなる軸、根元の赤いリングを描きました。

- Corrected the THEC64 Mini’s Micro-B socket so its chamfers face up and its tongue sits low. Darkened the beige case and narrowed the five stripes. / THEC64 Mini の Micro-B 端子は上側の角を斜めにし、内部の板を下に寄せました。本体のベージュを少し濃くし、5本の色の帯を細くしました。

- Drew the 2022 THEA500 Mini with a wider left Shift key, a single L-shaped Return key, rear vents, a recessed USB-C socket and a thumb recess under the floppy slot. The console is a draft pending a correction to the Return outline. The gamepad awaits a view of its underside. / 2022年の THEA500 Mini は、左の Shift キーを広げ、Return キーを一体のL字形にしました。背面の通気口と奥まった USB-C 端子、フロッピースロット下の指掛けも描きました。本体は Return キーの輪郭に修正が必要なため下書きです。ゲームパッドは底面の写真を待っています。

- Added the 2018 THEC64 Mini with moulded keys, a working power button and two USB sockets. The original red joystick tilts in four directions and has eight pressable buttons. Either port accepts the joystick, the THEA500 Mini mouse or an uncapped USB flash drive. / 2018年の THEC64 Mini に、固定されたキー、押せる電源ボタン、2つの USB 端子を描きました。付属の赤いジョイスティックは4方向に傾き、8つのボタンを押せます。どちらの端子にもジョイスティック、THEA500 Mini のマウス、キャップを外した USB メモリーを差し込めます。

- Corrected the original Xbox controllers’ grip seams, arched memory slots and breakaway plugs. Both drawings show the front sockets, side grilles and controls with up to four pads connected. / 初代 Xbox のコントローラーのグリップの継ぎ目、弧を描くメモリースロット、分離式コードの端子を修正しました。コントローラーを4台まで接続した状態でも、2種類の線画に本体前面の端子、側面の通気口と操作ボタンを描きました。

- Added the original Xbox memory unit with a ribbed grip, five contacts and a removable label. Either slot on each controller accepts the unit. / 初代 Xbox のメモリーユニットに、溝のある持ち手、5つの接点と取り外せるラベルを描きました。どちらのコントローラーでも、上下どちらの差し込み口にも取り付けられます。

- Added the original Xbox with a stepped X on the lid, four wired controller sockets and a sliding tray. The DVD, label and printed text move with the tray. / 初代 Xbox に、段差のあるX字形の天板、4つの有線コントローラー端子と引き出し式トレイを描きました。DVD、ラベル、印刷した文字はトレイと一緒に動きます。

- Added the smaller Xbox Controller S with a raised cross on a circular pad, a curved grip seam and four small buttons on the outer edges. Its two stacked memory slots and breakaway lead fit the same accessories as the first controller. / 小型の Xbox コントローラー S に、円形の台に載った十字ボタン、グリップの曲線に沿った継ぎ目と、左右に分かれた4つの小さなボタンを描きました。上下2つの差し込み口と分離式コードは、初代のコントローラーと同じ周辺機器に対応します。

- Added the original Xbox Duke controller with a four-lobed direction pad, two tilting sticks, triggers and a detachable breakaway lead. Both memory slots accept the original unit. / 初代 Xbox の大型コントローラーに、四方向に盛り上がった方向パッド、傾けられる2本のスティック、トリガーと分離できるコードを描きました。2つの差し込み口には、どちらも初代のメモリーユニットを取り付けられます。

- Drew the black Wii U console, the vertical stands, the power supply and the clock battery drawer. The front flap covers the SD card and two USB ports. The drive takes Wii U and Wii discs. The open drawer and the SD card outline need review. / 黒い Wii U 本体、縦置きスタンド、電源アダプター、時計用電池の引き出しを描きました。前面のふたの内側に SD カードと USB 端子が2つあります。Wii U と Wii のディスクを入れられます。開いた引き出しと SD カードの輪郭は確認待ちです。

- Drew the Wii U GamePad with its touch screen, stylus, removable battery, charging cradle and play stand. The rear bar and trigger seats need review. / Wii U GamePad のタッチ画面、タッチペン、取り外せる電池、充電スタンドとプレイスタンドを描きました。背面のバーとボタンの取り付け部分は確認待ちです。

- Drew the black Wii U Pro Controller with two upper sticks, a removable battery and cover, and a separate two-metre charging lead. The trigger lettering needs a check. / 黒い Wii U PRO コントローラーに、上側の2本のスティック、取り外せる電池とふた、別体の2メートルの充電ケーブルを描きました。背面ボタンの文字は確認待ちです。

- The Vectrex stick now pivots at its base in all four directions. The controller has rounded corners, a deeper rim and blue-grey bands. Both drawings show the numbered buttons and the coiled lead. The sleeve still appears detached in the rear notch. / Vectrex のスティックは根元を軸に4方向に傾きます。コントローラーの角を丸め、縁を深くし、帯を青みがかった灰色にしました。2種類の線画にボタンの番号とコイル状のコードを描きました。背面の切り欠きでは、コードの根元が本体から離れて見えます。

- Added the Vectrex controller with a tilting metal stick, four numbered buttons and a coiled lead that fits either socket. / Vectrex のコントローラーに、傾けられる金属製のスティック、番号付きのボタン4つと、どちらの端子にもつなげるコイル状のコードを描きました。

- Drew the 1982 GCE Vectrex with a curved screen, a folding controller bay and a side slot for the cartridge. The lines around the screen need correction. / 1982年の GCE Vectrex に、曲面の画面、折りたたみ式のコントローラー収納部と側面のカートリッジ差し込み口を描きました。画面周りの線は修正が必要です。

- Rounded the DualShock 4 stick housings, joined the grip seams and recessed the Micro-USB socket. The stems now pivot with the caps. The edges under the triggers and the screw seats still need a check. / DualShock 4 のスティックの付け根を丸くし、グリップの継ぎ目を側面までつなげ、Micro-USB 端子を奥に収めました。スティックは軸ごと傾きます。トリガーの下の縁とねじの座面は確認待ちです。

- Drew the 2007 DualShock 3 with two tilting sticks, four status lights and a separate Mini-USB charging cable. The controller awaits a check of the left grip seam. / 2007年の DualShock 3 に、傾けられる2本のスティック、4個の表示灯、別体の Mini-USB 充電ケーブルを描きました。コントローラーの左グリップの継ぎ目は確認待ちです。

- Added the 2013 DualShock 4 with a pressable touchpad, a blue light bar on the far edge, twelve speaker holes and two sticks that tilt and click. The separate Micro-USB charging cable fits the controller. / 2013年の DualShock 4 に、押し込めるタッチパッド、奥側の青いライトバー、12個のスピーカー穴、傾けたり押し込んだりできる2本のスティックを描きました。別体の Micro-USB 充電ケーブルをコントローラーに接続できます。

- Rounded the Xbox 360 controller’s direction pad and extended the grey trim around the grips. Both sticks now pivot at the base. Press the AA holder’s catch before lifting it out. / Xbox 360 コントローラーの十字ボタンに丸みをつけ、グリップの先まで灰色の縁を延ばしました。左右のスティックは根元から傾きます。単3電池ホルダーは留め具を押してから取り外せます。

- Rounded the original Xbox 360’s faceplate and added two inward-opening memory covers. The hard drive clicks into a recessed socket, and the disc’s print moves with its tray. / 初代 Xbox 360 の前面パネルに丸みをつけ、内側に開くメモリースロットのふたを2枚追加しました。ハードディスクは奥まった端子に差し込めます。ディスクの文字はトレイと一緒に動きます。

- Added the original white Xbox 360 with a removable 20 GB hard drive, an inward-opening USB flap and a sliding disc tray. A DVD, CD or CD-R moves with the tray. / 初代の白い Xbox 360 を追加しました。20 GB のハードディスクは取り外せます。USB 端子のふたは内側に開き、DVD、CD、CD-R を載せたトレイは手前に引き出せます。

- Added the white Xbox 360 wireless controller and its AA battery holder. The sticks tilt and click, the triggers move and the holder tips out to expose the contacts. / 白い Xbox 360 ワイヤレス コントローラーと単3電池ホルダーを追加しました。スティックは傾けたり押し込んだりでき、トリガーも動きます。ホルダーを傾けて外すと端子が見えます。

- The Wii Remote now has a recessed extension socket, a sliding strap adjuster and a rounded battery door that still opens after refitting. The strap passes through the plug’s hook and both release tabs move independently. / Wii リモコンの拡張端子にくぼみを設け、ストラップの留め具を動かせるようにしました。丸みのある電池ぶたは取り付け直した後も開きます。ストラップのひもはプラグのフックを通り、左右のつまみは別々に押せます。

- Both drawings show the full leads of the Wii Classic Controller and Nunchuk. The Classic Controller has recessed ZL and ZR buttons and two rear catches that retract with the centre release. Its buttons work independently of the Wii Remote’s. / 2種類の線画に Wii クラシックコントローラと Wii ヌンチャクのコード全体を描きました。クラシックコントローラのZLとZRはくぼみに収まり、中央のボタンを押すと背面の留め具が2つとも引っ込みます。Wii リモコンとは別々にボタンを押せます。

- Added the 2006 Wii Classic Controller with two low sticks, curved shoulder buttons and two rear clip slots. Either wired pad fits the Wii Remote’s extension socket. / 2006年の Wii クラシックコントローラを追加しました。背の低いスティックが2本あり、肩ボタンは曲線に沿って並びます。背面には留め具用の溝が2つあります。どちらの有線コントローラーも Wii リモコンの拡張端子に接続できます。

- The Wii Nunchuk fits the Wii Remote with a 90 cm lead. Its separate drawing needs a rounder nose. / Wii ヌンチャクは90 cmのコードで Wii リモコンにつなげます。単体の図は先端の角にさらに丸みをつける必要があります。

- Added the white Wii Remote with a clear A button, an underside trigger, a removable battery door and a wrist strap. The extension socket is at the foot. / 白い Wii リモコンを追加しました。透明なAボタン、裏側のトリガー、取り外せる電池ぶたとストラップを描きました。下端に拡張端子があります。

- Drew the first Switch Pro Controller with offset sticks, curved shoulders, removable grips and a battery under the rear cover. The grip seams and open cover need further work. / 初代 Switch Pro コントローラーに、左右で位置の異なるスティック、曲線に沿った肩ボタン、取り外せるグリップと背面カバーの下の電池を描きました。グリップの継ぎ目と開いたカバーは修正が必要です。

- Redrew the 2002 Power Mac G4 with two mirrored drive doors, four recessed air intakes and a folding side panel. Each optical tray slides out separately. / 2002年の Power Mac G4 を描き直しました。鏡面仕上げのドライブカバーが2枚あり、前面の下部に4つの吸気口があります。側面のパネルは手前に倒せます。光学ドライブのトレイはそれぞれ引き出せます。

- Redrew the Quicksilver Power Mac G4 with curved drive covers, a recessed speaker and a hinged side panel. The upper cover folds down as the optical tray slides out. / Quicksilver の Power Mac G4 を描き直しました。丸みのあるドライブカバー、奥まったスピーカー、開閉式の側面パネルを描きました。光学ドライブのトレイを引き出すと、上のカバーが手前に倒れます。

- Redrew the graphite Power Mac G4 with clear grips, a ribbed DVD tray and a Zip drive. The folding side carries the board and its VGA and DVI card. / グラファイト色の Power Mac G4 を描き直しました。透明な取っ手、細い溝のあるDVDトレイ、Zipドライブを描きました。右側のパネルを倒すと、基板とVGA・DVI端子を備えたカードも一緒に動きます。

- Redrew the blue and white Power Macintosh G3 with four open grips, a ribbed front and a sliding CD tray. The right panel folds down with the logic board and card brackets. / 青と白の Power Macintosh G3 を描き直しました。四隅に穴の開いた取っ手があり、前面には細い溝が並びます。CDトレイは手前に引き出せます。右側のパネルを倒すと、基板と拡張カードの取り付け金具も一緒に動きます。

- Redrew the Twentieth Anniversary Macintosh with removable speaker grilles, a curved stand, front controls and a drop-down CD door. A disc fits the spindle, a floppy slides in from the right, and the bass unit connects by cable. The bass unit needs a deeper recess underneath. / Twentieth Anniversary Macintosh に取り外せるスピーカーグリル、曲線を描くスタンド、前面のボタンと下に開くCDドアを描きました。CDは軸に取り付け、フロッピーディスクは右から差し込みます。低音用スピーカーはケーブルでつなぎます。底面のくぼみはさらに深くする必要があります。

- Redrew AirPods Max with domed cups, removable cushions, sliding stems and a wide mesh headband. The 2020 and 2024 models have their own charging ports. The reattached cushion needs a clearer opening in the drawings. / AirPods Max に丸みのあるイヤーカップ、取り外せるクッション、伸縮する支柱と幅広のメッシュ製ヘッドバンドを描きました。2020年版と2024年版では充電端子が異なります。クッションを取り付け直したときの線画は、内側の輪郭の修正が必要です。

- Redrew the first Vision Pro with curved glass, two lenses, pressable controls and a removable Solo Knit Band, light seal and cushion. The battery and cable fit beside the headset. The loose seal needs a clearer outline. / 初代 Vision Pro に曲面ガラス、2枚のレンズ、押せるボタンと取り外せるバンド、遮光パーツ、クッションを描きました。バッテリーとケーブルは本体の横に置けます。遮光パーツ単体の線画は輪郭の修正が必要です。

- Corrected the Nokia 3310’s side vents, rear contacts and keypad. The back cover slides up before lifting away, and the battery lifts from the foot once the cover is clear. Both drawings show the catch and tabs inside the loose cover. / Nokia 3310 の側面のスリット、背面の端子、キーの形を修正しました。背面カバーは上にスライドしてから外れます。カバーを外すと、電池を本体の下端側から持ち上げられます。2種類の線画にも、取り外したカバーの内側の留め具と爪を描きました。

- Redrew the 2000 Nokia 3310 with a blue shell, a monochrome display and four curved rows of keys. The scroll key rocks at both ends. The front cover, back cover and battery fit the phone and can be shown separately. / 2000年発売の Nokia 3310 を描き直しました。青い本体にモノクロ液晶と、弧を描く4列のキーを備えています。スクロールキーは両端を押し分けられます。前面カバー、背面カバー、電池は本体に取り付けた状態でも、個別にも表示できます。

- Redrew the early Curta Type I with eight sliding pins, two knurled grips and separate result and turn counters. The carriage lifts and turns, the crank rises for subtraction and the clearing ring folds in. / 初期の Curta Type I を描き直しました。8本のピンが上下に動き、上下の握りには細かい凹凸があります。計算結果と回転数は別々に表示します。上部の回転台は持ち上げて回せます。引き算ではハンドルを引き上げます。計数器をゼロに戻すリングは折りたためます。

- Fixed the Switch Lite so its two card covers open independently. The white triggers now have continuous faces and the shoulder buttons follow the corners when pressed. / Switch Lite の2つのカードのふたを別々に開けられるようにしました。白いトリガーの表面を滑らかにし、肩のボタンは押しても本体の角に沿うようにしました。

- Opened the microSD slot under the original Switch stand. A card slides in with its label facing out. Both bare rails now show five screws and two catches each. / 初代 Switch のスタンドの下に microSD カードの差し込み口を設けました。カードはラベルを外側に向けて差し込みます。コントローラーを外すと、左右のレールにそれぞれ5本のねじと2つの留め具が見えます。

- Rounded the Joy-Con corners, tapered the rear grips and added the inner rails to both line drawings. The shoulder buttons now keep their curves when pressed. / Joy-Con の角を丸め、背面のグリップをなだらかにし、2種類の線画に内側のレールを描きました。肩のボタンは押しても曲線を保ちます。

- Added the 2019 Nintendo Switch Lite in turquoise with a cross pad, fixed controls and separate covers for the game card and microSD card. / 2019年版の Nintendo Switch Lite をターコイズで追加しました。十字ボタンと本体一体型の操作部があり、ゲームカードと microSD カードの差し込み口にはそれぞれふたが付いています。

- Added the 2017 Joy-Con pair, the two individual controllers and the standard grip. The sticks tilt and click, and both controllers slide into the grip or the console. / 2017年版の Joy-Con の左右セット、左右それぞれのコントローラー、標準のグリップを追加しました。スティックは傾けたり押し込んだりできます。左右のコントローラーはグリップや本体のレールに沿って取り付けられます。

- Redrew the original Game Boy Advance with curved grips, a recessed landscape screen, pressable controls and a removable battery door. A cartridge fits the rear guides with its label facing out. / 初代ゲームボーイアドバンスを描き直しました。丸みのあるグリップ、奥まった横長の画面、押せるボタンと取り外せる電池ぶたを描きました。カートリッジはラベルを外側に向けて背面の溝に差し込みます。

- Redrew the 2017 Nintendo Switch with a wide LCD bezel, removable neon blue and red Joy-Con controllers and a narrow rear stand. Open the card flap to see the slot or insert a game card. The sticks tilt and click. / 2017年版の Nintendo Switch を描き直しました。液晶画面の太い縁、取り外せるネオンブルーとネオンレッドの Joy-Con、背面の細いスタンドを再現しました。カードのふたを開けると差し込み口が見え、ゲームカードを入れられます。スティックは傾けたり押し込んだりできます。

- Added The Spectrum (2024) with 40 rubber keys, a row of four USB-A sockets, HDMI and USB-C power. Its rear buttons respond to `home` and `power` in `pressed`. / The Spectrum（2024年版）を追加しました。ゴム製のキーが40個あり、背面にはUSB-A端子が4つ、HDMI端子と電源用のUSB-C端子が1つずつ並んでいます。`pressed` で `home` と `power` を指定すると、背面のボタンを押せます。

- Also drawn for the first time, from photographs: the Commodore 64 Ultimate, the Commodore 64C, the Commodore 64C Ultimate, the Commodore VIC-20, the Commodore 128, the Commodore SX-64 with its keyboard, which is also an object of its own, the Amiga 1200, the Amiga 600, the Amiga CD32, THEA1200, THEC64. / 写真をもとに新しく描いた機器：Commodore 64 Ultimate、Commodore 64C、Commodore 64C Ultimate、Commodore VIC-20、Commodore 128、Commodore SX-64（キーボードは単体でも表示できます）、Amiga 1200、Amiga 600、Amiga CD32、THEA1200、THEC64。
- The Commodore PET 2001 is drawn for the first time, from photographs: the white case of bent metal on its dark pan, with sides that lean in; the screen's housing, a trapezoid on its foot, with its cream frame, its slate-blue surround and the tube that bulges; the plain blue band; the tape deck with its lid, its window and its five keys; the two fields of small square keys in their colours; and on the back the slots of the housing, the edge connectors, the fuse and the switch. Its feet are an estimate, and its mains lead is not drawn. / Commodore PET 2001 を写真から新しく描きました。白い金属のケースは側面が内側に傾き、暗い色の底板にのっています。モニター部分は台座にのった台形で、クリーム色の枠と灰色がかった青の縁があり、ブラウン管はふくらんでいます。ほかに、無地の青い帯、ふたと窓と5つのキーがあるカセットデッキ、色分けされた小さな四角いキーの2つのまとまり、背面の細長い通気口、端子、ヒューズ、スイッチを再現しています。底面の足は推定で、電源ケーブルは描いていません。
- A `loft` piece with `faces` shows each flat side between two of its rings as a face of its own in the drawing: for a case of bent metal whose flat sides lean. / 部品 `loft` に `faces` を指定すると、線画では、輪と輪の間の平らな側面を1面ずつ分けて描きます。金属板を曲げて作った、側面が平らに傾いたケース向けです。
- The Amiga 1000 is drawn for the first time, from photographs, with its keyboard and its mouse as objects of their own (`amiga-1000-keyboard`, `amiga-1000-mouse`). The case stands on two walls with the room for the keyboard between them; its front has the disk drive with its slot, the hollow for a finger and the eject key, and two blank plates; at the back are the sockets in a row and the grille of the power supply. The keyboard has its 89 keys, the long tray behind them, its underside and its wound cord; the mouse has its two keys in their hollow, its cord with the ribbed sleeve and the bead, and its plug. The case has the places `keyboard`, `garage` (the keyboard pushed under the case) and `mouse`; every key of the keyboard, both keys of the mouse and the eject key go down with `pressed`; and `wire="none"` shows them without cords. The length of the keyboard's cord, the height of the room under the case and how far the mouse's keys and the eject key go down are estimates. The undersides of the case and of the mouse are plain: no photograph of them was found. / Amiga 1000 を写真から新しく描きました。キーボードとマウスは、それぞれ単体でも表示できます（`amiga-1000-keyboard`、`amiga-1000-mouse`）。本体は左右2枚の側板に支えられて立っていて、その間がキーボードをしまう場所です。前面にはフロッピーディスクドライブの差し込み口、指を入れるくぼみ、イジェクトボタン、無地のプレート2枚があり、背面には端子の列と電源部の通気口があります。キーボードは、89個のキー、その奥の細長いトレー、底面、くるくる巻いたケーブルを再現しています。マウスは、くぼみに並んだ2つのボタン、付け根に筋の入ったカバーがあり途中に丸いふくらみがあるケーブル、プラグを再現しています。本体には `keyboard`、`garage`（キーボードを本体の下にしまった状態）、`mouse` の3つの場所があります。`pressed` でキーボードのすべてのキー、マウスの2つのボタン、イジェクトボタンが沈みます。`wire="none"` でケーブルなしにできます。キーボードのケーブルの長さ、本体の下のすき間の高さ、マウスのボタンとイジェクトボタンが沈む深さは推定です。本体とマウスの底面は、写真が見つからなかったため、細部を描いていません。
- The first PlayStation controller (SCPH-1010) is drawn, as an object of its own (`playstation-controller`): two round lobes joined by a lower middle part, a grip under each, four separate direction keys, four round keys with their plain shapes (triangle, circle, cross, square) and two shoulder keys behind each lobe. It has no sticks. It lies on its grips with its face leaning up towards the player. Its whole cord lies behind it in a coil and ends in its flat plug with three windows, and `wire="none"` shows it without. Every key goes down with `pressed`: `up`, `down`, `left`, `right`, `triangle`, `circle`, `cross`, `square`, `l1`, `l2`, `r1`, `r2`, `start`, `select`. It goes into the PlayStation (SCPH-1000), which has two new places, `controller-1` and `controller-2`. The length of the cord (1200 mm) is an estimate: nobody states it, and people who own one say from 0.9 to 2 m. How far its keys go down and the sizes of its plug are estimates too. Its underside is plain (no free photograph of it was found), and the maker's name and mark are left off. / 初代 PlayStation のコントローラー（SCPH-1010）を、単体の機器 `playstation-controller` として描きました。左右の丸い部分を一段低い中央部分がつなぎ、それぞれの下にグリップがあります。方向キーは4つに分かれています。丸いボタン4つには△・○・×・□の印があり、奥の左右にはボタンが2つずつ（L1・L2・R1・R2）あります。スティックはありません。置くとグリップが支えになり、操作面は手前側が少し高くなります。ケーブルは全体を描いていて、コントローラーの後ろで巻いてあり、先端には窓が3つ並んだ平たいプラグが付いています。`wire="none"` でケーブルなしにできます。`pressed` で、すべてのキーとボタンが沈みます。使える名前は `up`、`down`、`left`、`right`、`triangle`、`circle`、`cross`、`square`、`l1`、`l2`、`r1`、`r2`、`start`、`select` です。PlayStation（SCPH-1000）には新しい場所 `controller-1` と `controller-2` ができ、そこにプラグを差し込めます。ケーブルの長さ（1200 mm）は推定です。公表された数字はなく、実機を持っている人の話では0.9 mから2 mまで幅があります。キーが沈む深さとプラグの大きさも推定です。自由に使える写真が見つからなかったため、裏側の細部は描いていません。メーカー名とマークも描いていません。
- The DualShock (SCPH-1200) is drawn, as an object of its own (`dualshock`): the face of the first PlayStation controller on longer grips, with two round housings in front of the middle part, a stick on each, and between them the key that turns the sticks on and its lamp. Its cord is 1980 mm long (the Victoria and Albert Museum's record) and carries a bead near its plug; `wire="none"` shows it without. `pressed` takes the fourteen names of the first controller and three more: `l3` and `r3` push a stick down, and `analog` the key between them. The sticks go down but do not lean. It goes into `controller-1` or `controller-2` of the PlayStation (SCPH-1000). Its size is the Computer History Museum's (6 × 3¾ × 2¼ in). The thickness of the cord, where the bead sits, how far the keys and sticks go down and the shape under the face are estimates. Its underside is plain, and the maker's name and mark are left off. Its line drawing looks from higher up than other things of its height, so that the face shows. / DualShock（SCPH-1200）を、単体の機器 `dualshock` として描きました。操作面は初代のコントローラーと同じで、グリップが長くなっています。中央部分の手前には丸い台座が2つあり、それぞれにスティックが付いています。その間には、スティックのオン・オフを切り替えるボタンとランプがあります。ケーブルの長さは1980 mm（ヴィクトリア＆アルバート博物館の記録）で、プラグの近くに筒形のふくらみがあります。`wire="none"` でケーブルなしにできます。`pressed` で使える名前は、初代のコントローラーの14個に加えて3つあります。`l3` と `r3` はスティックを押し込み、`analog` はその間のボタンを押します。スティックは沈みますが、傾きません。PlayStation（SCPH-1000）の `controller-1` と `controller-2` のどちらにも差し込めます。大きさはコンピュータ歴史博物館の記録（6 × 3¾ × 2¼ インチ）によります。ケーブルの太さ、ふくらみの位置、キーとスティックが沈む深さ、操作面より下の形は推定です。裏側の細部は描いておらず、メーカー名とマークも省いています。線画は、操作面が見えるように、高さが同じくらいのほかの機器よりも高い視点から描いています。
- The GameCube controller is drawn, as an object of its own (`nintendo-gamecube-controller`), in indigo: the large green key with the red one and the two grey bean-shaped ones round it, the grey stick and the yellow stick in their eight-sided openings, the direction pad, the two drums in front of the grips, the two deep triggers and the blue key on the right shoulder. Its outline follows a public domain photograph. Its cord is 2000 mm long (the thickness is an estimate) and ends in its round plug; `wire="none"` shows it without. Every key has a name for `pressed`, and both sticks lean: `stick-left`, `c-up`. Its underside is one smooth body with the two drums joined to it and six screw holes, and the triggers have their hollow and their flared lip. / ゲームキューブのコントローラーを、単体の機器（`nintendo-gamecube-controller`）として描きました。色はバイオレットです。大きな緑のボタンと、そのまわりの赤いボタン、豆の形をした灰色のボタン2つ、八角形の穴に入った灰色のスティックと黄色のスティック、十字ボタン、グリップの手前にある2つの丸い台、深く押し込める2つのトリガー、右肩の青いボタンがあります。輪郭は、著作権が切れた写真をなぞりました。ケーブルは2000 mm（太さは推定）で、先に丸いプラグが付いています。`wire="none"` でケーブルなしになります。どのボタンにも `pressed` 用の名前があり、スティックは2本とも傾きます（`stick-left`、`c-up` など）。裏側はなめらかなひとつの形で、2つの丸い台がつながり、ねじ穴が6つあります。トリガーにはくぼみと、広がった縁があります。
- The Dreamcast is drawn from photographs, in place of the plain box it was: the white case with its bowed front and the top that falls towards it, the round lid with its tail, the groove round it and the low dome over the disc, the lamp's three-cornered window, the two round keys in their hollows, the grey plate with the four sockets, the slits and the modem on the right side, and on the back the fold of the lid's tail over the middle, the band with the socket for the power cord, the slits and the two other sockets. The lid opens (`open="lid"`, about 60 degrees, an estimate) on a closed well with the tray, the drive's black plate, the hub and the lens; a GD-ROM lies on the hub in the place `disc`. A controller goes into each of `controller-1` to `controller-4`, and `power` and `open` have names for `pressed`. No photograph of the underside was found: it is flat, and its four feet are an estimate. No name or mark is drawn on any side. / ドリームキャストを、ただの箱から、写真をもとにした形に描き直しました。前がふくらんだ白い本体と、前へ向かって下がる上面、後ろへのびる部分が付いた丸いふたと、そのまわりのみぞ、ディスクの上の低いふくらみ、ランプの三角の窓、くぼみに入った2つの丸いボタン、4つの差し込み口がある灰色の板、右側面のすき間とモデム、背面のまんなかにかかるふたの折り返し、電源コードの差し込み口がある帯、すき間、ほかの2つの差し込み口があります。ふたは開きます（`open="lid"`、約60度、推定）。中は閉じたくぼみで、皿、ドライブの黒い板、軸、レンズがあります。GD-ROM は `disc` の場所で軸の上に置けます。コントローラーは `controller-1` から `controller-4` に差し込めます。`power` と `open` には `pressed` 用の名前があります。裏側の写真は見つからなかったので、裏は平らで、4つの足は推定です。名前やマークはどの面にも描いていません。
- The Dreamcast controller is drawn, as an object of its own (`dreamcast-controller`): the round body with its two wings and its two grips, the raised part with the window, the stick in its cone, the direction pad, the four coloured keys with their letters, the three-cornered start key, the two triggers under the wings, and at the far end the bay with its two slots. Its outline is a few smooth curves fitted to a public domain photograph, and the seam between its two shells is a line in the drawings. A Visual Memory Unit goes into `memory-unit-1` or `memory-unit-2`, plug first and without its cap; in the upper slot its screen shows through the window. Its cord leaves at the player's end, as on the real one, and is 2000 mm long (an estimate, like its thickness); `wire="none"` shows it without. Every key has a name for `pressed`: the triggers turn about their upper edge into the hollows behind them, and the stick and the direction pad lean. The underside is one plain shape, because no photograph of it was found. / ドリームキャストのコントローラーを、単体の機器（`dreamcast-controller`）として描きました。丸い本体と左右の羽根と2本のグリップ、窓のある一段高い部分、台に立つスティック、十字ボタン、文字の入った4色のボタン、三角のスタートボタン、羽根の下の2つのトリガー、奥の端にある2段の差し込み口があります。輪郭は、著作権が切れた写真に合わせた、なめらかな数本の曲線です。上下の殻の合わせ目は、線画では1本の線になります。ビジュアルメモリは、キャップを外して `memory-unit-1` か `memory-unit-2` に差し込めます。上の段に入れると、画面が窓から見えます。ケーブルは本物と同じく手前の端から出ていて、長さは2000 mm です（長さも太さも推定）。`wire="none"` でケーブルなしになります。どのボタンにも `pressed` 用の名前があります。トリガーは上のふちを軸にして後ろのくぼみへ回り、スティックと十字ボタンは傾きます。裏側は写真が見つからなかったので、なめらかなひとつの形です。
- The PlayStation 5's wireless controller is drawn, as an object of its own (`dualsense`): the white shells of its two wings lying over the dark middle part, the touch pad with a strip of light at each side, the two sticks, the four keys of the direction pad, the four round keys with their plain shapes, the two small keys beside the touch pad, the plain key in the middle and the key that mutes the microphone, and at the far edge the USB-C socket and the two shoulder keys, which wrap over its corners, with the two triggers under them in hollows of the underside, curving back with the body. It has no cord, because the real one has none. Every key has a name for `pressed` (`touchpad`, `create`, `options`, `home`, `mute`, `l1`, `l2`, `l3` and the rest): the triggers turn about their upper edge, and the sticks go down. It is 160 mm across, 106 mm long and 66 mm through, as its maker states, and lies on its triggers and its grips. The places on it are measured on photographs and its curves are our own; the heights, the underside, the rounding of the shoulder keys and the triggers and how far it leans are estimates. / プレイステーション5のワイヤレスコントローラーを、単体の機器（`dualsense`）として描きました。暗い中央部分の上に重なる左右の白い殻、両わきに光の帯があるタッチパッド、2本のスティック、方向キーの4つのボタン、しるしの入った4つの丸いボタン、タッチパッドの横の小さな2つのボタン、中央の無地のボタン、マイクを切るボタン、奥のふちにある USB-C の差し込み口と、その両側の角を包む2つの肩ボタンがあります。肩ボタンの下には、裏側のくぼみに入った2つのトリガーがあり、本体に沿って後ろへ曲がっています。本物にケーブルがないので、ケーブルはありません。どのボタンにも `pressed` 用の名前があります（`touchpad`、`create`、`options`、`home`、`mute`、`l1`、`l2`、`l3` など）。トリガーは上のふちを軸にして回り、スティックは下に沈みます。大きさはメーカーの公表どおり、幅160 mm、奥行き106 mm、厚さ66 mm で、トリガーとグリップで机に置いた姿です。ボタンなどの位置は写真で測り、曲線は自分たちで引きました。高さ、裏側、肩ボタンとトリガーの丸み、傾きは推定です。
- The Nintendo GameCube is drawn again, from photographs: the cube on its base, the grey plate on the front with the four controller sockets and the two memory card slots behind their flaps, the grilles on both sides, the three round keys on top, the black handle behind, the sockets and slits on the back, and four feet. Its lid opens (`open`) and shows the drive's round black plate, the hub and the lens. It has the places `controller-1` to `controller-4` and `disc` (the small game disc), and `power`, `reset` and `open` can be pressed. Under the lid is a deep well with the drive's plate at its bottom, and the lid has its rim and its clamp. The underside has its doors, round hollows and feet, and the back its frame. It also has the places `memory-card-1` and `memory-card-2` for the GameCube memory card. / ニンテンドー ゲームキューブを、写真をもとに描き直しました。土台にのった四角い本体、前面の灰色のパネル（コントローラーの差し込み口4つと、ふた付きのメモリーカードの差し込み口2つ）、両側の通気口、上面の丸いボタン3つ、後ろの黒い取っ手、背面の端子と通気用のすき間、4つの足があります。ふたは開きます（`open`）。中には、ドライブの丸い黒い板、ディスクをのせる軸、レンズが見えます。置き場所は `controller-1` から `controller-4` と `disc`（小さいゲームディスク）です。`power`、`reset`、`open` のボタンは押せます。ふたの下は深いくぼみで、底にドライブの板があります。ふたには縁と、ディスクを押さえる部品があります。裏側には、ふた、丸いくぼみ、足があり、背面には枠があります。メモリーカードの置き場所 `memory-card-1` と `memory-card-2` もあります。
- A cord can be wound like a telephone's: a `cable` piece with `curls` is drawn as a helix with a straight piece at each end (`curled` in `src/build/wire.ts`), and as a zigzag in the line drawing. A place with `tucked` has the cord of its object painted under the device, for a cord that runs under or behind it. / 電話の受話器のコードのように、くるくる巻いたケーブルを描けるようになりました。`cable` に `curls` を指定すると、らせん状のケーブルになり、両端はまっすぐです（`src/build/wire.ts` の `curled`）。線画ではジグザグの線になります。場所に `tucked` を指定すると、そこに置いた機器のケーブルを本体より先に描くので、本体の下や後ろを通る部分は本体に隠れます。
- Game controllers are a new kind of device, with the types Game controller and Game accessory. The first is the Nintendo 64 controller: its three grips, the direction pad, the stick in its eight-sided gate, the coloured keys with the word, the letters and the arrows that say which is which, the shoulder keys, the trigger and the bay underneath, and its whole cord with its plug. / 新しい機器の種類として、ゲームコントローラーを加えました。種類は「ゲームコントローラー」と「ゲーム周辺機器」の2つです。最初の一つは NINTENDO64 のコントローラーで、3本のグリップ、十字キー、八角形の枠に入ったスティック、色つきのボタンと、どのボタンかを示す文字と矢印、L・Rボタン、裏側のZトリガーとパックを入れるくぼみを再現し、ケーブルも先端のプラグまで丸ごと描いています。
- A `pad` piece is a hand-held body drawn from above: any outline, and a height over and under every place that depends on how far in from the outline it is (`padGeometry`, `swell`, `reach` and `inset` in `src/build/shell.ts`). `src/build/controls.ts` has the parts controllers share: `roundButton`, `directionPad`, `thumbStick` and `cordEnd`. A `signs` piece draws the letter, the plain word or the arrow on a key as thin lines (`wordLines`, `arrowLines`, `buttonTop`), in the mesh and as one path in the drawing. / `pad` は手に持つ形の本体を表す部品で、上から見た輪郭をもとに描きます。輪郭の形は自由で、各場所の上面と下面の高さは、輪郭からどれだけ内側にあるかで決まります（`src/build/shell.ts` の `padGeometry`、`swell`、`reach`、`inset`）。`src/build/controls.ts` にはコントローラーに共通する部品（`roundButton`、`directionPad`、`thumbStick`、`cordEnd`）があります。`signs` は、ボタンの上の文字、短いことば、矢印を細い線で描く部品です（`wordLines`、`arrowLines`、`buttonTop`）。3Dモデルにも入り、線画では一つのパスにまとめます。
- A `plate` piece is an upright solid with any outline from above, and a mark with `deep` stands out of its face as a rib. / 部品 `plate` は、上から見た輪郭を自由に決められる、まっすぐ立ち上がった立体です。`deep` を指定したマークは、面から出っ張った細い筋（リブ）になります。
- Game controllers, each an object of its own with its cord and plug: the NES controller, the SNES controller, the two Famicom controllers, the Super Famicom controller. / ケーブルとプラグが付いた単体のゲームコントローラー：NES のコントローラー、SNES のコントローラー、ファミリーコンピュータのコントローラー I と II、スーパーファミコンのコントローラー。
- A wired controller has its whole cord, at its real length: it lies on the table in a loose coil and ends in its plug. The first is the Nintendo 64 controller, with 1880 mm of cord (an owner's own measurement; the thickness is an estimate) and its grey plug with the black nose. Its coil lies behind it and to its right, and it is looked at from above, as a flat controller is, with its wire and without it. The cord and the plug are a part of their own in the 3D model. For builders: `layWire` in `src/build/wire.ts`, the `wire` piece, a description's `trail` and `seen`, and the lengths with where they are from in `WIRES` (`src/moving.ts`). / ケーブル付きのコントローラーは、実際の長さのケーブルをプラグまで丸ごと描くようになりました。ケーブルは机の上でゆるく巻いてあり、先端にプラグが付いています。最初に対応したのは NINTENDO64 のコントローラーです。ケーブルの長さは1880 mm（実機を持っている人が測った値で、太さは推定です）で、プラグは灰色で先が黒です。巻いたケーブルはコントローラーの右後ろにあります。ケーブルの有無にかかわらず、平たいコントローラーと同じように、上から見た向きで表示します。3Dモデルでは、ケーブルとプラグは独立した部品です。機器を作る人向け：`src/build/wire.ts` の `layWire`、部品 `wire`、記述の `trail` と `seen`、長さとその出どころをまとめた `WIRES`（`src/moving.ts`）。
- A device can be shown with things in its places. The `with` attribute of `<hako-device>` names a place and the object in it, and `buildDevice(key, { with })` does the same in code. The first is the Super Nintendo Entertainment System, with the places `controller-1`, `controller-2` and `cartridge`: its controller lies in front of it with its plug in the socket and its whole cord between them, and a cartridge stands in the slot. The picture of such a state is made in the page when it is asked for: no file is added for it, and a device with nothing set is the same files as before. For builders: places and the points that go into them are data in `src/moving.ts` (`placesOf`, `plugOf`, `DeviceState`), `src/build/placing.ts` lays an object in its place, and the `cable` piece is the cord of a device made of solids. / 機器の決まった場所に、ほかの物を入れた状態で表示できるようになりました。`<hako-device>` の `with` 属性に、場所の名前と入れる物を指定します。コードでは `buildDevice(key, { with })` で同じことができます。最初に対応したのは Super Nintendo Entertainment System で、場所は `controller-1`、`controller-2`、`cartridge` の3つです。コントローラーは本体の手前に置かれ、プラグは端子に差さり、本体との間のケーブルも全部描かれます。カートリッジは差し込み口に差した状態で立ちます。この状態の表示は、指定されたときにページ上で作ります。配布するファイルは増えません。何も指定しなければ、これまでと同じファイルが使われます。機器を作る人向け：場所と、そこに入れる物の基準点は、`src/moving.ts` でデータとして定義します（`placesOf`、`plugOf`、`DeviceState`）。物を場所に置く処理は `src/build/placing.ts` にあります。立体を組み合わせて作る機器では、ケーブルは部品 `cable` で描きます。
- The SNES controller has its whole cord too: 2305 mm (an owner's own measurement; the thickness is an estimate), in a coil behind it with the plug beside the coil. / SNES のコントローラーも、ケーブル全体を描くようになりました。長さは2305 mm（実機を持っている人が測った値で、太さは推定です）で、コントローラーの後ろで巻いてあり、巻いた部分の横にプラグがあります。
- A wired device can be shown without its wire: `wire="none"` on `<hako-device>`, or `buildDevice(key, { wire: "none" })`, leaves out the cord and the plug and keeps the sleeve the cord leaves through, alone or beside its console. The demo has this choice for a device with a whole wire. / ケーブル付きの機器を、ケーブルなしで表示できるようになりました。`<hako-device>` に `wire="none"` を付けるか、`buildDevice(key, { wire: "none" })` を使うと、ケーブルとプラグを描かず、ケーブルの付け根だけを残します。単体でも、本体のそばに置いたときでも同じです。デモページでは、ケーブル全体を描いている機器でこの切り替えを選べます。
- What opens, opens. The `open` attribute of `<hako-device>` says how far, from 0 to 1, and `buildDevice(key, { open })` does the same in code. The first is the PlayStation (SCPH-1000): its round lid turns up about its back edge and shows the well with the drive's black plate, the hub and the lens in its slot, and a disc can lie on the hub (the place `disc`; for now a plain silver disc with its hole and clear ring). In the 3D view a press on the lid opens and shuts it, in a short movement that is left out for a reader who asks for less motion. The device is seen from the same side shut and open. A new event, `hako-move`, says what has started to move (a lid, something put in or taken out), with the kind of sound it makes. A device with nothing set is the same files as before. The angle the lid opens by (55 degrees) is an estimate from a photograph, and the underside of the lid is plain. / 実物で開く部分が、画面でも開くようになりました。`<hako-device>` の `open` 属性に、開き具合を0から1の数で指定します。コードでは `buildDevice(key, { open })` で同じことができます。最初に対応したのは PlayStation（SCPH-1000）です。丸いふたが後ろのふちを軸に上がり、中のくぼみ、ドライブの黒い板、ディスクをのせる軸、溝の中のレンズが見えます。軸にはディスクをのせられます（場所の名前は `disc`）。3Dビューでは、ふたを押すと開き、もう一度押すと閉じます。ふたは短い動きで開閉します。動きを減らす設定にしている場合は、動きを省いてすぐに切り替わります。機器を見る向きは、ふたが閉じていても開いていても同じです。新しいイベント `hako-move` は、動き始めたもの（ふた、入れた物、取り出した物）と、その音の種類を知らせます。何も指定しなければ、これまでと同じファイルが使われます。ふたの開く角度（55度）は写真をもとにした推定です。ふたの裏側には、細部を描いていません。
- What is pressed, goes down. The `pressed` attribute of `<hako-device>` names the keys and buttons that are held down (`pressed="shift, a"`), and `buildDevice(key, { pressed })` does the same in code. The first three are the Macintosh Keyboard, where every one of its 58 keys has a name, the Apple USB Mouse, whose one button is `left`, and the SNES controller: `a`, `b`, `x`, `y`, `l`, `r`, `start`, `select`, and `up`, `down`, `left` and `right`, which lean its cross towards that arm. In the 3D view a key is down for as long as the reader holds it with the pointer, and the Macintosh Keyboard's keys also go down with the reader's own keys while it is in view: typing A presses A. The movement is short, and a reader who asks for less motion gets the key in its new place at once. `hako-move` says `press` and `release` with the key's name and its kind of sound. The device is seen from the same side and framed the same way whatever is down, and a device with nothing set keeps the files it had. How far a key of the keyboard goes down (3.5 mm) and how far the mouse's button tips (1 mm) are estimates: nobody states them. / キーやボタンは、押すと沈むようになりました。`<hako-device>` の `pressed` 属性に、押した状態にするキーやボタンの名前を指定します（`pressed="shift, a"`）。コードでは `buildDevice(key, { pressed })` で同じことができます。最初に対応したのは次の3つです。58個のキーすべてに名前がある Macintosh Keyboard、ボタンが1つ（名前は `left`）の Apple USB Mouse、そして SNES のコントローラーです。コントローラーで使える名前は、`a`、`b`、`x`、`y`、`l`、`r`、`start`、`select` と、十字キーをその向きに傾ける `up`、`down`、`left`、`right` です。3Dビューでは、ポインターで押している間だけキーが沈みます。Macintosh Keyboard は、画面に表示されている間、手元のキーボードを打ってもキーが沈みます（Aを打つとAが沈みます）。動きは短いものです。動きを減らす設定にしている場合は、動きを省いて、キーの位置がすぐに切り替わります。`hako-move` は、`press` と `release` を、キーの名前と音の種類と一緒に知らせます。どのキーを押していても、機器を見る向きと画面上の大きさは変わりません。何も指定しなければ、これまでと同じファイルが使われます。キーボードのキーが沈む深さ（3.5 mm）と、マウスのボタンが沈む深さ（1 mm）は推定です。公表された数字はありません。
- What moves can make its own small sound. With the `sound` attribute on `<hako-device>`, a key going down and coming up, a mouse button, a controller button, a lid opening and shutting, and a thing going into a place or coming out each sound like themselves: a key clicks, a mouse button ticks, a controller button is soft and low, a lid is a low knock. The sounds are short takes made for this package, none of them a maker's own sound; no two are quite the same. The package is silent unless a page sets `sound`, the file that holds the sounds is fetched only then, and nothing sounds before the reader has pressed something on the page, or while a device only turns. On our own page a machine with keys or a lid can be pressed, and a Sound choice beside the others turns its sounds off; the choice is remembered from visit to visit. / 動くものが、小さな音を出せるようになりました。`<hako-device>` に `sound` 属性を付けると、キーを押したときと離したとき、マウスやコントローラーのボタンを押したとき、ふたを開け閉めしたとき、物を入れたり出したりしたときに、それぞれに合った音がします。キーはカチッ、マウスのボタンは短く高い音、コントローラーのボタンはやわらかく低い音、ふたは低くコトンという音です。どれもこのパッケージのために作った短い音で、メーカーの音は使っていません。毎回少しずつ違います。`sound` を指定しないページでは、音は出ません。音のファイルも、そのときにだけ読み込みます。ページを見ている人がどこかを押すまで、音は出ません。機器が回っているだけのときも出ません。デモページでは、キーやふたのある機器は、そのキーやふたを押して動かせます。ほかの切り替えと並んでいる「音」で、音をオフにすることもできます。この設定は、次に開いたときも保たれます。
- In the 3D view a device that is held in the hand (a phone, a tablet, a PDA, a pager, an e-reader, a handheld console, a controller, a calculator, a music player, a watch, a mouse) turns nearly right round, so that its underside can be seen; the light on the ground is hidden while the view is from below. A device that stands on a table turns as far as before. / 手に持って使う機器（電話、タブレット、PDA、ポケットベル、電子書籍リーダー、携帯ゲーム機、コントローラー、電卓、音楽プレーヤー、腕時計、マウス）は、3Dビューでほぼ真下まで回り込んで、裏側を見られるようになりました。下から見ている間は、床の光を表示しません。机に置く機器の回せる範囲は、これまでと同じです。
- Game cartridges are a new kind of device, with the type Game cartridge. The first eleven are the Super Famicom, Game Boy, Famicom, NES, SNES, Nintendo 64, Mega Drive, Master System, Game Gear, Atari 2600 and Game Boy Advance cartridges, each open at the foot with the gold contacts of its board inside, and each with a small picture of our own on its label: a crane over the sea, a frog on a leaf, a train on a bridge, a lighthouse at night, three balloons over the hills, a goldfish in its bowl, a windmill among tulips, a street at night, a teapot, cacti at sundown, a cat on a wall. They go into their consoles: the place `cartridge` of the Super Famicom, the Super Nintendo Entertainment System, the Nintendo 64, the Family Computer, the Game Boy, the Game Boy Pocket, the Game Boy Color, the Mega Drive, the Master System, the Game Gear, the Atari 2600, the Atari 7800 and the Game Boy Advance. / 新しい機器の種類として、ゲームカートリッジを加えました。最初の11種類は、スーパーファミコン、ゲームボーイ、ファミリーコンピュータ、NES、SNES、NINTENDO64、メガドライブ、マスターシステム、ゲームギア、Atari 2600、ゲームボーイアドバンスのカートリッジです。下側は開いていて、中の基板の金色の端子が見えます。ラベルには、それぞれオリジナルの小さな絵（海の上を飛ぶ鶴、葉の上のカエル、橋を渡る列車、夜の灯台、丘の上の3つの気球、鉢の中の金魚、チューリップ畑の風車、夜の町並み、ティーポット、夕暮れのサボテン、塀の上の猫）を描いています。本体に差し込んだ状態でも表示できます。対応する本体は、スーパーファミコン、Super Nintendo Entertainment System、NINTENDO64、ファミリーコンピュータ、ゲームボーイ、ゲームボーイポケット、ゲームボーイカラー、メガドライブ、マスターシステム、ゲームギア、Atari 2600、Atari 7800、ゲームボーイアドバンスです。場所の名前は、どれも `cartridge` です。
- Discs are a new kind of device, with the type Disc: the compact disc, the recordable CD, the 8 cm CD, the Video CD, the DVD, the HD DVD, the Blu-ray Disc, the LaserDisc, the GD-ROM and the discs of the GameCube and the Wii U. Each is a real ring with its hole and its clear hub, stands with its printed side to the front, and has its own back: silver, dark, blue or violet, with rays of colour where the light falls. `sticker` works on them as on a cartridge, and each has its own picture: an orange, a paper plane, a sunflower, an umbrella, a whale, a tortoise, a snowy peak, a sailing boat, kites, oak leaves, bees. The compact disc goes into the PlayStation. / 新しい機器の種類として、ディスクを加えました。CD、CD-R、8 cm CD、ビデオCD、DVD、HD DVD、ブルーレイディスク、レーザーディスク、GD-ROM、ゲームキューブとWii Uのディスクです。どれも実物と同じように中央に穴があり、そのまわりは透明です。印刷面を手前にして立っています。裏面は銀、黒っぽい色、青、紫と、種類によって色が違い、光の当たるところに虹色の筋が見えます。カートリッジと同じように `sticker` が使え、それぞれにオリジナルの絵（オレンジ、紙飛行機、ひまわり、傘、クジラ、カメ、雪山、ヨット、凧、カシの葉、ミツバチ）を描いています。CDは PlayStation に入れられます。
- Gramophone records are a new kind of device, with the type Record: the 12-inch LP, the 7-inch single with its large hole, and the 10-inch 78 rpm record, each with its grooves, the smooth bands between the pieces and a picture of our own on both labels: an owl on a branch, cherries, and a swan on a lake. The adapter for the large hole is an object of its own, and the single has a place for it (`with="adapter: record-adapter-45-rpm"`). / 新しい機器の種類として、レコードを加えました。12インチのLP、中央の穴が大きい7インチのシングル（ドーナツ盤）、10インチの78回転盤（SP盤）です。溝と、曲と曲の間の細い帯まで描いてあります。両面のラベルには独自の絵があり、それぞれ枝にとまるフクロウ、サクランボ、湖の白鳥です。大きな穴にはめるアダプターは単体でも表示でき、シングルに取り付けることもできます（`with="adapter: record-adapter-45-rpm"`）。
- Floppy disks are a new kind of device, with the type Floppy disk: the 3.5-inch disk with its metal shutter and its hub on the back, the 5.25-inch and the 8-inch disk in their black jackets, with the disk itself behind the windows, the yellow Famicom Disk Card, the Zip disk and the 3-inch Compact Floppy Disc. `sticker` works on them, and each has its own picture: a snail, a watering can, a bicycle, a sparrow, a rainbow and a ladybird. / 新しい機器の種類として、フロッピーディスクを加えました。金属のシャッターと裏面のハブが付いた3.5インチディスク、黒いジャケットの窓から中のディスクが見える5.25インチと8インチのディスク、黄色いファミコンのディスクカード、Zipディスク、3インチのコンパクトフロッピーディスクです。`sticker` で絵つき・無地・なしを選べます。絵はどれも独自のもので、カタツムリ、じょうろ、自転車、スズメ、虹、テントウムシです。
- Memory cards are a new kind of device, with the type Memory card: the cards of the PlayStation, the PlayStation 2 and the GameCube, the Dreamcast's Visual Memory Unit with its screen and its keys, and the SD, microSD, CompactFlash, SmartMedia and Memory Stick cards, with their contacts, notches and switches. `sticker` works on all but the Visual Memory Unit, and each has its own picture: a tent, washing on a line, a flower in a pot, a dandelion clock, a clover, an apple tree, a crab and paper lanterns. The cards go into the PlayStation and the PlayStation 2 (`with="memory-card-1: playstation-memory-card"`). The cap of the Visual Memory Unit comes off (`with="cap: none"`) and is an object of its own. / 新しい機器の種類として、メモリーカードを加えました。PlayStation、PlayStation 2、ゲームキューブのメモリーカード、画面とボタンの付いたドリームキャストのビジュアルメモリ、SDカード、microSDカード、コンパクトフラッシュ、スマートメディア、メモリースティックです。端子や切り欠き、スイッチも描いてあります。ビジュアルメモリ以外は `sticker` で絵つき・無地・なしを選べます。絵はどれも独自のもので、テント、物干し、鉢植えの花、タンポポの綿毛、クローバー、リンゴの木、カニ、ちょうちんです。PlayStation と PlayStation 2 は、カードを差した状態でも表示できます（`with="memory-card-1: playstation-memory-card"`）。ビジュアルメモリのキャップは外せます（`with="cap: none"`）。キャップだけを単体で表示することもできます。
- USB sticks and USB adapters are new kinds of device, with the types USB stick and USB adapter: a plain stick whose cap comes off (`with="cap: none"`) and is an object of its own, a stick with a metal cover that turns round its pin (`open`), a Wi-Fi stick with its aerial up, a Bluetooth adapter, the receiver of a wireless mouse, a network adapter, an adapter from USB-C to HDMI, a USB-C hub, a reader of memory cards and a software key for the parallel port. The short cables of three of them can be left out (`wire="none"`). The hub takes the SD and the microSD card and the reader the CompactFlash and the SD card (`with="sd-card: sd-card"`). The label of the software key shows a key and a keyhole. / USBメモリとUSBアダプターを新しい種類の機器として加えました。キャップを外せる普通のUSBメモリ（`with="cap: none"`、キャップは単体でも表示できます）、金属のカバーが軸で回るUSBメモリ（`open`）、アンテナを立てたUSB Wi-Fiアダプター、USB Bluetoothアダプター、ワイヤレスマウスの受信機、USB有線LANアダプター、USB-C - HDMI変換アダプター、USB-Cハブ、USBカードリーダー、プリンター用の端子に差すソフトウェアの鍵です。短いケーブルの付いた3種は、ケーブルなしでも表示できます（`wire="none"`）。ハブにはSDカードとmicroSDカード、カードリーダーにはコンパクトフラッシュとSDカードを差せます（`with="sd-card: sd-card"`）。ソフトウェアの鍵のラベルの絵は、鍵と鍵穴です。
- What slides, slides. `open` now also moves a part along a straight line: the plug of a USB stick that slides out of its case, and the metal shutters of the 3.5-inch floppy disk, the Zip disk and the MiniDisc, with the disk itself seen in the opening. In the 3D view a press on the part moves it. With nothing set, the disks are the same files as before. For builders: `slide` in `OPENINGS` (`src/moving.ts`) says how far a part goes, in millimetres. / まっすぐ滑る部品も動かせるようになりました。`open` で、USBメモリの端子がケースから出てきます。3.5インチのフロッピーディスク、Zipディスク、MiniDisc では金属のシャッターが開き、中のディスクが見えます。3Dビューでは、その部品を押すと動きます。何も指定しなければ、これまでのディスクは同じファイルのままです。開発者向け：動く距離は `OPENINGS`（`src/moving.ts`）の `slide` にミリメートルで書きます。
- Two discs in shells of their own: the MiniDisc in clear blue, whose picture is the moon over a calm sea, and the UMD of the PlayStation Portable in its white frame, whose picture is fireworks over a river. / ケースに入ったディスクを2つ加えました。透明な青いケースの MiniDisc（絵は静かな海の上の月）と、白い枠に入った PSP の UMD（絵は川の上の花火）です。
- Game cards are a new kind of device, with the type Game card: the HuCard of the PC Engine and the cards of the Nintendo DS, the Nintendo 3DS and the Nintendo Switch, with their contacts. The clear Game Boy Color cartridge, its board seen inside, joins the cartridges. `sticker` works on all five, and each has its own picture: beach huts, toadstools, a snowman, an ice lolly and a fire under pines. The HuCard goes into the PC Engine and the DS and 3DS cards into their consoles (`with="card: hucard"`), and the Game Boy Color cartridge into the three Game Boys (`with="cartridge: game-boy-color-cartridge"`). / ゲームカードを新しい種類の機器として加えました。PCエンジンの HuCARD と、ニンテンドーDS、ニンテンドー3DS、Nintendo Switch のカードで、端子も描いてあります。カートリッジには、中の基板が透けて見えるゲームボーイカラーのカートリッジを加えました。5つとも `sticker` で絵つき・無地・なしを選べます。絵はどれも独自のもので、浜辺の小屋、キノコ、雪だるま、アイスキャンディー、松林のたき火です。HuCARD は PCエンジンに、DS と 3DS のカードはそれぞれの本体に入り（`with="card: hucard"`）、ゲームボーイカラーのカートリッジは3種類のゲームボーイに入ります（`with="cartridge: game-boy-color-cartridge"`）。
- Twelve more game cartridges and one card, standing with their open foot and the edge of the board in it: SG-1000, Neo Geo AES, Neo Geo Pocket, Virtual Boy, Atari 5200, Atari 7800, Atari Jaguar with its round handle, ColecoVision, Vectrex, Odyssey 2 with its loop, Channel F Videocart, Commodore 64, and the PlayStation Vita game card. Each has a picture of its own for `sticker`. The Atari 5200's stands in its console, the Atari 7800's in its own and the Commodore 64's lies in the back of the computer. / ゲームカートリッジ12種とカード1種を加えました：SG-1000、ネオジオ、ネオジオポケット、バーチャルボーイ、Atari 5200、Atari 7800、丸い持ち手の Atari Jaguar、コレコビジョン、Vectrex、輪の形の持ち手が付いた Odyssey 2、Channel F の Videocart、コモドール64、PlayStation Vita のゲームカード。下の端は開いていて、中の基板の端子が見えます。`sticker` の絵はそれぞれ違います。Atari 5200 と Atari 7800 は本体に差せて、コモドール64のカートリッジはコンピューターの後ろに差せます。
- Ten tapes in their cassettes, a new type: Compact Cassette, VHS, Betamax, Video8, MiniDV, DAT, Microcassette, Digital Compact Cassette, Elcaset and the 8-track cartridge. Their hubs and the tape show through the window, each has a picture of its own on its label, and the lids of the five video and digital tapes open (`open="lid: 1"`). / 新しい種類「カセットテープ」に 10 点: コンパクトカセット、VHS、ベータマックス、8ミリビデオ、MiniDV、DAT、マイクロカセット、デジタルコンパクトカセット、エルカセット、8トラック。窓からリールとテープが見え、ラベルの絵はすべてちがう。ビデオと DAT の 5 点はふたが開く（`open="lid: 1"`）。
- The Family Computer's own two controllers can be taken out of their bays: `with="controller-1: none"` leaves the bay empty and takes that controller's cord away too, and `with="controller-1: famicom-controller-1"` puts the separate controller there. `wire="none"` leaves out both cords. With nothing set the console is the same files as before. / ファミリーコンピュータの2つのコントローラーを、本体の左右から取り外して表示できるようになりました。`with="controller-1: none"` で、そのコントローラーとケーブルがなくなり、置き場所が空になります。`with="controller-1: famicom-controller-1"` で、単体のコントローラーをそこに置けます。`wire="none"` では両方のケーブルを省きます。何も指定しなければ、これまでと同じファイルのままです。
- The doors over the cartridge slots of four consoles open, with `open` as on the PlayStation: the Family Computer's red band folds back over the vents, the flap of the NES turns up, and the strips over the slots of the Super Famicom and the SNES go down into them. Under each is the real thing: a dark well with its connector, or the bay of the NES. A cartridge holds the door of its console open; on the NES (the new place `cartridge`) it lies in the bay with its label up, and the flap shuts over it. How far each door turns is an estimate. / 4機種で、カートリッジの差し込み口のふたが開くようになりました。使い方は PlayStation と同じ `open` です。ファミリーコンピュータの赤いふたは後ろへ倒れ、NES のふたは上に開き、スーパーファミコンと SNES のふたは差し込み口の中へ倒れます。ふたの下には、端子のある暗い差し込み口や、NES のカートリッジを入れる部分も描いてあります。カートリッジを差している間、本体のふたは開いたままです。NES には新しい場所 `cartridge` ができました。カートリッジはラベルを上にして寝かせた状態で入り、その上でふたが閉まります。ふたの開く角度は推定です。
- In a drawing, a thing in a place of a device and an open door are cut where a wall, a door or another part stands in front of them, worked out from the depth of the models. / 線画では、本体に入れた物や開いたふたのうち、手前の壁やふたなどに隠れる部分を描かないようになりました。どこが隠れるかは、3Dモデルの奥行きから計算しています。
- A label can be plain or left out. The `sticker` attribute of `<hako-device>` is `art` for the picture (the default), `plain` for an empty label, with a colour of your own if you like (`sticker="plain: #2f6fb0"`), and `none` for the bare recess under it; `buildDevice(key, { sticker })` does the same in code. An empty label takes your own words with `print`. The demo has this choice for a device with a label. / ラベルを無地にしたり、外したりできるようになりました。`<hako-device>` の `sticker` に `art` を指定すると絵つき（何も指定しないときと同じ）、`plain` で無地、`none` でラベルなしになり、ラベルの下の浅いくぼみが見えます。無地のラベルは `sticker="plain: #2f6fb0"` のように好きな色にでき、`print` で好きな文字も入れられます。コードでは `buildDevice(key, { sticker })` と書きます。デモページでも、ラベルのある機器でこの切り替えを選べます。

- Every export has a description and an example in the reference pages, and there are three new guides: how a model and a drawing are made, troubleshooting, and upgrading. / リファレンスのすべてのエクスポートに、説明と使用例を付けました。また、「一つの記述からモデルと線画ができるまで」「問題が起きたとき」「バージョンアップ」の三つのガイドを追加しました。

### Changed

- The ZX Spectrum 16K/48K and The Spectrum (2024) now show all four colour bands curving over the right edge in 3D and in both line drawings. Space and Enter sit inside the keyboard plate, and the rear corners follow the curve of the case. / ZX Spectrum 16K/48K と The Spectrum（2024年版）では、3D表示と2種類の線画のどちらでも、4色の帯が右端の丸みに沿って側面まで続きます。スペースキーとエンターキーはキーボードのパネル内に収まり、背面の角は本体の丸みに沿っています。
- Redrew the ZX Spectrum 16K/48K with a sloping keyboard, 40 pressable rubber keys, four diagonal colour bands and recessed rear sockets. Hold `shift` and `a` together with `pressed`. / ZX Spectrum 16K/48K を描き直しました。傾斜したキーボードに押せるゴム製のキーが40個あり、右下には斜めの4色の帯、背面には奥まった端子があります。`pressed` で `shift` と `a` を同時に押せます。

- The PSP-1000 now has a rounded shell, separate direction buttons, a low analogue disc and a row of seven keys. The rear UMD door opens over the spindle and lens. The battery cover and Memory Stick flap move independently. / PSP-1000 に、丸みのある本体、独立した方向ボタン、背の低いアナログパッドと一列に並ぶ7つのボタンを描きました。背面のUMDのふたを開けると軸とレンズが見えます。電池ぶたとメモリースティックのふたは別々に動きます。
- The first PlayStation Vita now has a glass front with two sticks, a rear touch panel between oval grips, and covers for the game card, accessory port and memory card. The game card fits under the top flap. / 初代 PlayStation Vita に、2本のスティックがあるガラスの前面、左右の楕円形のグリップに挟まれた背面のタッチパネル、ゲームカード、アクセサリー端子、メモリーカードのふたを描きました。ゲームカードは上端のふたの下に収まります。
- The original 60 GB PlayStation 3 has a glossy arched top, silver drive trim, four front USB ports and a stepped base. The card-reader flap opens, the hard drive cover slides out and the disc slot takes a Blu-ray disc. / 初代 PlayStation 3 の60 GBモデルに、光沢のある曲面の上部、ドライブの銀色の縁、前面の4つのUSB端子と段のある台を描きました。カードリーダーのふたは開き、ハードディスクのカバーは横にスライドします。ディスクの差し込み口にはブルーレイディスクが入ります。
- The original PlayStation 3 now shows all four USB openings below the front lip, flush touch controls and a rear mains switch that rocks about its centre. The reader takes CompactFlash, SD and Memory Stick cards. / 初代 PlayStation 3 の前面のひさしの下に、4つのUSB端子の開口部を描きました。タッチ式の操作部は平らで、背面の主電源スイッチは中央を軸に傾きます。カードリーダーにはコンパクトフラッシュ、SDカード、メモリースティックを差し込めます。
- The launch PlayStation 5 has swept side panels, a raised disc drive, intake fins and rear ports. The power and eject buttons move. A Blu-ray disc fits fully inside the drive, and the vertical base fits underneath. / 初代 PlayStation 5 に、反りのある左右のパネル、ふくらんだディスクドライブ、吸気口のフィンと背面の端子を描きました。電源ボタンと取り出しボタンが動きます。ブルーレイディスクはドライブにすっぽり収まり、縦置き用の台座を底に取り付けられます。
- The PlayStation 5 faceplates lift at the rear corners and slide down to reveal the fan and drive. Use `open` with `left` or `right`. The vertical stand has its own drawing and its screw lines up with the hole in the console. / PlayStation 5 の左右のパネルは、背面の角が浮いてから下にスライドし、ファンとドライブが見えます。`open` で `left` または `right` を指定します。縦置き用の台座を単体でも描き、ねじを本体の穴に合わせました。
- The first-generation iPod nano drawings now give the white face a stronger outline and the steel back a finer one. Both styles show the playback symbols and the selected list entry. / 初代 iPod nano の線画では、白い前面の輪郭を太くし、ステンレス製の背面の輪郭を細くしました。どちらの線画にも、再生操作の記号とリストで選んだ項目を表示します。
- The original Atari Lynx has rounded grips, a raised screen, a moving direction pad and two pairs of action buttons. The card door swings open and the battery cover slides aside. / 初代 Atari Lynx に、丸みのあるグリップ、盛り上がった画面、動く十字キーと2組のボタンを描きました。カードのふたは回転して開き、電池ぶたは横にスライドします。
- The Atari Jaguar has a curved shell, a red power button, two front controller sockets and a recessed cartridge slot. The rear channel switch moves. / Atari Jaguar に、曲面の本体、赤い電源ボタン、前面のコントローラー端子2つと、くぼんだカートリッジ差し込み口を描きました。背面のチャンネル切り替えスイッチも動きます。
- The Atari 2600 (four-switch) has a woodgrain front, a sloping ribbed deck and four levers in recessed slots. Select and Reset tilt down toward the player and spring back when released. The back has three sliding switches and two nine-pin controller sockets. The cartridge sits in a recessed slot with the end label facing the player. / Atari 2600（4スイッチ型）に、木目の前面、傾斜した上面の溝、くぼみに収まる4本のレバーを描きました。選択とリセットのレバーは手前に倒れ、手を離すと元に戻ります。背面にはスライドスイッチが3つと、9ピンのコントローラー端子が2つあります。カートリッジを差すと、端のラベルが手前から見えます。
- Redrew the original MessagePad with a rounded chin, a recessed crescent below the touch strip and two recessed sockets under the port cover. The removable holder carries four AAA cells. The catalogue uses the Smithsonian’s overall measurements. / 初代MessagePadを描き直しました。画面下の本体に丸みをつけ、操作欄の下に三日月形のくぼみを設けました。端子カバーの下には、奥まった差し込み口が2つあります。取り外せる電池ホルダーには単4電池が4本入ります。カタログの寸法はスミソニアン博物館による本体全体の測定値です。
- Redrew the Palm III with a tapered shell, a bowed flip cover, a two-way rocker and a rear stylus channel. Use `open` with `contrast` to turn the recessed wheel and `port` to slide the shutter clear of the cradle contacts. / Palm III を描き直しました。底に向かって細くなる本体、丸みのある開閉式のカバー、上下に動くボタン、背面のペン収納部を描きました。`open` で `contrast` を指定すると、側面のくぼみにあるコントラスト調整ダイヤルが回ります。`port` を指定すると、シャッターがスライドしてクレードル用の端子が見えます。
- Redrew the first Pilot 1000 with a square LCD, a writing strip with four round shortcuts, pressable buttons and a stepped cradle connector. Only the end of the stylus shows when it is in its channel. The battery door slides out to the side and the memory door slides up. / 初代 Pilot 1000 を描き直しました。正方形の液晶画面、丸いショートカットが4つある手書き欄、押せるボタン、段のあるクレードル用端子を描きました。ペンを収納すると、端だけが見えます。電池ぶたは横に、メモリーのふたは上にスライドします。
- Redrew the green Visor Deluxe with a ribbed shell, a writing strip, pressable keys, a removable stylus and a snap-on cover. The battery door and Springboard protector open to show the contacts. / 緑色の Visor Deluxe を描き直しました。側面に細い溝があり、手書き欄と押せるボタンがあります。ペンと画面カバーは外せます。電池ぶたと拡張スロットのカバーを開けると、端子が見えます。
- The Amiga 500 is drawn again from photographs: the wedge with its keys standing in their wells, the plain band and the grooved deck behind them, the comb along the back, the two lamps, the disk drive's slot on the right side, the sockets on the back, and the door and the slots underneath. / Amiga 500 を写真から描き直しました。くぼみに並ぶキーがある傾いた前側、その後ろの平らな帯と溝のある上面、後ろの端に並ぶ細い筋、二つのランプ、右側面のフロッピーディスクの差し込み口、後ろの端子、底面のふたと通気口を再現しています。
- The PlayStation (SCPH-1000) is drawn again from photographs: the mid-grey slab with its two side blocks, the round lid in the hollow between them, the power, reset and open keys in their dishes, the lamp at the front edge, thirty upright ribs on each side, the two groups of sockets on the front, and on the back the wide socket, the row of sockets under the overhanging band and the mains socket. / PlayStation（SCPH-1000）を写真から描き直しました。中間の濃さの灰色の本体と左右の一段高い部分、その間のくぼみにある丸いふた、浅いくぼみに入った電源・リセット・オープンの各ボタン、前のふちのランプ、左右の側面に30本ずつ並ぶ縦の筋、前面の2組の端子、背面の幅の広い端子、張り出した帯の下に並ぶ端子、電源コードの差し込み口を再現しています。
- The Mega Drive / Genesis (model 1) is drawn again from photographs: the black slab with its leaning right side, the glossy round lid with its raised rim and the cartridge slot across it, the red band on the rim, the round step that runs out in a point at the right, the ribbed vent, the volume slide, power switch and pale reset key in their hollow, and the sockets on the front. The back is plain: no free photograph of it was found. / メガドライブ／Genesis（初代）を写真から描き直しました。右側面が斜めになった黒い本体、ふちが盛り上がった光沢のある丸いふたと、その上を横切るカートリッジ差し込み口、ふちの赤い帯、右の端がとがった丸い段差、筋状の通気口、くぼみに収まった音量のスライドつまみ・電源スイッチ・薄い色のリセットボタン、前面の端子を再現しています。背面は、自由に使える写真が見つからなかったため、何も描いていません。
- Also drawn again from photographs, in the place of plain boxes: the Master System, the Saturn, the PC Engine, the TurboGrafx-16, the Intellivision, the Atari 5200, the Atari 7800. / これまで単純な箱の形だった次の機器も、写真をもとに描き直しました：マスターシステム、セガサターン、PCエンジン、TurboGrafx-16、Intellivision、Atari 5200、Atari 7800。
- The back of the Game Boy (DMG-01) has the cartridge's bay as deep as the real one, 26 mm in place of 41, and its screws, ribs and battery door in their measured places. / ゲームボーイ（DMG-01）の裏側を直しました。カートリッジを差し込むくぼみの深さを41 mmから実物どおりの26 mmに改め、ねじ、筋、電池のふたの位置も測り直しています。
- The Family Computer's red is warmer and lighter, as in the photographs. / ファミリーコンピュータの赤を、写真に合わせて明るく暖かい色にしました。
- The Commodore 64's sockets sit where the two halves of its case meet, as in the photographs, instead of above that line; its joystick sockets have their shape, its keys are the dark chocolate brown of the photographs, and the pill with the five stripes is there, without its words. Its case has the right outline now: a level band with the grooves at the back, a shoulder where the keyboard's slope begins, and one large round nose; the power light is a red dome. In the thick line drawing the lower half of the case is no longer filled by its own lines. / コモドール64の端子を、写真のとおり上下のケースの合わせ目の位置に直しました（これまでは高すぎました）。ジョイスティック端子の形を加え、キーを写真のとおりの濃いこげ茶色にし、5色の帯が入った細長いプレートも文字なしで加えました。ケースの輪郭も直しました。溝のある後ろの部分は水平で、その手前からキーボードの面が前へ下がり、前の端は大きく丸くなっています。電源ランプは赤い半球です。太い線の線画で、ケースの下半分が線で埋まって見える問題も直しました。
- The door over the cartridge slot of the Super Nintendo Entertainment System is in its real place: its front line was 17 mm too far forward, and one short black slot stood in for the gap along its back. Now a thin line runs along its front, the gap along its back is as wide as the door, and two short lines cross it near its ends. / SNES のカートリッジ差し込み口をふさぐふたを、正しい位置に直しました。これまでは手前の線が実物より17 mm 前にあり、後ろのすき間は短い黒い線で代用していました。今は、手前に細い線、後ろにふたと同じ幅のすき間があり、両端の近くを短い線が1本ずつ横切っています。
- The PlayStation 2 is matt, with dark gaps between its ribs, so the ribs and the fan grille can be seen from every side. / PlayStation 2 をつや消しにして、筋の間を暗くしました。どこから見ても、横の筋とファンの格子が見えます。
- The Xbox Series S and the Xbox Series X are drawn again, so that nothing in them follows a photograph that is not free. The Series S is laid out from the maker's size, from counts and overall proportions, and from plain geometry: the round black grille with its holes, the power key, the USB socket and the pairing key on the front, the sockets in a row on the back, and the holes of the top end and of the side it lies on. The front of the Series X follows a photograph under CC BY 2.0: the power key with its ring, the disc slot and its eject key, the pairing key and the USB socket; its back has the two fields of holes, the sockets in two columns, the lock slot and the vent, in places of our own. / Xbox Series S と Xbox Series X を描き直しました。自由に使えない写真の輪郭をなぞった部分は、もうありません。Series S は、メーカーが公表している大きさ、数と全体の比率、そして単純な図形だけで組み立てています。前面には穴のあいた丸い黒い格子、電源ボタン、USB 端子、ペアリングボタンがあり、背面には端子が一列に並び、上の面と、寝かせたときに下になる面には穴があります。Series X の前面は CC BY 2.0 の写真をもとにしていて、輪のついた電源ボタン、ディスクの差し込み口と取り出しボタン、ペアリングボタン、USB 端子があります。背面には、二つの穴の並び、二列の端子、盗難防止用の穴、通気口を、私たちが決めた位置に置いています。
- Seven pocket calculators are drawn again from photographs, in the place of boxes with flat rectangles: the TI-30, the HP-35, the HP-12C, the HP-15C, the Casio fx-82, the TI-83 and the TI-84 Plus. Every key is a cap of its own with its height, its slope and its name on it or over it, and goes down with `pressed`; the red displays, the switches, the screens with a graph, the arrow keys and the backs with their battery doors are there. For builders: `keypad` in `src/build/gadgets/calculator-parts.ts` lays keys out from data, and a solid with `pen` is writing drawn as lines, which keeps a drawing full of words small. / ポケット電卓7点を、写真をもとに描き直しました：TI-30、HP-35、HP-12C、HP-15C、カシオ fx-82、TI-83、TI-84 Plus。これまでは、平らな四角を並べた箱でした。キーは一つずつ高さと傾きのある部品になり、キーの名前も付けました。`pressed` で押し下げることもできます。赤い数字の表示、スイッチ、グラフの画面、矢印キー、背面の電池ぶたも描いています。部品を作る人向け：`src/build/gadgets/calculator-parts.ts` の `keypad` は、データからキーを並べます。`pen` を指定した部品は文字を線で描くので、文字が多い線画もファイルが小さくすみます。

### Fixed

- Two things with different labels can be in one picture: a PlayStation card beside a PlayStation 2 card, or two kinds of card in a reader. / ラベルの絵が違う物を、二つ同時に差した状態で表示できるようにしました。例えば、PlayStation と PlayStation 2 のメモリーカードや、カードリーダーの2種類のカードです。

- The demo's module code works for a machine drawn by another machine's mesh. It stopped with an error when it was run. / 別の機器のモデルで表示する機器でも、デモの「ESモジュール」のコードが動くようになりました。以前は、実行するとエラーで止まっていました。
- `groupSample` with a count of 1 gives the first item, where it gave `undefined`. / `groupSample` の個数に1を指定すると、`undefined` ではなく最初の項目を返すようになりました。
- `aliasesOf`, `lineOf`, `yearOf` and `tagsOf` give their empty answer for a key such as `constructor`, where they gave a function. / `aliasesOf`、`lineOf`、`yearOf`、`tagsOf` に `constructor` のようなキーを渡しても、関数ではなく、データがないときと同じ値を返すようになりました。

## [1.11.0] - 2026-12-24

### Added

- The Commodore 64 (1982) is drawn: its rounded case with the grooved slope at the back, 66 sculpted keys in their wells, and the sockets on its right side and back. / コモドール64（1982年）を描きました。丸みのある本体と後ろの溝入りの斜面、くぼみに並ぶ66個の立体的なキー、右側面と後ろの端子を再現しています。
- Machines can be described with a curved side outline, corners with their own radius, tall key caps on a sloping deck and outline marks, or as a body drawn from above with a height at every place (`src/build/shaped/`). / 曲線を使った側面の輪郭、角ごとに違う丸み、傾いた面に並ぶ背の高いキー、線だけのマークを使うか、上から見た輪郭と場所ごとの高さを指定して、機器の形を記述できるようになりました（`src/build/shaped/`）。
- Machines drawn in a new way, where one description gives both the model and the drawings: the first Chromecast, the first Macintosh's keyboard, the round Apple USB Mouse, the first Kindle. / 一つの記述から3Dモデルと線画の両方を作る新しい方法で描いた機器：初代 Chromecast、初代 Macintosh のキーボード、丸い Apple USB Mouse、初代 Kindle。
- Drawn machines in `machines.json` say what their shape was drawn from, in `drawnFrom`: traced over a photograph, measured, looked at, no picture at all, or not recorded. For now the 22 machines drawn in this release have a record. / `machines.json` の線画がある機器に、何をもとに形を描いたかを示す `drawnFrom` を追加しました（写真をなぞった、写真や図面から測った、写真を見ただけ、写真なし、記録なし）。いまのところ、記録があるのは新しく描いた22機種です。

### Changed

- The Game Boy (DMG-01) is drawn again from photographs: light grey, with its one large round corner, the window and screen, raised buttons and cross pad, the leaning speaker slots, the cartridge bay and battery door on the back, and the wheels and sockets on its sides. / ゲームボーイ（DMG-01）を写真から描き直しました。明るい灰色の本体、一か所だけ大きく丸めた角、画面カバーと画面、出っ張ったボタンと十字キー、斜めに並ぶスピーカーの溝、後ろのカートリッジ差し込み口と電池のふた、側面のダイヤルと端子を再現しています。
- The Nintendo 64 is drawn again from photographs: charcoal, with its two front feet, the wavy front with four sockets, the raised middle with the slot and its pale flap, the half-round grille, and the two keys and the small door on the deck. Its two outer sockets are still rough. / NINTENDO64を写真から描き直しました。濃い灰色の本体、前側の二本の脚、四つのコントローラー端子が並ぶ波形の前面、カートリッジ差し込み口と薄い色のふたがある中央の盛り上がり、半円形の通気口、上面の二つのボタンと小さなふたを再現しています。外側の二つの端子は、まだ粗い仕上がりです。
- The Super Nintendo Entertainment System (SNS-001) is drawn again from photographs, at 200 by 242 by 72 mm in place of a stand-in size: the low front with its two raised decks and purple slides, the grey eject panel between them, the rounded ridge across the middle with the cartridge door on it, the flat back, the ribbed bottom edge, the two controller sockets, and the vents and sockets on the back. / Super Nintendo Entertainment System（SNS-001）を写真から描き直し、仮の大きさから200×242×72 mmに改めました。低い前側と一段高い二つの部分、紫のスライドスイッチ、その間の灰色の取り出しパネル、中央を横切る丸みのある盛り上がりと、その上のカートリッジ差し込み口のふた、平らな後ろ側、細かい溝の並ぶ下のふち、二つのコントローラー端子、後ろの通気口と端子を再現しています。
- Drawn again from photographs, in the place of plain boxes: the Nintendo Entertainment System, the Family Computer, the Super Famicom, the Xbox One, the Xbox Series X, the Xbox Series S, the Wii, the PlayStation 2, the PlayStation 4, the Game Boy Pocket, the Game Boy Color, the Nintendo DS, the Nintendo 3DS, the Game Gear. / これまで単純な箱の形だった次の機器を、写真をもとに描き直しました：Nintendo Entertainment System、ファミリーコンピュータ、スーパーファミコン、Xbox One、Xbox Series X、Xbox Series S、Wii、PlayStation 2、PlayStation 4、ゲームボーイポケット、ゲームボーイカラー、ニンテンドーDS、ニンテンドー3DS、ゲームギア。
- The demo says at the top what the page is, with a way home, and shows its credits above the footer; the embed page shows a small credit line. / デモの上部にページの説明とホームへのリンクを、フッターの上にクレジットを表示するようにしました。埋め込みページには小さくクレジットを表示します。

## [1.10.1] - 2026-12-23

### Fixed

- Buttons, tabs and other controls are no longer selected as text when they are pressed or dragged. / ボタンやタブなどを押したりドラッグしたりしても、文字が選択されなくなりました。

## [1.10.0] - 2026-12-22

### Added

- Search the catalogue and gallery by device kind in English, Japanese and French. Each machine carries kind IDs, which also work in filters. / カタログとギャラリーで、英語、日本語、フランス語で機器の種類を検索できます。各機器の種類 ID は絞り込みにも使えます。

### Changed

- The README is in English and Japanese, and the longer sections moved to guides in both languages. The keyword list is narrowed to forty. / README を英語と日本語の併記にし、長い節は両方の言語のガイドに移しました。キーワードは40個にしぼりました。

### Fixed

- The Galaxy TabPro S is listed as a tablet, not a phone. / Galaxy TabPro S の種類を、携帯電話ではなくタブレットに直しました。

## [1.9.0] - 2026-12-15

### Added

- The words an element says itself in French, by the same `lang` rule: any `fr` tag, such as `fr-CA`, gives French. `HakoLanguage` is now `"en" | "ja" | "fr"`, and `docs/strings-fr.md` lists every line beside its English.

### Changed

- Use Biome, Vitest with enforced coverage, Playwright screenshots and axe scans, and pnpm dependency safeguards. / Biome、カバレッジ下限を確認する Vitest、画面比較と axe 検査を行う Playwright、pnpm の依存関係保護を導入しました。
- No hand-written source file is over 500 lines now, and `pnpm check` keeps it so (`scripts/check-max-lines.mjs`). The generated tables are written as `src/*.data.ts`, and the machine table, the NUC, iPhone and classic Mac bodies, the element, its scene and the demo's browser test are split by what they do; nothing a person sees or imports changed.
- The revision scripts now run as type-checked TypeScript using Node.js's built-in type stripping. / リビジョン用スクリプトを型検査対象の TypeScript に移行し、Node.js 標準の型除去で実行するようにしました。

### Fixed

- Improve contrast for the active demo link, let the keyboard reach the builder's scrollable code, and add landmarks for assistive technology. / デモの現在のリンクのコントラストを改善し、組み立て画面のコード欄をキーボードでスクロールできるようにし、支援技術向けのランドマークを追加しました。

## [1.8.0] - 2026-12-06

### Added

- The words an element says itself in Japanese (a ruler's spoken name, a machine still to be drawn, an assembled machine's label, the tilt button), by the element's own `lang`, the nearest above it or the page's. `HAKO_STRINGS`, `hakoLanguageOf` and `hakoSay` are exported; `docs/strings-ja.md` lists every line beside its English.

## [1.7.0] - 2026-12-06

### Added

- **Three more Google Pixel phones drawn: Pixel 6, 6 Pro and 6a.** The outer size is Google's own, from its Pixel tech specs page. Everything else is measured from Google's hardware diagram of each phone, scaled to the published height: the black camera bar across the back, its lenses, the flash, the small sensor and microphones on it, the punch hole, the screen, the buttons, the SIM tray and the openings on the edges. The diagrams are small (about 2.6 pixels to the millimetre), so the positions are good to about half a millimetre. They have no side view, so how far the bar stands from the back is a stand-in. The Pixel 6 Pro's tall telephoto window is drawn as a round lens of its width.

### Fixed

- The Pixel 6's memory tag listed 12 GB, the Pixel 6 Pro's; it is now 8 GB, and the Pixel 6 Pro has its 12 GB, both from Google's Pixel tech specs page.

## [1.6.0] - 2026-12-06

### Added

- **Five Samsung Galaxy phones drawn: Galaxy S26, S26+ and S26 Ultra, and Galaxy S25 Edge and S25 FE.** The outer size is Samsung's own, from its pages. Everything else is measured from Samsung's accessory drawing of each phone on developer.samsung.com, scaled to the published height: the camera island, the lenses and the flash, the punch hole, the screen, the buttons, the SIM tray, the openings on the top and bottom edges, and, from the drawing's side and top views, how far the island and the lens rings stand from the back. On the S26 Ultra the two lenses beside the island stand 1.85 mm from the back, as high as the island's lenses stand above the island; the top view shows about 1.5 mm.
- A lens beside a camera island now stands on the back of the phone instead of floating at the island's height.

## [1.5.0] - 2026-12-06

### Added

- **Five more Google Pixel phones drawn: Pixel 10a and 9a, and Pixel 7, 7 Pro and 7a.** The outer size is Google's own: the 10a and 9a from each phone's spec page on store.google.com, the Pixel 7 phones from Google's Pixel tech specs page. Everything else is measured from Google's hardware diagram of each phone, scaled to the published height: the camera island or band, its black glass, the lenses, the flash, the punch hole, the screen, the buttons, the SIM tray and the openings on the edges. The diagrams have no side view, so how far an island or band stands from the back is a stand-in, and the edge openings' lengths are not given unless the diagram draws them. The Pixel 7a diagram is 0.6 mm narrower than the published width, so its positions across are scaled to that width.

### Fixed

- **A camera plateau on the back of a phone now stands out of the back, as its numbers say,** instead of sinking into the body where it could not be seen. The iPhones with a raised square camera and the Pixels' camera bars show it.

## [1.4.0] - 2026-12-06

### Added

- **Case colours for five more Apple Watch models:** Series 4, Series 6, SE (2nd generation), SE (3rd generation) and Ultra 2, each from Apple's technical specifications page for that model, with the same rule as before (material names left out, a finish keeps its colour word).
- **The colour (Silver) of seventeen more Apple machines:** the Mac Pro (2023) and its rack, the Mac Studio (2022, 2023, 2025 and M5 models) and the Mac mini (M1, 2023, 2024 and M6 models), each from the "Colors" or "Finish" line of Apple's tech specs page for that model.

## [1.3.0] - 2026-12-06

### Added

- **Six Google Pixel phones drawn: Pixel 11, 11 Pro and 11 Pro XL, and Pixel 10, 10 Pro and 10 Pro XL.** The outer size is Google's own, from each phone's spec page. The camera bar, its black glass, the lenses and the flash, the punch hole, the screen, the power and volume buttons and the openings on the top and bottom edges are measured from Google's hardware diagram of that phone (a straight-on front and back), scaled to the published height. Google draws each Pro XL with its Pro's picture, so an XL is its Pro's arrangement at the XL's size. The diagram has no side view, so how far the camera bar stands from the back is a stand-in, and the edge openings' lengths are not given. A camera bar on the back of a phone can now carry a black glass top.

### Fixed

- The Pixel 11's processor tag read a fragment of a sentence; it is now the Google Tensor G6, from Google's spec page. The Pixel 11 Pro's memory tag no longer lists its 512 GB of storage, and its processor tag, the same fragment, is removed.

## [1.2.0] - 2026-12-06

### Added

- **Sizes for seventeen Apple machines that had none:** the Apple Watch (1st generation), Series 5, SE, Series 8, Series 9 and Series 11 in both case sizes, the iMac DV and DV Special Edition (1999 and 2000) and the eMac (2005). Each is from Apple's own technical specifications page for that model, and each page is named in the row.
- **A size for the Xbox Series S,** from Microsoft's console page. The page gives three numbers and no axes, so they are placed by the shape of the drawn body, and the row says so.
- **Case colours for the Apple Watch SE, Series 5, Series 7, Series 8, Series 9, Series 10 and Series 11** in both sizes, as Apple's technical specifications page for each names them (material names such as stainless steel and titanium are left out; a finish keeps its colour word, so "Gold (PVD)" reads Gold).

## [1.1.0] - 2026-12-06

### Added

- **Eleven machines on the list.** Galaxy S26, S26+ and S26 Ultra, Galaxy S25 Edge and S25 FE, Galaxy Z Fold7, Quest 3 and Quest 3S, Legion Go, Claw and the Kindle Scribe, each with the year and, where its article gives one unambiguously, its size. They are names for now: no shape is drawn.
- **Five more real models covered by a mesh that is already built.** The Apple Watch SE (2nd generation) in 40 and 44 mm, the Apple TV HD and the iPod nano (7th generation, Mid 2015) now draw as the devices whose bodies Apple's own pages show are the same size, and the MessagePad 100 as the first MessagePad. No drawing changes.
- **Release years for twelve Raspberry Pi boards** (Pi 1 B+ to Pi 5, the Zero W and Zero 2 W, Pi 400, Pi 500, Compute Module 4 on its IO board), from the release table of the Raspberry Pi article.
- **Processor, memory and radio tags for the Pi 500, Pi 3 B and Zero W, memory and cores for the Pi 2 B and the Zero, and processor and cores for the Compute Module 4 on its IO board,** each from the maker's page for that board. The Pi 2 B has no processor tag: its page lists two chips for its revisions. The Compute Module 4 has no memory or radio tag: both vary by variant.

## [1.0.0] - 2026-12-03

This is the first stable version. From here the package follows semantic versioning: a patch fixes without changing any drawing, a minor adds devices, redraws devices (always listed here and in `revisions.json`) and adds options, and a major removes a key or an export or breaks the API. A device key is never removed. To keep a device looking exactly as it does, pin an exact version: old versions stay on npm and on the CDN.

### Added

- **A revision for each device.** Every built machine in `machines.json` now has `revision` (1, 2, 3 and on) and `revisedIn`, the package version where its current drawings first shipped; a planned machine has `null` for both. `pnpm revisions` counts them from a fingerprint of each device's and part's SVG in every style, kept in `scripts/revisions.json`: a redrawn device takes the next revision, and nothing else changes one. All 393 devices and 27 parts start at revision 1, and `revisedIn` is the release where today's drawings first shipped, read from the release tags. A change to a 3D mesh alone is not part of a revision.
- **`revisions.json`.** The package ships `@johnmorrisdotca/hako-devices/revisions.json`: for every device, and every part as `parts/<id>`, its current revision, the version that revision first shipped in, and its history. `DeviceRevision` and `RevisionsFile` type it.
- **Keys that never go.** A device key is never removed or renamed so that it stops working. A renamed device keeps its old key: `deviceByKey`, `findMachine`, `buildDevice`, the element and `embed` find it, the files `assets/<old>.svg` and `assets/<old>.glb` are written beside the new ones, and `RENAMED_IDS` lists them. No device is renamed yet, so the list is empty. `pnpm revisions` stops if a released key is neither a device nor renamed.

### Changed

- **Versions.** The package now follows semantic versioning, as set out in the README's *Versions*, in `CONTRIBUTING.md` and in the CDN guide (English and Japanese).
- **`@1` on the CDN.** `embed`'s default address, the CDN guide and the two example pages now name `@1`, the newest 1.x release, in place of `@0`.

## [0.20.1] - 2026-11-05

### Fixed

- The brushed metal works under a strict Content Security Policy: the normal map is made in the viewer from code, and the .glb carries no image, so no blob address is fetched. A downloaded model shows plain brushed-silver colours.

### Fixed

- Brushed silver no longer puts a picture in the .glb. The viewer makes the brush in code as a texture of bytes, so a page with a strict content security policy shows every device in 3D with no blob request. The .glb is smaller and has no images.

## [0.20.0] - 2026-11-05

Classic phones and PDAs, and new drawing tools (a lathe, domed plates, brushed metal).

### Added

- StarTAC and RAZR V3, open. Each is two halves on a hinge. The articles name no axes, so the list sizes stay blank. The StarTAC's earpiece is on the lid, its screen is pale, its keys are raised pills, and a stub antenna stands on the right of the lower half. The RAZR is 53 mm wide, in brushed silver, each half about 7 mm, with a nav ring, domed key pads and the external screen on the back of the lid.
- RAZR V3, shut. The same phone closed, 98 mm tall: a camera at the top, the external screen, a blank circle, a chin and one side key. No mark.
- Nokia 3210 and Nokia 5110. The 3210's shell is waisted and dark grey, with a silver cover whose lower edge curves. The screen is a large green-grey window in that cover. The centre key is a wide silver oval, with a C key and a rocker at its ends, and the number keys are separate ovals. The 5110 has a blue cover, a stub antenna and pale number keys.
- Pilot 1000. A dark slab from a straight-on photograph of that model, with a screen, a writing panel, a green power key and four round keys. No word.
- Visor Deluxe. The list size stays as it was. A dark slab, ribbed edges, a green-grey screen, four round keys and a wider centre key. No word.
- MessagePad. The article labels the height, the width and the depth. The list stores the width, the depth and the height. A dark slab with a wide bezel around the glass, a row of small marks along the bottom of the screen, a deep chin, a speaker of small holes, and a pen along the right edge with its cap showing. No word.
- Palm V. A museum page gives 80 by 115 by 10 mm, and the same page's inches name the height, the width and the thickness. A metal slab, a green-grey screen, four round keys, a tall centre rocker and a dark cap. No word.
- Bold 9900. The list size stays as it was. A metal band around a black face, a glossy screen, a dark square in a metal ring, and four rows of domed keys. A thin metal fret sits between the rows, and each row smiles a little. No word.
- Curve 8520. The list size stays as it was. A black body, a screen, a green key, a square pad, a red key and four straight rows. No word.
- Curve 8300. GSMArena lists 107 by 60 by 15.5 mm, and the inches are a height, a width and a thickness. The list stores the width, the depth and the height. A silver body, a screen, a round ball in a metal ring, a green key, a red key and four rows. No word.
- A lathe, a domed plate, and a brushed silver. The brush is a normal map made in code. See docs/building-machines.md.
- One key builder. A layout is rows of unit widths, and a cap is flat, domed, dished or sculpted. The Curve 8300 keypad is the first layout on it.

## [0.19.0] - 2026-11-05

### Added

- Nokia X30 and XR21: the published outer size, with the punch hole, the two rear lenses, the flash and the buttons measured from HMD's straight-on product pictures. The USB-C is not drawn, because those pictures have no bottom view, and the camera island is not drawn, because there is no side view to give its height.
- A documentation site beside the demo, from the family's generator: `docs/site.json`, a getting-started guide, and `scripts/docs-site.mjs`.
- A guide shows a plain page that loads the element from jsDelivr, and the same page from unpkg.
- A guide shows the same element bundled with Vite, and with webpack.
- A guide shows the element in Vue.
- A guide shows the element in Svelte.
- A guide shows the element in Angular.
- A guide shows an iframe of the embed page.
- Each guide has a Japanese twin.
- `pnpm test:usage` builds every example against the package as npm packs it and opens the page. CI runs that too.
- The demo's "Put this on your site" is the family's embed panel. The five ways are still there (the custom element, an iframe, a module, the SVG and a data address), with Copy, the note about the embed page, Open the embed page and Read the docs.
- The demo uses the family's shared header and footer: the language picker, the theme switch, and the list of the other packages. This package is on that list. Those controls use the demo's night colours. The section tabs sit in the same gutter as the title.
- The DynaTAC 8000X. RigPix names a width, a height and a depth, without the antenna. The photograph shows the face wider than that width, so the list size stays blank. The mesh is the cream brick with a black face, a drawn antenna, a red window and two key blocks. The StarTAC and the RAZR V3 are not drawn: the photographs opened are the open phones, and a closed pink RAZR marked as a zoom camera was not used.
- The DynaTAC 8000X. RigPix names a width, a height and a depth, without the antenna. The photograph shows the face wider than that width, so the list size stays blank. The mesh is a cream shell with a dark rear band, a raised black face, an earpiece cup, a waist, and a tapered antenna drawn 160 mm long. The back is three panels. The StarTAC and the RAZR V3 are not drawn.

## [0.18.0] - 2026-11-05

### Added

- The Sony Walkman TPS-L2 and the WM-2. Both stay blank on the list. The TPS-L2 stands window-forward, silver, with a blue door, a cassette window, an orange button and keys along the top. The WM-2 is the silver body with a cassette window and keys on the right. The WM-20 and the WM-DD are not drawn.
- motorola edge (2025): the published outer size, with the punch hole, the four rear lenses and the two buttons on the right measured from Motorola's straight-on product pictures. The USB-C is not drawn, because those pictures have no bottom view, and the camera island is not drawn, because its edge does not show against the leather.

### Changed

- Galaxy S25, S25+ and S25 Ultra: the bottom edge has the microphone slot, the speaker and one small hole, measured from the accessory drawing's bottom view. The USB port's middle was measured and stays at the centre. The Ultra also has the short opening at the left of that edge.
- Galaxy S24, S24+ and S24 Ultra: the published outer sizes are on the list. Samsung's accessory page no longer has an S24 drawing, and the picture on the S24 page is tilted, so the cameras and buttons are not drawn.
- Pixel 9, 9 Pro, 9 Pro XL, 9 Pro Fold, Pixel 8, 8 Pro and 8a: the published outer sizes are on the list. The Fold's size is the folded phone. Google publishes no accessory drawing. The store and blog pictures are tilted, cropped or held in a hand, and the Pixel 9 help-page diagram is not to scale (about 76 mm wide against 72 mm), so nothing is drawn.
- motorola razr and razr+ (2025): the published closed sizes are on the list, and the open sizes are in the notes. The 2025 razr page now shows the 2026 phone, so the cameras and buttons are not drawn.
- Nokia 5.4, C20, C22, C32, G10, G20, G22, G50, X30, XR20 and XR21: the published outer sizes are on the list, from HMD's spec pages. Those pages have no scaled drawing, so the cameras and buttons are not drawn. The G42, G60 and G21 pages did not answer.

## [0.17.0] - 2026-11-05

### Added

- Samsung Galaxy S25, S25+ and S25 Ultra (HAKO-DEVICES-47): the first Android phones on the phone shelf. Outer sizes from Samsung's specification pages; cameras, flash, buttons and ports measured from Samsung's accessory drawing, scaled to the published height (the drawn width then matches the published width on all three). No camera-island height is drawn, because the drawing gives none.

## [0.16.0] - 2026-11-03

### Fixed

- The demo's gallery listed the same kind of machine under several kinds: "Raspberry Pi" (2) beside "Single-board computers", "NeXT" beside "NeXT: every model", "Classic Macs" and "Desktops" beside "Apple", "Small PCs and towers" beside "Mini PCs", "Boards with hats and cases" and "Other small boards". The kinds were the drawn machines' groups and the list's shelves side by side, and one machine could be argued into either. They are now kinds of device, 16 of them in place of 31 (the "Raspberry Pi" kind is gone, and its two machines are single-board computers), and a machine's kind comes from its `type` tag, each type in one kind only. A maker is a filter (Brand) and a product line is the step inside a kind. A test fails when a type is in two kinds or a kind is a part of another. An address with an old kind (`?kind=apple`) opens on the first row.
- A year on the list is rejected only when it is before 1900 or still in the future. The Curta Type I keeps 1948.
- The demo's `apple-touch-icon` link is a relative address (`icon.png`). The absolute Pages address was blocked by the page's content security policy (`img-src 'self' data:`), which failed every test that watches the console. `og:image` and `twitter:image` stay absolute. A test holds it.

### Added

- Calculators, personal music, e-readers and headsets, as shelves. The first rows are machines whose pages were opened again: the HP-35, the Voyager models, the HP 48GX, both Curtas, the TI-83 family, the fx-82 and fx-82A, the Sharp EL-8, the Rio PMP300, both Nook 1st Edition models, the Oculus Rift CV1, and the IBM 5150. A size with no named axes is left blank.
- The HP-12C, as a flat body. Its size on the list stays blank: the Voyager page's 128 by 79 by 15 mm names no axes, and the mesh uses that triple as a stand-in after a photograph. The underside is plain.
- The HP-15C, HP-35, TI-83, TI-84 Plus, TI-30, Casio fx-82 and Curta Type I. A size a page does not name stays blank, and the mesh stand-in is in the note. The TI-84 Plus back has its battery door. The others have no back photograph, so the back is plain.
- The Game Boy Pocket, Game Boy Color, GameCube and the original 3DS. The Pocket, the GameCube and the closed 3DS use sizes already on the list. The Color has no listed size, so its mesh is a stand-in. The 3DS photograph is the open unit, so the screens are not drawn on the closed outside.
- The Famicom, the NES, the Super Famicom and the North American SNES. The Famicom uses a named size from a collector page. The NES and the Super Famicom use Nintendo's unlabeled sizes as stand-ins, with the axes assigned after the photographs. The North American SNES has no size on the pages opened, so its mesh is a stand-in.
- The Master System, the Mega Drive, the Game Gear and the Saturn. Sega names the Mega Drive's axes. The Game Gear's page names wide, high and deep. The Saturn manual names width, length and height. The Master System's page gives a size and names no axes, so that list size stays blank.
- The four-switch Atari 2600, the four-port 5200, the 7800, the Lynx, the Jaguar, the Intellivision, the PC Engine and the TurboGrafx-16. The Jaguar page and a Japanese page name axes. The others stay blank on the list, and the note states the mesh. The 5200's stored triple was cleared because the article names no axes.
- The original PlayStation, the original PlayStation 3, the PSP-1000, the Vita PCH-1000, the Xbox One and the Xbox Series S. The PlayStation 3, the PSP and the Vita use named sizes. The others stay blank, and the note states the mesh. The original Xbox and the Xbox 360 are not drawn: the 320 mm figure on the list is a table width, not a measurement, and no replacement size was opened. The Series X was already drawn.
- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.
- `lineOf(key)` in `@johnmorrisdotca/hako-devices/tags`: the product line of a drawn device ("Power Mac", "iPhone"). `headingOf` takes just a shelf, a maker and a family.

### Changed

- The MacBooks and the Compute Module 4 on its IO board are in the product lines "MacBook" and "Compute Module" in `data/wishlist.json` and `machines.json`, where they were "Generic".

## [0.15.0] - 2026-11-02

### Added

- What colours a machine came in: `coloursOf(key)` and `colouredKeys()` in the new entry point `@johnmorrisdotca/hako-devices/colours`. Each colour is the maker's word, the pages that say so, a swatch that says how it is known and the key of its drawing, or null. A colour with no drawing is still listed, and an empty list means nobody has checked. `FINISHES` is unchanged. The facts are in `data/colours.json`, 200 more machines read from their pages, beside the 167 whose colours were already tags. See [docs/assets.md](docs/assets.md#what-colours-a-machine-came-in).
- `data/machines.json` has `colours` on every machine, and the `colour` filter covers the new machines.
- `<hako-device body-colour="#rrggbb">` shows a colour on the body of the mesh in the 3D view, for a colour with no drawing of its own.
- The demo shows a machine's colours beside its options: a colour with a drawing switches to it, and one with none says so. The colour chosen is kept in the address, so a reload keeps it and Back undoes it.
- `whatFits(description, slot)`, `nearestWorking(description, keep?)`, `fillNeeded(description, keep?)`, `stillWorks(description)` and `CHOICE_SLOTS`, in the root entry beside `check`: what fits a set of choices and the nearest set that works, so that a form never has to show an error ([docs/parts.md](docs/parts.md#a-form-that-never-shows-an-error)). A test walks every board, case, hat, module and cooler, in both ways, and no choice ends in an error.
- Filter machines by date: `yearOf(key)`, `inYears(key, { from, to })` and `yearSpan(keys)` in `@johnmorrisdotca/hako-devices/tags`, and `year` on every machine in `data/machines.json`. A year nobody confirmed stays blank. The demo's Filters have a From and To year, kept in the address.
- Sizes from their own pages for 25 Apple printers (Apple's specification page for each, which also gives the year stopped for 15 of them), AirPods 3, AirPods 4 and the Magic Keyboard with and without a keypad. Seven doubted years confirmed or corrected: AppleDesign Keyboard is 1994, not 1993.
- 103 more machines on the list, each from a page that was opened: calculators, Walkmans and Discmans, Samsung Galaxy phones, PDAs and pagers, more consoles, the IBM PC line and other classics, laptops, Kindles, and shelves for calculators, personal music, e-readers, headsets, laptops and other gadgets. A year read only on a page about the whole line is left blank.
- 63 more machines from their makers' pages: a NAS shelf with 23 Synology DiskStations (sizes from Synology's hardware guides) and 29 QNAP boxes, ODROID, Pine64 and other small boards, and Google's two Chromebooks. Most have no year yet: those pages do not state one.
- CPU and CPU maker for 90 more Macs, PowerBooks and Xserves, each from Apple's specification page for that model.

### Changed

- The demo's builder never shows an error, and never a picture of something other than what is chosen. Its choices are clicks in a row. A switch offers two ways: "Keep it working" (the default: pick anything, and the other parts change to ones that fit, with one quiet line saying what changed) and "Only what fits" (what cannot work is greyed with its reason). A needed choice with one answer is made for you, such as the header under a hat on a Pi Zero. A hat past a board's edge is said quietly, as the fact it is.
- The demo's view controls are kazoku-ui 0.10.0's: one true zoom number between zoom out and zoom in, with the `2×` preset gone. Tilt, Front and moving the view are behind More.
- The demo is one screen at a time, and the gallery no longer folds. On a desk the page is the size of the window: pick a kind, then a family, then a machine, each list scrolling inside itself, and the machine stands large beside its colours, options, facts and the code to copy. Each machine with no shape yet opens as the one "Coming soon" picture. Filters are the same three steps: a fact, its values, the machines. Build, To scale and Live screen are views of their own, and only the device on show draws in 3D. Choices are kept in the address, and a step along the row is a step for Back; old addresses (`#pi4`, `#part:armor`, `#builder`) still go where they went. It works by mouse, touch and keyboard, and at a phone's width each row scrolls sideways inside itself.

## [0.14.0] - 2026-11-02

### Added

- The demo's viewer uses the family's view controls, `<kazoku-view-controls>` from `@johnmorrisdotca/kazoku-ui` 0.7.3 (a devDependency, for the demo only; the library stays dependency-free): angle and tilt, Auto-turn (for a minute, then it stops), Front, zoom with Fit, move, and the same drag, pinch, wheel and keys as the other projects, under the large device and in the device dialog. The angle, tilt, zoom and drag choice are kept in the address (`?yaw=40&tilt=10&zoom=2`) and another device keeps the view. Addresses that opened a device (`#pi4`, `#part:armor`) open it as before.
- `element.drive({ yaw, tilt, zoom, panX, panY })` hands the turn, tip, zoom and pan to a page; `drive(null)` takes the element's own hands back ([docs/element.md](docs/element.md#the-familys-view-controls)). The flat drawing follows the zoom and the pan. `ViewChoice` is a type of the root entry.
- `e2e/freeze.demo.ts` also plays the controls turning the device (auto-turn, zoom 1x to 5x on a 5K screen, a lost context handing the flat drawing the zoom and the pan), and `e2e/demo.demo.ts` holds the controls, the address and the old addresses.
- `AGENTS.md` is the family's template (kazoku-ui 0.7.3) with this repo's facts under its marker.

### Changed

- `release.yml` calls the family's shared release workflow (`johnmorrisdotca/kazoku-ui` `reusable-release.yml` at v0.7.3) instead of carrying its own steps; the file name is the same, so the trusted-publisher entry on npmjs.com is unchanged. The GitHub release's notes come from `scripts/release-notes.mjs` (was `.ts`).

## [0.13.0] - 2026-11-02

### Added

- 87 machines gain a CPU and its maker, each from a page about that machine: 51 from Apple's own tech specs page for it (the MacBook, MacBook Air, MacBook Pro, Mac mini, iMac, Mac Pro and older Macs, found through Apple's manuals-and-downloads page for the model) and 36 from the machine's own Wikipedia article (the Surface Go, Pro and Laptop, several Pixels and Nexus phones, Nokia and Palm phones, the Macintosh LC III and SE/30, Amstrad and Philips home computers). The page is named in `tagSources`. Nothing is guessed: a machine with no readable page about itself stays empty.
- Coverage of the 2,328 machines, CPU: 1,522 (65.4%) at 0.11.0, 1,017 (43.7%) after 0.12.1 removed the CPUs that rested on a family's page, 1,104 (47.4%) now. Of the 2,161 that have a processor at all (not a display, printer, keyboard or the like): 70.2%, 47.0%, 51.0%.

### Changed

- 28 CPU names that were a line of the infobox ("369 MHz ARM11 Freescale MXC-300-xx processor", "Motorola 68000 @ 7.16 MHz (NTSC) 7.09 MHz (PAL)", "TI OMAP 1710, 32-bit RISC ARM9 @ 220 MHz") are now the chip: `ARM11`, `Motorola 68000`, `ARM9`, so a filter by CPU offers one value for each.
- Still empty, and why: the Raspberry Pi 1, 2, 3 and Zero (the maker's pages answer no program, and its product briefs exist only for the later boards), 336 Intel Ark pages (unreadable by a program, so their values are kept as they were), consoles' later revisions (no article of their own), the Chromecasts, iPods, Apple Watches and BlackBerry and Nokia phones with no article.

## [0.12.2] - 2026-11-02

### Fixed

- The 3D view could hang a page. Its frame loop asked for the next frame twice whenever the camera's own change event had already asked (`controls.update` fires `change`, `change` wakes the loop, and the end of the frame asked again), so callbacks waiting for a frame piled up while the view turned, up to 31 within 24 seconds in a measured page, and drew more than once a frame. One frame is asked for, never two. `e2e/freeze.demo.ts` fails on 0.12.1 and earlier for it.
- The 3D canvas had no pixel budget: on a 5120 x 2880 screen at a ratio of 2 the large device was a 24 million pixel canvas and a second one 15 million, every frame. It is held to 6 million pixels, 4096 on a side and a ratio of 2 (`pixelRatioFor`, `MAX_PIXELS`, `MAX_SIDE` and `MAX_RATIO` in the root entry), and the test checks it on a 5K screen.
- A device's 3D view gives back the model's own pictures (not only its map) and the studio environment's geometries when it is let go; nothing out of sight or in a hidden tab draws, as before, and a test holds it.

## [0.12.1] - 2026-11-02

### Fixed

- A family's CPU, cores or memory is no longer applied to its models. Those three tags (and the CPU maker) now rest only on a page about the machine itself: its own Wikipedia article (the title is the machine's name; "Xbox (console)" is the Xbox, a model number such as "(AGB-001)" or a watch's "(40 mm)" is not part of the title), or the maker's spec page for that one machine (Apple's, Intel's Ark, ASUS's, Raspberry Pi's). A series article, a list of models ("List of iPhone models", "List of Mac models grouped by CPU type") or a document on a family is not one. Every value was read against its page (Intel's Ark pages do not answer a program, so the 336 of them were not read and their values stay as they were): 533 CPUs, 546 CPU makers, 306 core counts and 454 memory sizes that no page about that machine gives were removed, from 768 of the 2,328 machines. The Atari 2600 Jr., the Xbox 360 S and the PC Engine Duo no longer take their chip from the console they revise; a missing value means no page about that machine gives it. CPUs on the list: 1,522 before, 1,017 after (the next release fills what has a page).
- The Mac Pro steel tower (2023) in `machines.json` said 2 or 4 cores, 256 MB to 16 GB of memory, FireWire and no decade, carried over from the towers before it. It now says what Apple's page for the 2023 Mac Pro says: 24 cores, 64, 128 or 192 GB, USB-C, Thunderbolt and HDMI, the 2020s.
- Memory read from an infobox no longer mixes in storage and ROM (the Nokia E71 listed 110, 256, 128 and 71 MB; its RAM is 128 MB), and a NUC's 64 GB that its maker's page puts at 32 GB is gone.

### Changed

- `pnpm wishlist` and `pnpm test` fail on a CPU, CPU maker, core count or memory whose page is not about the machine (`isModelPage` in `scripts/tag-rules.ts`, held by `test/tags.test.ts`), as they already did for a tag with no page. CPU, cores and memory no longer rest on a machine's size page unless that page is about the machine too ([docs/machines.md](docs/machines.md#tags)).

## [0.12.0] - 2026-11-02

### Added

- Embeds: an embed page for a site that cannot run script, and `embedCode` for the element, an iframe, a module, the SVG and a data address, so a drawing can go on another site.

## [0.11.0] - 2026-11-02

### Added

- Apple Watch: 34 models on 21 bodies, the first generation and Series 1 to 12, the SE (1st generation and 3rd generation) and the Ultra 1 to 4, each a row of numbers read from Apple's dimensional drawing of that model. The case only, no band: the picture, the crown, the side button, the speaker slot and the back crystal, in the sizes the sheets give. Models whose sheets give the same numbers share a body (the Series 4, 5 and SE; the Series 7, 8 and 9; the Series 10 and 11; the Ultra 2 and 3). Their sizes in the list now come from those drawings.
- Not drawn yet: the Apple Watch SE (2nd generation), whose drawing was not found, the ceramic cases, the bands, and how far the crown and the button stand out.

## [0.10.0] - 2026-11-02

### Added

- iPods: the iPod touch (1st to 7th generation), the iPod nano (3rd to 7th generation), the iPod classic, the iPod (3rd and 4th generation), the iPod photo and the iPod mini, 22 models on 16 bodies, each a row of numbers read from Apple's dimensional drawing of that model: picture, click wheel or home button, cameras, buttons, jack, dock or Lightning socket. A row can now have a click wheel (`front.wheel`) and a plate of its own in front of the picture (`face`). Sizes of the rows that had none, or only a family's article, now come from Apple's drawing of that model or its own spec page.
- Not drawn yet: the iPod (5th generation), whose two thicknesses the list does not tell apart, the four iPod shuffles (a body with no picture, with a clip), the 3rd generation's row of four buttons and the touch's antenna window.

## [0.9.0] - 2026-11-02

### Added

- The older iPads and iPad minis, 17 models on 14 bodies, each a row of numbers read from Apple's dimensional drawing of that model: the iPad (1st to 9th generation), the iPad mini (1st, 2nd, 3rd, 4th and 5th generation) and the iPad Air (1st, 2nd and 3rd generation), with their front camera, rear camera, home button, buttons, switch, jack, sockets and speaker grilles. The mini 3, the 6th generation and the 8th generation share the body of the mini 2, the 5th generation and the 7th generation, which Apple draws once for each pair. The tablets stand long side down, as the iPad Pros do. Not drawn yet: the iPad Air 13-inch (M2, M3 and M4) and the iPad mini (A20 Pro), left as coming soon.

## [0.8.0] - 2026-11-01

### Added

- Tags: **discontinued** (the year a maker stopped selling a machine) and **colour** (the finishes the maker gives it) are new kinds, offered in the demo's filters and in `tagsOf`, `FACETS` and `machines.json`. 280 machines have a discontinued year and 167 a colour.
- More **operating system**, **wireless** and **weight** tags, each from a page about that machine: Apple's spec page for a Mac, iPod or Apple TV (the system it shipped with, Wi-Fi and Bluetooth, weight, the "Discontinued" date), Intel's Ark page for a NUC (Wi-Fi, Bluetooth, supported systems), the maker's product brief for a Raspberry Pi 3A+, 3B+, 4, 400, 5, Zero 2 W and Pico W (Wi-Fi and Bluetooth, CPU, cores, memory), the pages behind the iPhones, iPads and Galaxy Tabs, and the machine's own Wikipedia article. Coverage of 2,328 machines: operating system 832, wireless 549 (Wi-Fi, Bluetooth, Cellular), weight 674, discontinued 280, colour 167, generation 572.
- Every tag now names its page. `tagSources` in `data/wishlist.json` gives the pages by kind, and `pnpm wishlist` and `pnpm test` fail on a tag with no source, on a source that is not a page address and on a tag kind the package does not know ([docs/machines.md](docs/machines.md#tags)).

### Changed

- The operating system of a Mac is named as Apple names it: `Mac OS` (System 1 to Mac OS 9), `Mac OS X`, `OS X` or `macOS`, where it was one `Mac OS` for all.
- Weight bands are read from the page: 3 kg is in "1 to 3 kg".

### Fixed

- Tags that rested on a family's page, or on nothing, are gone, so a filter no longer reads a later revision as the first (the Atari 2600 Jr. gets nothing from the Atari 2600 article). 706 operating system tags (the family's, not a measured fact), 167 wireless and 117 weight tags that no page backs, and 67 CPUs, 52 memory sizes, 37 core counts, 58 port lists and 8 screen sizes with no page were removed; a value that is missing means no page gives it, not that the machine lacks it. The Raspberry Pi 4 now lists its 3 GB version from Raspberry Pi's product brief. The "13-inch" screen of the Pi with a 2.13-inch e-paper hat is gone.

## [0.7.0] - 2026-11-01

### Added

- Aliases: every machine can go by other names. 1,754 of the 2,328 machines have 3,072 of them: `trash-can`, `trashcan-mac-pro` and `mac-pro-2013` for the Late 2013 Mac Pro, `raspberry-pi-zero` for `rpi-zero`, `lampshade-imac`, `toilet-seat-ibook`, `wallstreet`, `ps2`, `gba`, `nuc5i5ryk`, `jetson-nano`. They are rules (a maker's prefix swapped, a model number, a year form) and a hand pass for well-known nicknames, written in the `aliases` field of `data/wishlist.json`.
- `findMachine(keyOrAlias)` gives the machine a key or an alias names, and `aliasesOf(key)` its aliases. Both are in the root entry and documented in [docs/machines.md](docs/machines.md#aliases).
- `aliases` in every machine of `machines.json`, and the demo's search matches them.
- A test fails on an alias that is not lowercase kebab-case ASCII, that two machines share, or that is another machine's key; `pnpm wishlist` refuses one too.

## [0.6.1] - 2026-11-01

### Fixed

- The Rock Canyon slim NUC's height is settled at 34.5 mm by Intel's own NUC5i5RYK product brief (a retailer's 32.7 mm is not Intel's). The brief is now its source, and the NUC5i5RYK row carries the size.
- The NUC Compute Element body (NUC 9, 11 and 12 Extreme and Pro) is 39 x 202 x 131 mm, from Intel's "Chassis Dimensions", not an estimate of 42 x 238 x 134 mm.
- The NUC Board Element body is Intel's CMB1BB: 110 x 80 x 16.21 mm from its product specification, not 101.6 x 147 x 20 mm (a 3.5-inch drive's size). The other boards listed under it say in their notes that their own boards differ.
- The Maple Canyon NUC's notes say what Intel does and does not publish: no chassis size was found, so its 115 x 111 x 49 mm mesh stays an estimate and its listed size stays blank.

## [0.6.0] - 2026-11-01

### Added

- The machine list as static JSON: `@johnmorrisdotca/hako-devices/machines.json` and `machines.json` on the demo site. Each of the 2,328 machines has its key, name, maker, family, status, mesh and tags, and a drawn device its size in millimetres and its ports. It is made from the catalogue by `pnpm machines` and documented in [docs/machines.md](docs/machines.md). When machines are added it is regenerated and published with them, and `pnpm check` fails if it is stale.

### Fixed

- The Jetson Orin Nano's name and key held a stray piece of Wikipedia markup; the key is now `nvidia-jetson-orin-nano`.

## [0.5.0] - 2026-10-31

### Added

- [Building machines](docs/building-machines.md): how to add a machine to the same standard, with prompts for a coding agent.
- The list has every Galaxy Tab released so far: 68 more models, in the families Galaxy Tab A, E, S and Active, 88 in all. A row of the phones and tablets also gives `released`, `discontinued`, `lastUpdate`, `weightG`, `colours` and the pages in `factsSources`, each only where a page says so.
- Every iPhone: 50 bodies, from the first to the iPhone 18 Pro Max and the Duo (closed), each a row of numbers read from Apple's dimensional drawings, with its front, cameras, plateau, buttons, sockets and holes. New port kinds `lightning` and `dock-30`.

### Fixed

- Sizes in the list now follow Apple's own figures to the hundredth, the iPad (3rd and 4th generation) outline among them. A Galaxy Tab's height is its longer side. The generic `iphone` row no longer copies the first iPhone's size.

## [0.4.0] - 2026-10-31

### Added

- NeXT, on a shelf of its own: the NeXT Computer and NeXTcube, the NeXTstation and the MegaPixel Display as bodies, and the NeXTcube Turbo and NeXTstation Color, Turbo and Turbo Color they draw.
- Every iMac body: G3 tray-loading and slot-loading, the G4 lamp in three sizes, the white G5 and Intel ones with and without a camera, aluminium, unibody, the thin edge, the iMac Pro, and the 24-inch with four ports or two.
- Every Mac Pro body: the 2006 to 2012 tower, the 2013 cylinder, the steel towers and racks of 2019 and 2023, each with its own back. Every Mac mini body, and every Mac Studio chip Apple lists on the list.
- The Macs before those: the Power Mac G4 Cube, the Twentieth Anniversary Macintosh, the eMac, compact Macs, the Lisa, the II, LC, Centris and Quadra lines, Performas, Power Macintosh towers and desktops, and the Power Mac G3 and G4. A body whose back no photograph showed has its back left plain, and its note says so.
- `build/desks/`: a machine described as a list of pieces, one description for its mesh and its drawing.
- `macKey` knows more identifiers, each giving the Mac its own body. A new `classic-macs` family holds the Macs before the iMac, and a `next` family the NeXT machines.

### Changed

- `mac-pro` is now the 2023 tower, and `mac-pro-2019` the 2019 one; `MacPro7,1` gives that. `macintosh-128k` and `power-mac-g5-2003` moved from `classics` to `classic-macs`.

### Fixed

- The Mac Studio and the small Mac mini had the wrong ports: on their sides, in the wrong places, and on the small mini a perforated back it does not have. They now follow Apple's pictures of each model's front and back. The Mac mini's flat body likewise. The Mac Pro's legs and handles are the right height, and its back has its real panel and ports.
- The iMac 24-inch sat 18 mm too low in its panel, and had no ports on its back.

## [0.3.0] - 2026-10-31

### Added

- **The whole NUC line**: every Intel and ASUS model we could find from 2012 to 2026, kits, mini PCs, boards, compute elements and laptop kits, on the list with its year, size and source, and 76 new bodies with a mesh and a drawing each, from the first black boxes to the ROG NUC 16. Models that share a body draw that body. `pcKey` now finds a NUC's own body from its product code.
- The ports `displayport`, `vga` and `serial`.

### Changed

- `nuc-12-tall` and `nuc-12-slim` are drawn from the same table now: the front has two USB-A and a sound jack, as Intel's page says, not a USB-C.

### Fixed

- The years of NUC models on the list: some read 2060 or 2020 from a misread table, and now come from Intel's launch dates. A test holds every year on the list to a real year, and its decade tag to it.

## [0.2.0] - 2026-10-31

### Added

- Every iPad Pro from 2015 to now, each body with its own cameras: the 2015 12.9-inch, the 9.7-inch, the 10.5-inch, the 2017 12.9-inch, the 2018 11-inch and 12.9-inch, the 2020 to 2022 11-inch, and the 2020 and 2021 to 2022 12.9-inch. The older ones have a home button.

### Fixed

- The iPad Pro 11-inch and 13-inch (M4 and M5) had the wrong cameras: a wide pill in the middle of the top edge. They now have the square in the corner, with one lens over the LiDAR, the flash, a light sensor and a microphone, placed from Apple's picture of the model. Their names now say which chips they cover.

## [0.1.1] - 2026-10-30

### Changed

- The package's description and keywords now name the machines it covers, so a search on npm finds them. No code changed.

## [0.1.0] - 2026-10-30

The first version.

### Added

- **The catalogue**: 86 devices with their names, families, real sizes and ports, and machines still to come with `status: "planned"`.
- **Tags**: `@johnmorrisdotca/hako-devices/tags` gives every machine's brand, type and decade, and CPU, cores, memory, screen, ports, operating system, wireless, weight, generation and parts where a source gives them, with `matchesPicks` and `facetCounts` to filter by them. The gallery has a filter for each.
- **Shelves and groups**: `SHELVES` and `headingOf`, a `shelf` and `maker` on every machine on the list, `groupLayout` and `groupSample` for a group's picture, and `FINISHES` for a machine's other colours. The gallery opens on groups.
- **Assets**: a `.glb` and a `.svg` for every device and part, in every drawing style, each mesh under 300 KB.
- **`<hako-device>`**: the drawing first, then the 3D view crossfading in; drag, keyboard, tilt, reduced motion, and the drawing on no WebGL or Save-Data. Three.js is a peer dependency, loaded only for a 3D view.
- **`build()`**: one mesh and one drawing from one description of a board, a case, a hat and more, checked for fit by real sizes and mount types.
- **Drawing styles**: `thin` and `thick`, each one table of settings.
- **To scale**: `scale="real"`, `unit`, `<hako-lineup>`, a ruler, lines that keep their width at any size.
- **A live screen**: `paintScreen` with words, a canvas or a function.
- **`print`**: your own words on a device, at your own risk. No logo or brand printing is drawn on anything.
- **A React wrapper**, mapping helpers (a board's model line, a hardware identifier or a NAS's name to a key) and a demo site.
