# ORBITAL BEER GARDEN 2026

地上400kmの宇宙ビアガーデン体験を紹介する、架空のイベントサイトです。高級旅行・ホテル・民間宇宙旅行会社を思わせるトーンで制作した、レスポンシブ対応の1ページサイトです。

## Live Demo

https://orbital-beer-garden-2026.web-tools-jp.workers.dev/

> 本サイトは架空のイベントサイトです。
>
> 実際の予約、決済、サービス提供は行っていません。

## 技術構成

- React
- TypeScript
- Vite
- CSS（カスタムプロパティ・レスポンシブ対応）
- Cloudflare Workers Static Assets
- Wrangler
- npm

外部UIライブラリ、外部フォント、外部API、外部CDNは使用していません。画像が読み込めない場合は、透明SVGとCSSビジュアルがフォールバックとして表示されます。

## セットアップ

Node.js 20以上とnpmを用意し、プロジェクトルートで実行します。

```bash
npm install
npm run dev
```

Viteの起動後、ターミナルに表示されるローカルURLをブラウザで開いてください。

## 品質確認とビルド

```bash
npm run typecheck
npm run lint
npm run build
```

本番向けファイルは `dist/` に生成されます。ローカルで確認する場合は `npm run preview` を実行します。

## Cloudflare Workersへのデプロイ

`wrangler.jsonc` はWorkers Static Assets向けに設定済みです。

```bash
npx wrangler login
npm run deploy
```

アップロード内容だけを確認する場合は、`npx wrangler deploy --dry-run` を使用できます。広く検索流入させない方針のため、`index.html` の `noindex, nofollow` は維持してください。

## コンテンツ管理

繰り返し使用するコンテンツは `src/data/` に分離しています。

- ニュース: `src/data/news.ts`
- 料金プラン: `src/data/plans.ts`
- FAQ: `src/data/faq.ts`
- FOOD & DRINK: `src/data/menu.ts`
- ナビゲーション、運航状況、特徴、体験フロー、キャンペーン、施設情報: `src/data/content.ts`

固有レイアウトと密接な文章は、該当する `src/components/` 内で管理しています。

## 画像管理

元画像はローカル環境で管理し、Gitリポジトリには含めません。公開用画像は `public/images/` 以下のAVIFとWebPを使用します。画像パス、alt、表示寸法、`objectPosition`、クレジットは `src/data/images.ts` で一元管理しているため、コンポーネントへ画像パスを直接追加する必要はありません。

| セクション | 公開用ファイル（拡張子は `.avif` / `.webp`） | 推奨サイズ | 比率 |
| --- | --- | ---: | ---: |
| HERO | `public/images/hero/orbital-beer-garden-hero-v2` | 1672 × 941 | 16:9 |
| CONCEPT | `public/images/concept/cheers-in-space` | 1500 × 1000 | 3:2 |
| FEATURE 01 | `public/images/features/feature-rocket-v2` | 1500 × 1000 | 3:2 |
| FEATURE 02 | `public/images/features/feature-terrace` | 1500 × 1000 | 3:2 |
| FEATURE 03 | `public/images/features/feature-space-bbq` | 1500 × 1000 | 3:2 |
| EXPERIENCE 搭乗 | `public/images/experience/experience-boarding` | 1500 × 1000 | 3:2 |
| EXPERIENCE ドッキング | `public/images/experience/experience-docking` | 1500 × 1000 | 3:2 |
| EXPERIENCE エアロック | `public/images/experience/experience-airlock` | 1500 × 1000 | 3:2 |
| 船外テラス特別体験 | `public/images/experience/extra-vehicular-beer-terrace` | 1500 × 1000 | 3:2 |
| FOOD | `public/images/food/orbital-bbq` | 1400 × 1050 | 4:3 |
| DRINK | `public/images/food/orbital-draft-beer-v2` | 1400 × 1050 | 4:3 |
| SIGNATURE MENU 無重力カプレーゼ | `public/images/food/menu/zero-gravity-caprese` | 1448 × 1086 | 4:3 |
| SIGNATURE MENU 軌道上スモークソーセージ | `public/images/food/menu/orbital-smoked-sausage` | 1448 × 1086 | 4:3 |
| SIGNATURE MENU 地球一周ラガー | `public/images/food/menu/earth-orbit-lager` | 1448 × 1086 | 4:3 |
| SIGNATURE MENU ブラックホール・スタウト | `public/images/food/menu/black-hole-stout` | 1448 × 1086 | 4:3 |
| PREMIUM PLAN | `public/images/plans/premium-earth-view` | 1400 × 1050 | 4:3 |
| PRIVATE PLAN | `public/images/plans/private-station` | 1400 × 1050 | 4:3 |
| CAMPAIGN | `public/images/campaign/earth-photo-session` | 1500 × 1000 | 3:2 |
| 出発ターミナル | `public/images/access/orbital-beer-garden-terminal` | 1672 × 941 | 16:9 |

ヒーローは `loading="eager"` と `fetchPriority="high"`、その他の管理画像は `loading="lazy"` と `decoding="async"` を使用します。トリミング位置は `src/data/images.ts` の `objectPosition` と `mobileObjectPosition` で調整してください。

Sharp CLIでWebPとAVIFを生成する一般例:

```bash
npx sharp-cli -i path/to/source.png -o public/images/path/image.webp webp --quality 82
npx sharp-cli -i path/to/source.png -o public/images/path/image.avif avif --quality 58
```

正式OGP画像は `public/images/og/orbital-beer-garden-og.png` に1200 × 630pxのPNGとして配置します。未配置の場合は、Viteのビルド処理が `/og-placeholder.svg` へフォールバックします。

## 予約ボタン

すべての予約ボタンは説明モーダルを開くだけです。外部通信、フォーム送信、決済、個人情報の保存は行いません。モーダルはフォーカストラップ、Escapeキーでの終了、背景スクロールの抑止に対応しています。

## アクセシビリティ

- セマンティックな見出し・セクション構造
- スキップリンクとキーボードフォーカス表示
- モバイルメニューのARIA属性
- FAQの `aria-expanded` / `aria-controls`
- 予約モーダルのフォーカストラップとEscapeキー操作
- `prefers-reduced-motion` 対応

## 主要ファイル

```text
src/
├── components/    # ページセクション、ResponsiveImage、UI
├── data/          # ニュース、料金、FAQ、画像台帳など
├── styles/        # デザイントークンとグローバルCSS
├── App.tsx
└── main.tsx
public/
├── images/        # 公開用画像、画像フォールバック
├── favicon.svg
└── og-placeholder.svg
wrangler.jsonc
```

## License

ソースコードは [MIT License](./LICENSE) のもとで公開しています。

画像、ロゴ、文章、キャラクター、その他のブランド素材はMIT Licenseの対象外です。詳細は [ASSET_LICENSE.md](./ASSET_LICENSE.md) を参照してください。
