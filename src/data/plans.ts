export type Plan = {
  name: string;
  englishName: string;
  price: string;
  unit: string;
  description: string;
  recommended?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    name: "スタンダード軌道プラン",
    englishName: "STANDARD ORBIT PLAN",
    price: "8,000,000",
    unit: "円 ／ 1名",
    description: "初めての軌道上ディナーに必要なすべてを備えた基本プラン。",
    recommended: true,
    features: [
      "専用ロケット往復",
      "スペースステーション利用",
      "船外活動用装備",
      "スペースBBQ",
      "飲み放題90分",
      "地球観賞席",
      "帰還カプセル",
      "記念写真1枚",
    ],
  },
  {
    name: "プレミアム地球眺望プラン",
    englishName: "PREMIUM EARTH VIEW PLAN",
    price: "12,800,000",
    unit: "円 ／ 1名",
    description: "地球側の特等席と専属撮影を含む、より上質な軌道体験。",
    features: [
      "スタンダード軌道プランの全内容",
      "地球側優先席",
      "飲み放題120分",
      "高級食材コース",
      "専属撮影スタッフ",
      "乾杯動画",
      "宇宙服への名前刺繍",
    ],
  },
  {
    name: "プライベート・ステーションプラン",
    englishName: "PRIVATE STATION PLAN",
    price: "120,000,000",
    unit: "円 ／ 最大8名",
    description: "大切なゲストだけで過ごす、ステーション完全貸切プラン。",
    features: [
      "ステーション貸切",
      "ロケット貸切",
      "専属宇宙飛行士",
      "オリジナルメニュー",
      "BGM指定",
      "地球ライブ中継",
      "幹事1名無料",
    ],
  },
];
