Warning: truncated output (original token count: 56977)
Total output lines: 914

# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## Unreleased

### Added

- A slim drinks machine with two rows of six choices in red, white and blue. / 赤・白・青の小型自動販売機に、2段で12種類の飲料を並べました。

- Both drinks machines now have stock bays, a delivery ramp and a service door with an inner panel. The cans have pull tabs and recessed bases. The bottle caps have tamper bands, and both PET bottles have five feet. / 両方の自動販売機に収納棚、搬出用の傾斜路、内側のパネル付きの点検扉を追加しました。缶にはプルタブとくぼんだ底、ボトルのキャップには開封確認リングを付け、ペットボトルは5本脚にしました。

- A 30-choice drinks machine in red, white and blue, with five removable cans and bottles. / 30種類の飲料を選べる赤・白・青の自動販売機と、取り出せる缶・ボトル5種類を追加しました。

- A 3D model can reuse one mesh at several named positions. Each part can move on its own. / 3Dモデルの中で、同じ形を名前のついた複数の場所に置けるようになりました。各部品は別々に動かせます。

## [1.20.0] - 2027-01-01

### Added

- Hasbro’s Lite-Brite with a house and a tree under the moon. / ハズブロのライトブライトを追加しました。月の下に家と木が光ります。
- A link to a device's page, sent in a message, shows that device's picture. / 機器の専用ページのリンクをメッセージで送ると、その機器の絵が表示されます。

### Changed

- The catalogue's filters use the panel shared by the family's sites, with one line for the search, Filters and Clear. A long list has a box to find a choice, and the less used filters open from the last row, More filters. / カタログの絞り込みを、ファミリーのサイト共通のパネルにしました。検索欄、「絞り込み」、「すべて解除」が1行に並びます。長い一覧には選択肢を探す検索欄があり、あまり使わない条件は、最後の行「その他の条件」から開けます。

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
- Drew 42 Samsung Galaxy Tab tablets, from the 2011 models with a home key to the Tab S12 Ultra; white ones have a pale front in the line drawings. / SamsungのGalaxy Tabを42機種描きました。ホームボタンのある2011年のモ…36977 tokens truncated…e of the drawn body, and the row says so.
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
