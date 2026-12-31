// The vocabulary for machine kinds. The sourced facts live in the existing tags table.
import type { HakoLanguage } from "./strings.ts";

type TagWords = Readonly<Record<HakoLanguage, string>> & {
  readonly id: string;
  readonly reading: string;
  readonly parent?: string;
  readonly search: Readonly<Record<HakoLanguage, readonly string[]>>;
};

/**
 * The names, readings and search words for the machine-kind tags.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(TAGS.find((tag) => tag.id === "laptop")?.en); // Laptop
 * ```
 */
export const TAGS = [
  { id: "computer", en: "Computer", ja: "コンピューター", fr: "Ordinateur", reading: "こんぴゅーたー",
    search: { en: ["computers"], ja: ["コンピュータ", "パソコン"], fr: ["ordinateurs"] } },
  { id: "desktop", en: "Desktop", ja: "デスクトップ", fr: "Ordinateur de bureau", reading: "ですくとっぷ", parent: "computer",
    search: { en: ["desktops", "desktop computers"], ja: ["デスクトップパソコン"], fr: ["ordinateurs de bureau"] } },
  { id: "laptop", en: "Laptop", ja: "ノートパソコン", fr: "Ordinateur portable", reading: "のーとぱそこん", parent: "computer",
    search: { en: ["laptops", "notebook", "notebooks"], ja: ["ノートPC"], fr: ["ordinateurs portables", "PC portable"] } },
  { id: "workstation", en: "Workstation", ja: "ワークステーション", fr: "Station de travail", reading: "わーくすてーしょん", parent: "computer",
    search: { en: ["workstations"], ja: ["業務用コンピューター"], fr: ["stations de travail"] } },
  { id: "server", en: "Server", ja: "サーバー", fr: "Serveur", reading: "さーばー", parent: "computer",
    search: { en: ["servers"], ja: ["サーバ"], fr: ["serveurs"] } },
  { id: "home-computer", en: "Home computer", ja: "家庭用パソコン", fr: "Ordinateur familial", reading: "かていようぱそこん", parent: "computer",
    search: { en: ["home computers", "microcomputer"], ja: ["家庭用コンピューター"], fr: ["ordinateurs familiaux", "micro-ordinateur"] } },
  { id: "mini-pc", en: "Mini PC", ja: "小型パソコン", fr: "Mini PC", reading: "こがたぱそこん", parent: "desktop",
    search: { en: ["mini PCs", "small form factor PC"], ja: ["ミニPC"], fr: ["mini-ordinateurs"] } },
  { id: "single-board-computer", en: "Single-board computer", ja: "シングルボードコンピューター", fr: "Ordinateur monocarte", reading: "しんぐるぼーどこんぴゅーたー", parent: "computer",
    search: { en: ["single-board computers", "single board computer", "SBC"], ja: ["シングルボードコンピュータ"], fr: ["ordinateurs monocartes"] } },
  { id: "compute-module", en: "Compute module", ja: "コンピューターモジュール", fr: "Module de calcul", reading: "こんぴゅーたーもじゅーる",
    search: { en: ["compute modules", "computer-on-module"], ja: ["コンピュートモジュール"], fr: ["modules de calcul"] } },
  { id: "microcontroller-board", en: "Microcontroller board", ja: "マイコンボード", fr: "Carte à microcontrôleur", reading: "まいこんぼーど",
    search: { en: ["microcontroller boards", "microcontroller development board"], ja: ["マイコン基板"], fr: ["cartes à microcontrôleur"] } },
  { id: "expansion-board", en: "Expansion board", ja: "拡張ボード", fr: "Carte d’extension", reading: "かくちょうぼーど",
    search: { en: ["expansion boards", "expansion card"], ja: ["拡張カード"], fr: ["cartes d’extension", "carte d'extension"] } },
  { id: "carrier-board", en: "Carrier board", ja: "キャリアボード", fr: "Carte porteuse", reading: "きゃりあぼーど",
    search: { en: ["carrier boards", "baseboard"], ja: ["キャリア基板"], fr: ["cartes porteuses"] } },
  { id: "enclosure", en: "Enclosure", ja: "ケース", fr: "Boîtier", reading: "けーす",
    search: { en: ["enclosures", "chassis", "computer case"], ja: ["シャーシ"], fr: ["boîtiers", "châssis"] } },
  { id: "storage-appliance", en: "Storage appliance", ja: "ネットワークストレージ", fr: "Stockage en réseau", reading: "ねっとわーくすとれーじ",
    search: { en: ["storage appliances", "NAS", "network-attached storage"], ja: ["ネットワーク接続ストレージ"], fr: ["serveur de stockage", "unité de stockage réseau"] } },
  { id: "phone", en: "Phone", ja: "携帯電話", fr: "Téléphone", reading: "けいたいでんわ",
    search: { en: ["phones", "mobile phone", "cell phone"], ja: ["ケータイ"], fr: ["téléphones mobiles", "téléphone portable"] } },
  { id: "tablet", en: "Tablet", ja: "タブレット", fr: "Tablette", reading: "たぶれっと",
    search: { en: ["tablets", "tablet computer"], ja: ["タブレット端末"], fr: ["tablettes", "tablette tactile"] } },
  { id: "pda", en: "PDA", ja: "携帯情報端末", fr: "Assistant personnel", reading: "けいたいじょうほうたんまつ",
    search: { en: ["PDAs", "personal digital assistant"], ja: ["電子手帳"], fr: ["assistants personnels", "agenda électronique"] } },
  { id: "pager", en: "Pager", ja: "ポケットベル", fr: "Téléavertisseur", reading: "ぽけっとべる",
    search: { en: ["pagers", "beeper"], ja: ["ポケベル"], fr: ["téléavertisseurs", "récepteur de radiomessagerie"] } },
  { id: "game-console", en: "Game console", ja: "ゲーム機", fr: "Console de jeux", reading: "げーむき",
    search: { en: ["game consoles", "video game console"], ja: ["ビデオゲーム機"], fr: ["consoles de jeux", "console de jeu vidéo"] } },
  { id: "handheld-console", en: "Handheld console", ja: "携帯ゲーム機", fr: "Console portable", reading: "けいたいげーむき", parent: "game-console",
    search: { en: ["handheld consoles", "portable game console"], ja: ["携帯型ゲーム機"], fr: ["consoles portables", "console de poche"] } },
  { id: "home-console", en: "Home console", ja: "据え置きゲーム機", fr: "Console de salon", reading: "すえおきげーむき", parent: "game-console",
    search: { en: ["home consoles", "home video game console"], ja: ["据え置き型ゲーム機"], fr: ["consoles de salon"] } },
  { id: "hybrid-console", en: "Hybrid console", ja: "ハイブリッドゲーム機", fr: "Console hybride", reading: "はいぶりっどげーむき", parent: "game-console",
    search: { en: ["hybrid consoles"], ja: ["ハイブリッド型ゲーム機"], fr: ["consoles hybrides"] } },
  { id: "game-accessory", en: "Game accessory", ja: "ゲーム周辺機器", fr: "Accessoire de jeu", reading: "げーむしゅうへんきき",
    search: { en: ["game accessories", "console accessory"], ja: ["ゲームアクセサリー"], fr: ["accessoires de jeu", "accessoire de console"] } },
  { id: "game-controller", en: "Game controller", ja: "ゲームコントローラー", fr: "Manette de jeu", reading: "げーむこんとろーらー", parent: "game-accessory",
    search: { en: ["game controllers", "gamepad", "joypad"], ja: ["コントローラー", "ゲームパッド"], fr: ["manettes de jeu", "manette"] } },
  { id: "game-cartridge", en: "Game cartridge", ja: "ゲームカートリッジ", fr: "Cartouche de jeu", reading: "げーむかーとりっじ", parent: "game-accessory",
    search: { en: ["game cartridges", "game pak", "cart"], ja: ["カセット", "ロムカセット"], fr: ["cartouches de jeu", "cassette de jeu"] } },
  { id: "game-card", en: "Game card", ja: "ゲームカード", fr: "Carte de jeu", reading: "げーむかーど", parent: "game-accessory",
    search: { en: ["game cards", "cartridge card"], ja: ["カード型ソフト"], fr: ["cartes de jeu", "carte Nintendo Switch"] } },
  { id: "recording-media", en: "Recording media", ja: "記録メディア", fr: "Support d’enregistrement", reading: "きろくめでぃあ",
    search: { en: ["storage media", "removable media"], ja: ["記録媒体"], fr: ["supports d’enregistrement", "support d'enregistrement", "support amovible"] } },
  { id: "disc", en: "Disc", ja: "ディスク", fr: "Disque optique", reading: "でぃすく", parent: "recording-media",
    search: { en: ["discs", "optical disc"], ja: ["光ディスク", "円盤"], fr: ["disques optiques", "disque"] } },
  { id: "record", en: "Record", ja: "レコード", fr: "Disque phonographique", reading: "れこーど", parent: "recording-media",
    search: { en: ["records", "vinyl", "gramophone record"], ja: ["レコード盤", "アナログ盤"], fr: ["disques phonographiques", "vinyle"] } },
  { id: "floppy-disk", en: "Floppy disk", ja: "フロッピーディスク", fr: "Disquette", reading: "ふろっぴーでぃすく", parent: "recording-media",
    search: { en: ["floppy", "diskette", "floppy disks"], ja: ["フロッピー", "磁気ディスク"], fr: ["disquettes", "disque souple"] } },
  { id: "tape-cassette", en: "Tape cassette", ja: "カセットテープ", fr: "Cassette", reading: "かせっとてーぷ", parent: "recording-media",
    search: { en: ["cassettes", "video tape", "audio tape"], ja: ["カセット", "ビデオテープ"], fr: ["cassettes", "cassette audio", "cassette vidéo"] } },
  { id: "memory-card", en: "Memory card", ja: "メモリーカード", fr: "Carte mémoire", reading: "めもりーかーど", parent: "recording-media",
    search: { en: ["memory cards", "flash card", "save card"], ja: ["メモリカード", "SDカード"], fr: ["cartes mémoire", "carte de sauvegarde"] } },
  { id: "usb-stick", en: "USB stick", ja: "USBメモリ", fr: "Clé USB", reading: "ゆーえすびーめもり", parent: "recording-media",
    search: { en: ["USB flash drive", "thumb drive", "pen drive"], ja: ["USBメモリー", "USBフラッシュドライブ"], fr: ["clés USB", "clé à mémoire"] } },
  { id: "disc-case", en: "Disc case", ja: "ディスクケース", fr: "Boîtier de disque", reading: "でぃすくけーす", parent: "recording-media",
    search: { en: ["disc cases", "jewel case", "CD case"], ja: ["CDケース", "ジュエルケース"], fr: ["boîtiers de disque", "boîtier CD", "boîtier cristal"] } },
  { id: "open-reel", en: "Open reel", ja: "オープンリール", fr: "Bande sur bobine", reading: "おーぷんりーる", parent: "recording-media",
    search: { en: ["reel-to-reel", "open reel tape"], ja: ["オープンリールテープ"], fr: ["bandes sur bobine", "bande magnétique"] } },
  { id: "paper-media", en: "Paper media", ja: "紙の記録媒体", fr: "Support papier", reading: "かみのきろくばいたい", parent: "recording-media",
    search: { en: ["punched card", "punch card", "paper tape"], ja: ["パンチカード", "穿孔カード"], fr: ["cartes perforées", "ruban perforé", "bande perforée"] } },
  { id: "memory-module", en: "Memory module", ja: "メモリーモジュール", fr: "Barrette de mémoire", reading: "めもりーもじゅーる", parent: "peripheral",
    search: { en: ["memory modules", "RAM stick", "DIMM"], ja: ["メモリ", "RAM"], fr: ["barrettes de mémoire", "mémoire vive"] } },
  { id: "storage-drive", en: "Storage drive", ja: "ストレージドライブ", fr: "Unité de stockage", reading: "すとれーじどらいぶ", parent: "peripheral",
    search: { en: ["storage drives", "SSD", "solid-state drive"], ja: ["SSD", "記憶装置"], fr: ["unités de stockage", "disque SSD"] } },
  { id: "battery", en: "Battery", ja: "電池", fr: "Pile", reading: "でんち", parent: "peripheral",
    search: { en: ["batteries", "battery pack", "button cell"], ja: ["乾電池", "ボタン電池", "バッテリー"], fr: ["piles", "pile bouton", "batterie"] } },
  { id: "security-key", en: "Security key", ja: "セキュリティキー", fr: "Clé de sécurité", reading: "せきゅりてぃきー", parent: "peripheral",
    search: { en: ["security keys", "hardware key", "two-factor key"], ja: ["認証キー", "二要素認証"], fr: ["clés de sécurité", "clé d’authentification", "clé d'authentification"] } },
  { id: "usb-adapter", en: "USB adapter", ja: "USBアダプター", fr: "Adaptateur USB", reading: "ゆーえすびーあだぷたー", parent: "peripheral",
    search: { en: ["USB adapters", "dongle", "USB hub"], ja: ["USB変換アダプター", "ドングル", "USBハブ"], fr: ["adaptateurs USB"] } },
  { id: "peripheral", en: "Peripheral", ja: "周辺機器", fr: "Périphérique", reading: "しゅうへんきき",
    search: { en: ["peripherals", "computer accessory"], ja: ["パソコン周辺機器"], fr: ["périphériques", "accessoire informatique"] } },
  { id: "display", en: "Display", ja: "ディスプレイ", fr: "Écran", reading: "でぃすぷれい", parent: "peripheral",
    search: { en: ["displays", "monitor", "monitors"], ja: ["モニター"], fr: ["écrans", "moniteur"] } },
  { id: "network-device", en: "Network device", ja: "ネットワーク機器", fr: "Équipement réseau", reading: "ねっとわーくきき",
    search: { en: ["network devices", "network equipment"], ja: ["ネットワーク装置"], fr: ["équipements réseau", "appareil réseau"] } },
  { id: "e-reader", en: "E-reader", ja: "電子書籍リーダー", fr: "Liseuse", reading: "でんししょせきりーだー",
    search: { en: ["e-readers", "ebook reader", "ereader"], ja: ["電子書籍端末"], fr: ["liseuses", "lecteur de livres numériques"] } },
  { id: "calculator", en: "Calculator", ja: "電卓", fr: "Calculatrice", reading: "でんたく",
    search: { en: ["calculators", "calculating machine"], ja: ["計算機"], fr: ["calculatrices", "machine à calculer"] } },
  { id: "clock", en: "Clock", ja: "時計", fr: "Horloge", reading: "とけい",
    search: { en: ["clocks", "alarm clock", "wall clock"], ja: ["置き時計", "目覚まし時計", "掛け時計"], fr: ["horloges", "réveil", "pendule"] } },
  { id: "projector", en: "Projector", ja: "プロジェクター", fr: "Projecteur", reading: "ぷろじぇくたー",
    search: { en: ["projectors", "beamer"], ja: ["映写機", "投影機"], fr: ["projecteurs", "vidéoprojecteur"] } },
  { id: "arcade-machine", en: "Arcade machine", ja: "ゲーム筐体", fr: "Borne d’arcade", reading: "げーむきょうたい",
    search: { en: ["arcade machines", "arcade cabinet"], ja: ["アーケードゲーム機"], fr: ["bornes d’arcade", "jeu d’arcade"] } },
  { id: "appliance", en: "Appliance", ja: "家電", fr: "Électroménager", reading: "かでん",
    search: { en: ["appliances", "household machine"], ja: ["家庭用電気製品"], fr: ["appareil ménager"] } },
  { id: "wearable", en: "Wearable", ja: "ウェアラブル端末", fr: "Appareil à porter", reading: "うぇあらぶるたんまつ",
    search: { en: ["wearables", "wearable devices"], ja: ["身につける機器"], fr: ["appareils à porter", "objet connecté à porter"] } },
  { id: "speaker", en: "Speaker", ja: "スピーカー", fr: "Enceinte", reading: "すぴーかー",
    search: { en: ["speakers", "loudspeaker"], ja: ["拡声器"], fr: ["enceintes", "haut-parleur"] } },
  { id: "media-player", en: "Media player", ja: "メディアプレーヤー", fr: "Lecteur multimédia", reading: "めでぃあぷれーやー",
    search: { en: ["media players", "playback device"], ja: ["メディアプレイヤー"], fr: ["lecteurs multimédias"] } },
  { id: "music-player", en: "Music player", ja: "音楽プレーヤー", fr: "Lecteur audio", reading: "おんがくぷれーやー", parent: "media-player",
    search: { en: ["music players", "audio player", "MP3 player"], ja: ["音楽プレイヤー"], fr: ["lecteurs audio", "baladeur"] } },
  { id: "streaming-device", en: "Streaming device", ja: "ストリーミング端末", fr: "Appareil de diffusion en continu", reading: "すとりーみんぐたんまつ", parent: "media-player",
    search: { en: ["streaming devices", "streaming player"], ja: ["ストリーミング機器"], fr: ["lecteur de diffusion en continu", "appareils de streaming"] } },
  { id: "toy", en: "Toy", ja: "おもちゃ", fr: "Jouet", reading: "おもちゃ",
    search: { en: ["toys", "electronic toy"], ja: ["電子玩具"], fr: ["jouets", "jouet électronique"] } },
  { id: "tabletop", en: "Tabletop device", ja: "卓上機器", fr: "Appareil de table", reading: "たくじょうきき",
    search: { en: ["tabletop devices"], ja: ["卓上型機器"], fr: ["appareils de table"] } },
  { id: "other-device", en: "Other device", ja: "その他の機器", fr: "Autre appareil", reading: "そのたのきき",
    search: { en: ["other devices", "unclassified device"], ja: ["分類なし"], fr: ["autres appareils", "appareil non classé"] } },
] as const satisfies readonly TagWords[];

/**
 * A stable ID used on catalogue entries, in filters and in the machine list.
 *
 * @example
 * ```ts
 * import type { MachineTagId } from "@johnmorrisdotca/hako-devices/tags";
 * const id: MachineTagId = "mini-pc";
 * console.log(id); // mini-pc
 * ```
 */
export type MachineTagId = (typeof TAGS)[number]["id"];

/**
 * A machine-kind definition and its search words in each catalogue language.
 *
 * @example
 * ```ts
 * import { TAGS, type MachineTag } from "@johnmorrisdotca/hako-devices/tags";
 * const tag: MachineTag = TAGS[1];
 * console.log(tag.id, tag.parent); // desktop computer
 * ```
 */
export type MachineTag = Omit<TagWords, "id" | "parent"> & {
  readonly id: MachineTagId;
  readonly parent?: MachineTagId;
};
