export type SiteImage = {
  id: string;
  avifSrc: string;
  webpSrc: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  fallbackSrc: string;
  mobileAvifSrc?: string;
  mobileWebpSrc?: string;
  alt: string;
  width: number;
  height: number;
  objectPosition: string;
  mobileObjectPosition?: string;
  credit: string;
  section: string;
};

const cssFallback = "/images/placeholders/transparent.svg";

export const siteImages = {
  hero: {
    id: "orbital-beer-garden-hero",
    avifSrc: "/images/hero/orbital-beer-garden-hero-v2.avif",
    webpSrc: "/images/hero/orbital-beer-garden-hero-v2.webp",
    fallbackSrc: cssFallback,
    alt: "青い地球を背景に、宇宙ステーションの透明ドーム型ビアガーデンで人々と宇宙人が乾杯し、手前に生ビールとBBQが並ぶ様子",
    width: 1672,
    height: 941,
    objectPosition: "58% center",
    mobileObjectPosition: "70% center",
    credit: "",
    section: "hero",
  },
  concept: {
    id: "cheers-in-space",
    avifSrc: "/images/concept/cheers-in-space.avif",
    webpSrc: "/images/concept/cheers-in-space.webp",
    fallbackSrc: cssFallback,
    alt: "青い地球を背景に、宇宙ステーションのビアガーデンで宇宙人と生ビールを掲げて乾杯する参加者",
    width: 1536,
    height: 1024,
    objectPosition: "center 42%",
    mobileObjectPosition: "center center",
    credit: "",
    section: "concept",
  },
  features: {
    rocket: {
      id: "feature-rocket",
      avifSrc: "/images/features/feature-rocket-v2.avif",
      webpSrc: "/images/features/feature-rocket-v2.webp",
      fallbackSrc: cssFallback,
      alt: "地上の宇宙港で打ち上げ準備を進めるビアガーデン専用ロケット",
      width: 1536,
      height: 1024,
      objectPosition: "center center",
      credit: "",
      section: "features",
    },
    terrace: {
      id: "feature-terrace",
      avifSrc: "/images/features/feature-terrace.avif",
      webpSrc: "/images/features/feature-terrace.webp",
      fallbackSrc: cssFallback,
      alt: "青い地球を望む、透明な加圧シールドで覆われた宇宙ステーションの船外特設テラス",
      width: 1536,
      height: 1024,
      objectPosition: "center center",
      credit: "",
      section: "features",
    },
    bbq: {
      id: "feature-space-bbq",
      avifSrc: "/images/features/feature-space-bbq.avif",
      webpSrc: "/images/features/feature-space-bbq.webp",
      fallbackSrc: cssFallback,
      alt: "宇宙ステーションの特設ビアガーデンで、専用設備を使ってBBQを楽しむ様子",
      width: 1536,
      height: 1024,
      objectPosition: "center 45%",
      credit: "",
      section: "features",
    },
  },
  experience: {
    boarding: {
      id: "experience-boarding",
      avifSrc: "/images/experience/experience-boarding.avif",
      webpSrc: "/images/experience/experience-boarding.webp",
      fallbackSrc: cssFallback,
      alt: "宇宙服を着用し、専用ロケットへの搭乗口へ向かう参加者",
      width: 1536,
      height: 1024,
      objectPosition: "center center",
      credit: "",
      section: "experience",
    },
    docking: {
      id: "experience-docking",
      avifSrc: "/images/experience/experience-docking.avif",
      webpSrc: "/images/experience/experience-docking.webp",
      fallbackSrc: cssFallback,
      alt: "青い地球を背景にスペースステーションへドッキングする専用ロケット",
      width: 1536,
      height: 1024,
      objectPosition: "center center",
      credit: "",
      section: "experience",
    },
    airlock: {
      id: "experience-airlock",
      avifSrc: "/images/experience/experience-airlock.avif",
      webpSrc: "/images/experience/experience-airlock.webp",
      fallbackSrc: cssFallback,
      alt: "スペースステーションのエアロックから船外特設テラスへ向かう参加者",
      width: 1536,
      height: 1024,
      objectPosition: "center 40%",
      credit: "",
      section: "experience",
    },
    extraVehicularTerrace: {
      id: "extra-vehicular-beer-terrace",
      avifSrc: "/images/experience/extra-vehicular-beer-terrace.avif",
      webpSrc: "/images/experience/extra-vehicular-beer-terrace.webp",
      fallbackSrc: cssFallback,
      alt: "透明ヘルメット付き宇宙服を着用し、安全ホースで接続されながら宇宙空間で生ビールを楽しむ参加者",
      width: 1536,
      height: 1024,
      objectPosition: "center center",
      mobileObjectPosition: "center center",
      credit: "",
      section: "experience",
    },
  },
  food: {
    bbq: {
      id: "orbital-bbq",
      avifSrc: "/images/food/orbital-bbq.avif",
      webpSrc: "/images/food/orbital-bbq.webp",
      fallbackSrc: cssFallback,
      alt: "美しく焼き上げられた肉、ソーセージ、野菜を盛り付けたスペースBBQ料理",
      width: 1536,
      height: 1024,
      objectPosition: "center center",
      credit: "",
      section: "food-drink",
    },
    draftBeer: {
      id: "orbital-draft-beer",
      avifSrc: "/images/food/orbital-draft-beer-v2.avif",
      webpSrc: "/images/food/orbital-draft-beer-v2.webp",
      fallbackSrc: cssFallback,
      alt: "青い地球を背景に、宇宙人マーク入りジョッキと宇宙を思わせる泡が印象的な冷えた生ビール",
      width: 1448,
      height: 1086,
      objectPosition: "center 45%",
      credit: "",
      section: "food-drink",
    },
  },
  plans: {
    premium: {
      id: "premium-earth-view",
      avifSrc: "/images/plans/premium-earth-view.avif",
      webpSrc: "/images/plans/premium-earth-view.webp",
      fallbackSrc: cssFallback,
      alt: "地球を一望できる特等席で生ビールとBBQを楽しむプレミアムプラン",
      width: 1536,
      height: 1024,
      objectPosition: "center center",
      credit: "",
      section: "plans",
    },
    private: {
      id: "private-station",
      avifSrc: "/images/plans/private-station.avif",
      webpSrc: "/images/plans/private-station.webp",
      fallbackSrc: cssFallback,
      alt: "貸切の船外ビアガーデンで仲間と乾杯するプライベートプラン",
      width: 1536,
      height: 1024,
      objectPosition: "center 42%",
      credit: "",
      section: "plans",
    },
  },
  campaign: {
    earthPhotoSession: {
      id: "earth-photo-session",
      avifSrc: "/images/campaign/earth-photo-session.avif",
      webpSrc: "/images/campaign/earth-photo-session.webp",
      fallbackSrc: cssFallback,
      alt: "青い地球を背景に仲間から誕生日を祝福される参加者の記念撮影",
      width: 1536,
      height: 1024,
      objectPosition: "center 38%",
      credit: "",
      section: "campaign",
    },
  },
} satisfies Record<string, SiteImage | Record<string, SiteImage>>;

export const ogImage = {
  id: "orbital-beer-garden-og",
  src: "/images/og/orbital-beer-garden-og.png",
  fallbackSrc: "/og-placeholder.svg",
  width: 1200,
  height: 630,
  section: "og",
};
