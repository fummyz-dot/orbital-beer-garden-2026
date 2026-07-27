export type ConceptParagraph = {
  lines: readonly string[];
  variant?: "lead" | "statement";
};

export type ResearchMetric = {
  label: string;
  value: string;
  icon?: "alien" | "rocket";
};

export const conceptParagraphs: readonly ConceptParagraph[] = [
  {
    variant: "lead",
    lines: [
      "空を見上げながら飲むビールが",
      "美味しいのであれば、",
      "宇宙から地球を見下ろしながら飲むビールは、",
      "最高ではないか。",
    ],
  },
  {
    lines: ["そして、地球の夏はもはや暑すぎる。"],
  },
  {
    variant: "statement",
    lines: ["せめて夏だけでも、脱地球。"],
  },
  {
    lines: [
      "それが人類にとって、",
      "壮大なプロジェクトの第一歩になれば。",
    ],
  },
  {
    lines: ["私たちは、", "そんな単純な問いから始まりました。"],
  },
  {
    lines: [
      "5年にわたる研究開発。",
      "延べ2,800回におよぶ乾杯実験。",
      "無重力環境における泡の挙動分析。",
      "そして、船外へ流出した枝豆の回収。",
    ],
  },
  {
    lines: [
      "数々の課題を乗り越え、",
      "地上400kmに人類初の宇宙ビアガーデンが誕生しました。",
    ],
  },
  {
    lines: [
      "専用ロケットで宇宙へ向かい、",
      "スペースステーションへドッキング。",
    ],
  },
  {
    lines: [
      "青く輝く地球を眺めながら、",
      "冷たい生ビールとスペースBBQを楽しむ。",
    ],
  },
  {
    lines: [
      "さらに、特別な宇宙服と透明ヘルメットを装着し、",
      "安全ホースでステーションとつながれながら、",
      "宇宙空間へ直接飛び出す30分限定の船外テラス体験もご用意しました。",
    ],
  },
  {
    variant: "statement",
    lines: ["乾杯に重力は必要ありません。"],
  },
  {
    lines: ["必要なのは、", "冷えたビールと、", "地球へ帰る意思だけです。"],
  },
  {
    variant: "statement",
    lines: ["今年の夏は、", "地球の外でお待ちしています。"],
  },
];

export const orbitalResearch: readonly ResearchMetric[] = [
  { label: "軌道上乾杯実験", value: "2,800回" },
  { label: "船外ビール提供試験", value: "486回" },
  { label: "無重力枝豆捕獲率", value: "99.2%" },
  { label: "BBQトング回収率", value: "100%" },
  {
    label: "異星系のお客様からの問い合わせ",
    value: "3件",
    icon: "alien",
  },
  { label: "地球への帰還率", value: "現在100%" },
];
