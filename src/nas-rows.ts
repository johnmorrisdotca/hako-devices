// The DiskStation boxes, one row a model: its published size (width, depth, height in millimetres) and where its parts are, in the units of the maker's straight pictures of its front and back,
// each with the box the body fills in that picture: [left, top, right, bottom]. Pure data, and no three.js.
type At = readonly [number, number];
export type NasBox = readonly [number, number, number, number];
export interface NasRow {
  key: string;
  name: string;
  year: number | null;
  size: readonly [number, number, number];
  /** "closed": a plain face with a column of lights; "cover": a panel that slides off the trays; "trays": trays in the open; "band": a ribbed face with a band of lights; "strip": lights along the top, trays under them. */
  style: "closed" | "cover" | "trays" | "band" | "strip";
  white?: boolean;
  front: NasBox;
  /** The face panel of a closed or covered box: its right edge. */
  face?: number;
  /** Trays: each one's left and right edge, and top and bottom. */
  trays?: readonly (readonly [number, number, number, number])[];
  lights: readonly At[];
  power: At;
  copy?: At;
  usb?: At;
  rear: NasBox;
  /** Each fan's middle and radius. */
  fans: readonly (readonly [number, number, number])[];
  grille?: "rings" | "hex";
  lan: readonly At[];
  /** USB sockets behind: x, y and 1 where the socket stands on end. */
  ports: readonly (readonly [number, number, number])[];
  usbBlack?: boolean;
  esata?: readonly At[];
  expansion?: readonly At[];
  dc?: At;
  mains?: At;
  lock?: At;
  reset?: At;
  serial?: At;
}

const columns = (xs: readonly (readonly [number, number])[], y0: number, y1: number) => xs.map(([x0, x1]) => [x0, x1, y0, y1] as const);
const down = (x: number, ys: readonly number[]): At[] => ys.map((y) => [x, y]);
const along = (y: number, xs: readonly number[]): At[] => xs.map((x) => [x, y]);

const one = { style: "closed" as const, face: 150, front: [6, 17, 190, 429] as const, lights: down(169, [119, 144, 168]), power: [163, 326] as const };
const oneRear = { rear: [429, 17, 608, 429] as const, fans: [[517, 190, 72]] as const, lock: [466, 328] as const, reset: [495, 329] as const, dc: [519, 363] as const, lan: [[564, 329]] as const, ports: [[516, 329, 1], [537, 329, 1]] as const };
const jRear = { rear: [429, 888, 677, 1296] as const, fans: [[553, 1055, 107]] as const, reset: [495, 1196] as const, ports: [[514, 1195, 1], [535, 1195, 1]] as const, lan: [[563, 1195]] as const, dc: [520, 1231] as const, lock: [627, 1217] as const };
const plusFront = { style: "cover" as const, lights: down(299, [1405, 1431, 1456, 1481]), front: [64, 1340, 304, 1716] as const, face: 252, usb: [270, 1581] as const, copy: [287, 1615] as const, power: [287, 1653] as const, trays: [[74, 150, 1370, 1690], [156, 232, 1370, 1690]] as const };
const ribbed = { style: "band" as const };
const four = (x: number, y: number) => ({
  style: "trays" as const,
  front: [x, y, x + 407, y + 349] as const,
  trays: columns([[x + 61, x + 117], [x + 125, x + 181], [x + 190, x + 245], [x + 254, x + 309]], y + 57, y + 295),
  lights: down(x + 405, [y + 80, y + 101, y + 121, y + 142, y + 162]),
  usb: [x + 377, y + 259] as const,
  power: [x + 375, y + 313] as const,
});
const fourRear = { fans: [[534, 1462, 92], [715, 1462, 92]] as const, lan: along(1573, [480, 511]), lock: [793, 1578] as const, reset: [461, 1574] as const, dc: [484, 1626] as const, rear: [427, 1323, 834, 1672] as const };
const five = (front: NasBox, xs: readonly (readonly [number, number])[], y0: number, y1: number) => ({ style: "trays" as const, front, trays: columns(xs, y0, y1) });
const six = { style: "strip" as const, front: [4, 834, 416, 1078] as const, trays: columns([[76, 116], [122, 161], [168, 207], [214, 253], [259, 299], [305, 345]], 871, 1040), power: [210, 855] as const };

export const NAS_ROWS: readonly NasRow[] = [
  { key: "synology-ds118", name: "DiskStation DS118", year: 2017, size: [71, 224, 166], ...one, ...oneRear },
  { key: "synology-ds119j", name: "DiskStation DS119j", year: 2018, size: [71, 224, 166], white: true, usbBlack: true, ...one, ...oneRear },
  { key: "synology-ds120j", name: "DiskStation DS120j", year: 2020, size: [71, 224, 166], white: true, usbBlack: true, ...one, ...oneRear },
  { key: "synology-ds218j", name: "DiskStation DS218j", year: 2017, size: [100, 225.5, 165], white: true, style: "closed", front: [9, 888, 254, 1296], face: 218, lights: down(233, [988, 1012, 1037, 1061]), power: [228, 1194], ...jRear },
  { key: "synology-ds218play", name: "DiskStation DS218play", year: 2017, size: [100, 225.5, 165], style: "closed", front: [883, 896, 1104, 1272], face: 1072, lights: down(1090, [988, 1010, 1033, 1055]), power: [1085, 1178], rear: [1307, 896, 1530, 1272], fans: [[1418, 1058, 100]], reset: [1366, 1182], ports: [[1384, 1182, 1], [1402, 1182, 1]], lan: [[1429, 1182]], dc: [1388, 1214], lock: [1486, 1200] },
  { key: "synology-ds220j", name: "DiskStation DS220j", year: 2019, size: [100, 225.5, 165], white: true, style: "closed", front: [849, 1322, 1093, 1730], face: 1060, lights: down(1074, [1422, 1446, 1471, 1495]), power: [1069, 1628], rear: [1269, 1322, 1515, 1732], fans: [[1392, 1490, 107]], reset: [1334, 1631], ports: [[1353, 1631, 1], [1376, 1631, 1]], lan: [[1404, 1631]], dc: [1359, 1665], lock: [1467, 1653] },
  { key: "synology-ds218", name: "DiskStation DS218", year: 2017, size: [108, 233.2, 165], style: "cover", front: [848, 455, 1107, 862], face: 1054, lights: down(1101, [526, 553, 581, 608]), usb: [1071, 716], copy: [1089, 752], power: [1089, 793], trays: [[858, 938, 488, 830], [944, 1024, 488, 830]], rear: [1266, 455, 1516, 862], fans: [[1383, 620, 105]], reset: [1307, 760], ports: [[1325, 759, 1], [1346, 759, 1]], lan: [[1373, 759]], lock: [1434, 763], dc: [1328, 820] },
  { key: "synology-ds218-plus", name: "DiskStation DS218+", year: 2017, size: [108, 233.2, 165], ...plusFront, rear: [474, 1342, 706, 1712], fans: [[583, 1495, 100]], reset: [505, 1626], ports: [[529, 1622, 1], [548, 1622, 1]], lan: [[573, 1622]], lock: [628, 1627], esata: [[541, 1654]], dc: [533, 1679] },
  { key: "synology-ds220-plus", name: "DiskStation DS220+", year: 2020, size: [108, 232.2, 165], style: "cover", front: [5, 20, 265, 427], face: 210, lights: down(260, [90, 117, 144, 172, 199]), usb: [229, 280], copy: [245, 316], power: [247, 356], trays: [[16, 96, 55, 395], [102, 182, 55, 395]], rear: [421, 16, 671, 422], fans: [[538, 186, 105]], reset: [461, 318], lan: [[484, 318], [517, 318]], lock: [590, 323], ports: [[486, 355, 0]], dc: [482, 380] },
  { key: "synology-ds718-plus", name: "DiskStation DS718+", year: 2017, size: [103.5, 232, 157], style: "trays", front: [877, 26, 1137, 425], trays: columns([[905, 975], [987, 1057]], 102, 392), lights: down(1101, [116, 167, 218]), copy: [1112, 270], usb: [1106, 316], power: [1112, 362], rear: [1303, 27, 1560, 424], fans: [[1430, 175, 112]], lan: [[1340, 322], [1372, 322]], dc: [1340, 367], reset: [1380, 362], ports: [[1415, 340, 0], [1415, 362, 0]], esata: [[1490, 365]], lock: [1519, 325] },
  { key: "synology-ds720-plus", name: "DiskStation DS720+", year: 2020, size: [106, 223, 166], style: "trays", front: [5, 452, 258, 863], trays: columns([[35, 97], [110, 171]], 516, 794), lights: down(255, [545, 568, 592]), usb: [223, 755], power: [222, 814], rear: [425, 452, 678, 863], fans: [[548, 612, 107]], reset: [466, 747], lan: [[487, 747], [523, 747]], esata: [[495, 779]], dc: [490, 808], ports: [[618, 811, 0]], lock: [618, 747] },
  { key: "synology-ds418", name: "DiskStation DS418", year: 2017, size: [199, 223, 166], style: "trays", front: [846, 454, 1254, 806], trays: columns([[907, 963], [971, 1026], [1035, 1090], [1100, 1157]], 508, 747), lights: down(1251, [532, 552, 573, 594, 614]), usb: [1223, 713], power: [1222, 765], rear: [1264, 453, 1676, 808], fans: [[1372, 592, 92], [1565, 592, 92]], reset: [1299, 706], lan: [[1320, 707], [1346, 707]], ports: [[1321, 737, 0]], dc: [1321, 760], lock: [1550, 710] },
  { key: "synology-ds418j", name: "DiskStation DS418j", year: 2017, size: [168, 230, 184], ...ribbed, front: [9, 890, 373, 1296], lights: along(1050, [49, 103, 249, 277, 304, 331]), power: [190, 1050], rear: [429, 890, 800, 1297], fans: [[525, 1075, 72], [702, 1075, 72]], grille: "hex", dc: [503, 1265], lan: [[586, 1265]], ports: [[632, 1252, 0], [632, 1271, 0]], lock: [748, 952] },
  { key: "synology-ds420j", name: "DiskStation DS420j", year: 2020, size: [168, 230, 184], ...ribbed, front: [857, 894, 1237, 1290], lights: along(1050, [901, 958, 1110, 1139, 1167, 1195]), power: [1047, 1050], rear: [1274, 890, 1660, 1282], fans: [[1346, 1073, 75], [1537, 1073, 75]], grille: "hex", dc: [1352, 1252], lan: [[1440, 1252]], ports: [[1488, 1241, 0], [1488, 1258, 0]], lock: [1611, 950] },
  { key: "synology-ds420-plus", name: "DiskStation DS420+", year: 2020, size: [199, 223, 166], ...four(6, 1323), ...fourRear, ports: [[483, 1602, 0]] },
  { key: "synology-ds920-plus", name: "DiskStation DS920+", year: 2020, size: [199, 223, 166], ...four(848, 1325), rear: [1269, 1327, 1676, 1672], fans: [[1376, 1462, 92], [1557, 1462, 92]], reset: [1303, 1573], lan: along(1573, [1322, 1352]), esata: [[1329, 1601]], dc: [1325, 1625], ports: [[1548, 1628, 0]], lock: [1631, 1578] },
  { key: "synology-ds1019-plus", name: "DiskStation DS1019+", year: 2019, size: [230, 223, 166], ...five([5, 22, 414, 326], [[61, 106], [116, 161], [171, 216], [227, 271], [282, 327]], 67, 276), lights: down(411, [89, 107, 125, 142, 160, 178]), usb: [386, 245], power: [386, 289], rear: [425, 21, 834, 326], fans: [[527, 137, 78], [706, 137, 78]], lan: [[475, 239], [496, 239]], reset: [455, 239], esata: [[478, 263]], dc: [472, 284], ports: [[671, 287, 0]], lock: [671, 240] },
  { key: "synology-ds1520-plus", name: "DiskStation DS1520+", year: 2020, size: [230, 223, 166], ...five([850, 22, 1250, 318], [[894, 940], [958, 1003], [1012, 1057], [1067, 1111], [1121, 1165]], 64, 268), lights: down(1247, [86, 103, 121, 138, 156, 173]), usb: [1222, 239], power: [1222, 281], rear: [1270, 22, 1672, 318], fans: [[1365, 135, 76], [1545, 135, 76]], esata: [[1322, 228], [1322, 249]], dc: [1320, 272], lan: along(272, [1368, 1391, 1418, 1444]), ports: [[1471, 271, 1]], reset: [1486, 281], lock: [1510, 237] },
  { key: "synology-ds1618-plus", name: "DiskStation DS1618+", year: 2018, size: [282, 243, 166], style: "strip", front: [31, 441, 389, 651], trays: columns([[89, 125], [130, 165], [170, 205], [209, 244], [249, 284], [289, 325]], 472, 632), lights: along(459, [132, 162, 242, 258, 273, 288]), power: [209, 459], usb: [360, 645], rear: [450, 443, 810, 657], fans: [[574, 543, 50], [689, 543, 50]], mains: [482, 548], lock: [489, 597], lan: along(631, [569, 587, 604, 622]), ports: [[658, 634, 0], [691, 634, 0]], expansion: [[495, 635], [734, 635]] },
  { key: "synology-ds1621-plus", name: "DiskStation DS1621+", year: 2020, size: [282, 243, 166], ...six, lights: along(855, [120, 155, 265, 283, 301, 318]), usb: [383, 1070], rear: [425, 834, 835, 1078], fans: [[561, 948, 58], [700, 948, 58]], mains: [462, 955], lock: [470, 1012], lan: along(1052, [549, 575, 601, 627]), ports: [[478, 1054, 0], [515, 1054, 0]], expansion: [[688, 1055], [748, 1055]] },
  { key: "synology-ds1621xs-plus", name: "DiskStation DS1621xs+", year: 2020, size: [282, 243, 166], ...six, lights: along(855, [120, 155, 265, 283, 301]), usb: [383, 1070], rear: [425, 834, 835, 1078], fans: [[561, 948, 58], [700, 948, 58]], mains: [462, 955], lock: [470, 1012], lan: [[561, 1052], [595, 1050], [627, 1050]], ports: [[478, 1054, 0], [515, 1054, 0]], expansion: [[688, 1055], [748, 1055]] },
  { key: "synology-ds1819-plus", name: "DiskStation DS1819+", year: 2018, size: [343, 236, 166], style: "strip", front: [845, 836, 1256, 1036], trays: columns([[901, 934], [939, 972], [976, 1009], [1014, 1047], [1052, 1085], [1090, 1122], [1127, 1160], [1165, 1198]], 866, 1008), lights: along(853, [975, 1005, 1081, 1096, 1110, 1125]), power: [1050, 853], usb: [1229, 1030], rear: [1267, 836, 1678, 1036], fans: [[1390, 925, 58], [1530, 925, 58]], mains: [1298, 936], lock: [1297, 983], lan: along(1013, [1401, 1419, 1436, 1454]), ports: [[1495, 1018, 0], [1521, 1018, 0], [1548, 1018, 0]], expansion: [[1330, 1018], [1592, 1018]] },
  {
    key: "synology-ds2419-plus", name: "DiskStation DS2419+", year: 2018, size: [300, 340, 270], style: "strip", front: [5, 1241, 418, 1627],
    trays: [1342, 1385, 1427, 1470, 1512, 1554].flatMap((y) => [[42, 204, y, y + 37] as const, [218, 377, y, y + 37] as const]),
    lights: along(1291, [122, 161, 254, 280, 306, 333]), power: [210, 1291], rear: [424, 1241, 835, 1627], fans: [[513, 1473, 75], [660, 1473, 75]], mains: [745, 1595], lock: [697, 1320], ports: [[808, 1357, 1], [819, 1357, 1]], serial: [799, 1408], expansion: [[817, 1483]], lan: down(812, [1522, 1540, 1558, 1576]),
  },
  { key: "synology-ds620slim", name: "DiskStation DS620slim", year: 2018, size: [151, 175, 121], style: "strip", front: [935, 1271, 1148, 1452], trays: columns([[959, 981], [987, 1009], [1016, 1038], [1044, 1066], [1075, 1097], [1103, 1125]], 1307, 1414), lights: along(1293, [975, 1002, 1081, 1107]), power: [1041, 1292], rear: [1365, 1270, 1578, 1452], fans: [[1472, 1346, 50]], dc: [1398, 1423], lan: [[1424, 1423], [1454, 1423]], lock: [1479, 1423], reset: [1496, 1429], ports: [[1515, 1426, 0], [1543, 1426, 0]] },
];

/** The sockets of a row, as the catalogue counts them. */
export const nasSockets = (row: NasRow): Record<string, number> => ({
  "usb-a": row.ports.length + (row.usb ? 1 : 0),
  ethernet: row.lan.length,
  power: 1,
  ...(row.esata ? { esata: row.esata.length } : {}),
});
