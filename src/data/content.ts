export const navigation = [
  { label: "コンセプト", href: "#concept" },
  { label: "体験の流れ", href: "#experience" },
  { label: "料金プラン", href: "#plan" },
  { label: "料理・ドリンク", href: "#food-drink" },
  { label: "よくある質問", href: "#faq" },
  { label: "開催情報", href: "#information" },
];

export const statusItems = [
  { label: "地上天候", value: "晴天", english: "CLEAR" },
  {
    label: "軌道上天候",
    value: "常時晴天",
    english: "ALWAYS CLEAR",
  },
  {
    label: "ドッキング状況",
    value: "ドッキング可能",
    english: "AVAILABLE",
  },
  {
    label: "地球観賞状況",
    value: "観賞条件：良好",
    english: "EXCELLENT",
  },
  { label: "BBQ設備", value: "正常", english: "NORMAL" },
  { label: "ビール残量", value: "98.7%", english: "REMAINING" },
];

export const features = [
  {
    number: "01",
    title: "専用ロケットで地球低軌道へ",
    description:
      "国内宇宙港から専用ロケット「HOPPER-01」に搭乗。打ち上げから約12分で地球低軌道へ到達します。",
    visual: "rocket",
    visualLabel: "地球低軌道へ向かう専用ロケットの抽象図",
  },
  {
    number: "02",
    title: "地球を一望する船外特設テラス",
    description:
      "二重の安全ケーブルで座席と接続された、地上400kmの完全予約制オープンテラスです。",
    visual: "terrace",
    visualLabel: "地球を望む船外特設テラスの抽象図",
  },
  {
    number: "03",
    title: "無重力対応スペースBBQ",
    description:
      "食材や調理器具の飛散を防止する専用設備を使用。加圧ジョッキで生ビールとBBQを楽しめます。",
    visual: "bbq",
    visualLabel: "無重力対応スペースBBQ設備の抽象図",
  },
];

export const extraVehicularTerrace = {
  description: [
    "特別な宇宙服と透明ヘルメットを装着し、安全ホースでステーションと接続された状態で、宇宙空間をよりダイレクトに感じられる30分限定の特別サービスです。",
    "まるで船外作業のような非日常の風景の中、専用ビールホルダー付きジョッキを片手に、地球を眺めながら宇宙空間をお楽しみいただけます。",
  ],
  requirements: [
    "参加者は全員、安全ホースにより常時接続されます",
    "専用宇宙服および透明ヘルメットを着用いただきます",
    "ビールは船外活動対応ジョッキで提供されます",
    "体験時間は30分限定です",
    "定員制・完全予約制です",
  ],
  included: [
    "特別宇宙服レンタル",
    "透明ヘルメット",
    "安全ホース接続",
    "船外ビール1杯",
    "記念撮影1枚",
    "緊急回収対応",
  ],
  cautions: [
  "強く引っ張り合わないでください",
  "ホースを使った追いかけっこは禁止です",
  "乾杯時は接続方向をご確認ください",
  "宇宙空間での「ちょっとあっち行ってくる」はできません",
  "スタッフが危険と判断した場合、水提供モードへ切り替わります",
  ],
} as const;

export const experienceSteps = [
  { number: "01", title: "宇宙港へ集合", time: "T−180 MIN" },
  { number: "02", title: "安全説明・宇宙服調整", time: "T−120 MIN" },
  { number: "03", title: "専用ロケット打ち上げ", time: "T±00 MIN" },
  {
    number: "04",
    title: "スペースステーションへドッキング",
    time: "T＋18 MIN",
  },
  { number: "05", title: "船外特設テラスへ移動", time: "T＋45 MIN" },
  { number: "06", title: "スペースBBQ・飲み放題", time: "90 MIN" },
  { number: "07", title: "地球へ帰還", time: "T＋240 MIN" },
];

export const campaigns = [
  {
    number: "01",
    title: "早期軌道予約特典",
    englishTitle: "EARLY ORBIT DISCOUNT",
    badge: "期間限定",
    lead: "打ち上げ60日前までのご予約で、",
    detail: "窓側席指定料金300,000円が無料。",
  },
  {
    number: "02",
    title: "8名グループミッション特典",
    englishTitle: "GROUP MISSION",
    badge: "グループ",
    lead: "8名様でのご予約で、",
    detail: "ミッションコマンダー1名分が無料。",
  },
  {
    number: "03",
    title: "宇宙誕生日記念プラン",
    englishTitle: "BIRTHDAY IN SPACE",
    badge: "記念日",
    lead: "誕生日を迎えるお客様には、",
    detail: "宇宙飛行士による祝辞と地球背景記念写真を提供。",
  },
];

export const information = [
  ["名称", "ORBITAL BEER GARDEN 2026"],
  ["開催期間", "2026年8月1日～2026年8月31日"],
  ["出発地", "ORBITAL GATE TOKYO 国内宇宙港 青海第2ターミナル"],
  ["営業時間", "1日2便　第1便 16:30出発 ／ 第2便 19:30出発"],
  ["滞在時間", "約6時間"],
  ["船外BBQ時間", "90分"],
  ["席数", "1便24席"],
  ["参加料金", "8,000,000円から"],
  ["対象", "20歳以上"],
  ["予約", "完全予約制"],
] as const;
