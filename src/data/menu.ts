export const foodItems = [
  "地球産枝豆",
  "無重力カプレーゼ",
  "国産牛サーロイン",
  "骨付きスペースポーク",
  "軌道上スモークソーセージ",
  "火星風スパイスチキン",
  "地球産グリル野菜",
  "無重力焼きそば",
  "大気圏突入アイスクリーム",
];

export const drinkItems = [
  { name: "地球一周ラガー", english: "" },
  { name: "ゼログラビティIPA", english: "" },
  { name: "ブラックホール・スタウト", english: "" },
  {
    name: "大気圏突破ハイボール",
    english: "",
  },
  { name: "月面レモンサワー", english: "" },
  { name: "白ワイン", english: "" },
  { name: "赤ワイン", english: "" },
  { name: "ノンアルコールビール", english: "" },
  { name: "帰還確認ウォーター", english: "" },
];

export type SignatureMenuItem = {
  id: "caprese" | "sausage" | "lager" | "stout";
  name: string;
  english: string;
  description: string;
};

export const signatureMenuItems: SignatureMenuItem[] = [
  {
    id: "caprese",
    name: "無重力カプレーゼ",
    english: "ZERO-G CAPRESE",
    description:
      "オリーブオイルの球体は、追いかけずにお召し上がりください。",
  },
  {
    id: "sausage",
    name: "軌道上スモークソーセージ",
    english: "ORBITAL SMOKED SAUSAGE",
    description: "煙は軌道計算済み。香りだけ先に到着します。",
  },
  {
    id: "lager",
    name: "地球一周ラガー",
    english: "EARTH ORBIT LAGER",
    description:
      "一周する前に飲み切っても、運航上の問題はありません。",
  },
  {
    id: "stout",
    name: "ブラックホール・スタウト",
    english: "BLACK HOLE STOUT",
    description:
      "泡まで吸い込まれそうな濃厚さ。ジョッキは戻ります。",
  },
];
