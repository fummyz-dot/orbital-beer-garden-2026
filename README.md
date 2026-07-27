# ORBITAL BEER GARDEN 2026

仲間内のイベントを目的に制作した、架空の地球低軌道ビアガーデン公式サイトです。高級旅行・ホテル・民間宇宙旅行会社のようなトーンで、地上400kmのスペースBBQ体験を紹介する縦長の1ページサイトになっています。

このプロジェクトは架空のサービスです。掲載施設・料金・運航情報・サービス・運営会社は実在せず、実際の予約・決済・個人情報送信機能もありません。

## 技術構成

- React
- TypeScript
- Vite
- CSS（カスタムプロパティ・レスポンシブ対応）
- Cloudflare Workers Static Assets
- Wrangler
- npm

外部UIライブラリ、外部フォント、外部API、外部CDNは使用していません。正式画像が未配置の状態では、ヒーローや各画像枠のCSSビジュアルがフォールバックとして表示されます。

## セットアップ

Node.js 20以上とnpmを用意し、プロジェクトルートで次を実行します。

```bash
npm install
```

## 開発サーバー

```bash
npm run dev
```

Viteの起動後、ターミナルに表示されるローカルURLをブラウザで開いてください。通常は `http://localhost:5173` です。

## 品質確認とビルド

```bash
npm run typecheck
npm run lint
npm run build
```

本番向けファイルは `dist/` に生成されます。ローカルで本番ビルドを確認する場合は次を実行します。

```bash
npm run preview
```

## Cloudflare Workersへのデプロイ

`wrangler.jsonc` はWorkers Static Assets向けに設定済みです。未ログインの場合は認証後、デプロイします。

```bash
npx wrangler login
npm run deploy
```

`npm run deploy` はビルド後に `wrangler deploy` を実行します。初回デプロイではCloudflareアカウントやWorker名の確認が表示される場合があります。

デプロイ前にアップロード内容だけを検証したい場合:

```bash
npm run build
npx wrangler deploy --dry-run
```

### workers.devへの公開

Cloudflare Dashboardで対象Workerの `workers.dev` サブドメインを有効にしておくと、`wrangler deploy` 後に `https://orbital-beer-garden-2026.<subdomain>.workers.dev` の形式で公開されます。実際のURLはデプロイ時のWrangler出力で確認してください。

### 独自ドメイン設定時の注意

- Cloudflare DashboardのWorkers & Pagesから対象Workerを開き、Custom Domainsでドメインを関連付けます。
- 既存DNSレコードや他サービスのルートと競合しないことを確認してください。
- 本サイトは架空サービスのため、公開時もフッターの架空サイト表記を削除しないでください。
- 広く検索流入させない方針のため、`index.html` に `noindex, nofollow` を設定しています。意図せず削除しないでください。
- OGP URLを絶対URLで運用する場合は、公開ドメイン決定後に `index.html` のメタデータを更新してください。

## コンテンツの変更場所

テキストや料金などの繰り返しコンテンツは `src/data/` に分離しています。

- ニュース: `src/data/news.ts`
- 料金プラン: `src/data/plans.ts`
- FAQ: `src/data/faq.ts`
- FOOD & DRINK: `src/data/menu.ts`
- ナビゲーション、運航状況、特徴、体験フロー、キャンペーン、施設情報: `src/data/content.ts`

コンセプトなど固有レイアウトと密接な文章は、該当する `src/components/` 内で管理しています。

## 画像の差し替え方法

画像パス、alt、表示寸法、トリミング位置、クレジットはすべて `src/data/images.ts` で管理します。各コンポーネントへパスを追加する必要はありません。

画像は同じベース名のAVIFとWebPを両方用意し、次の場所へ配置してください。ファイルを置いて再ビルドすると、CSSフォールバックの上に自動表示されます。

| セクション | 配置ファイル（拡張子は `.avif` / `.webp`） | 推奨サイズ | 比率 |
| --- | --- | ---: | ---: |
| HERO | `public/images/hero/orbital-beer-garden-hero-v2` | 1672 × 941 | 16:9 |
| CONCEPT | `public/images/concept/cheers-in-space` | 1500 × 1000 | 3:2 |
| FEATURE 01 | `public/images/features/feature-rocket-v2` | 1500 × 1000 | 3:2 |
| FEATURE 02 | `public/images/features/feature-terrace` | 1500 × 1000 | 3:2 |
| FEATURE 03 | `public/images/features/feature-space-bbq` | 1500 × 1000 | 3:2 |
| EXPERIENCE 搭乗 | `public/images/experience/experience-boarding` | 1500 × 1000 | 3:2 |
| EXPERIENCE ドッキング | `public/images/experience/experience-docking` | 1500 × 1000 | 3:2 |
| EXPERIENCE エアロック | `public/images/experience/experience-airlock` | 1500 × 1000 | 3:2 |
| FOOD | `public/images/food/orbital-bbq` | 1400 × 1050 | 4:3 |
| DRINK | `public/images/food/orbital-draft-beer-v2` | 1400 × 1050 | 4:3 |
| PREMIUM PLAN | `public/images/plans/premium-earth-view` | 1400 × 1050 | 4:3 |
| PRIVATE PLAN | `public/images/plans/private-station` | 1400 × 1050 | 4:3 |
| CAMPAIGN | `public/images/campaign/earth-photo-session` | 1500 × 1000 | 3:2 |

### 正式画像の取り込み状況

画像台帳の14点はすべて正式画像を配置済みです。元PNGは `assets-source/` に保管し、公開用ファイルはSharpでAVIF（quality 58）とWebP（quality 82）へ変換しています。元画像の解像度と構図は維持し、表示枠内のトリミングだけを `src/data/images.ts` の `objectPosition` で管理します。

HERO画像は、`assets-source/orbital-beer-garden-hero-New.png` から `public/images/hero/orbital-beer-garden-hero-v2.avif` / `.webp` を生成しています。透明ドーム内の乾杯グループに宇宙人を加え、前景の生ビールとBBQを強調しつつ、左側にコピー用の暗い余白を確保した構図です。旧元画像 `assets-source/orbital-beer-garden-hero.png` は比較・保管用として残しています。

FEATURE 01のロケット画像は、`assets-source/orbital-beer-garden-Rocket-New.png` から `public/images/features/feature-rocket-v2.avif` / `.webp` を生成しています。旧元画像 `assets-source/orbital-beer-garden-Rocket.png` は比較・保管用として残しています。

DRINKの生ビール画像は、`assets-source/orbital-beer-garden-beer-New.png` から `public/images/food/orbital-draft-beer-v2.avif` / `.webp` を生成しています。新画像ではジョッキの宇宙人マークと、宇宙を連想させる渦状の泡を追加しています。旧元画像 `assets-source/orbital-beer-garden-beer.png` は比較・保管用として残しています。

| 用途 | 元PNG | 公開用ファイル（拡張子は `.avif` / `.webp`） | objectPosition |
| --- | --- | --- | --- |
| HERO | `assets-source/orbital-beer-garden-hero-New.png` | `public/images/hero/orbital-beer-garden-hero-v2` | PC: `58% center` / Mobile: `70% center` |
| CONCEPT | `assets-source/orbital-beer-garden-cheers-in-space-New.png` | `public/images/concept/cheers-in-space` | PC: `center 42%` / Mobile: `center center` |
| FEATURE 01 | `assets-source/orbital-beer-garden-Rocket-New.png` | `public/images/features/feature-rocket-v2` | `center center` |
| FEATURE 02 | `assets-source/orbital-beer-garden-terrace.png` | `public/images/features/feature-terrace` | `center center` |
| FEATURE 03 | `assets-source/orbital-beer-garden-bbq.png` | `public/images/features/feature-space-bbq` | `center 45%` |
| EXPERIENCE 搭乗 | `assets-source/orbital-beer-garden-Boarding.png` | `public/images/experience/experience-boarding` | `center center` |
| EXPERIENCE ドッキング | `assets-source/orbital-beer-garden-Docking.png` | `public/images/experience/experience-docking` | `center center` |
| EXPERIENCE エアロック | `assets-source/orbital-beer-garden-Airlock.png` | `public/images/experience/experience-airlock` | `center 40%` |
| 船外テラス特別体験 | `assets-source/orbital-beer-garden-terrace-New.png` | `public/images/experience/extra-vehicular-beer-terrace` | PC / Mobile: `center center` |
| FOOD | `assets-source/orbital-beer-garden-GRILLE.png` | `public/images/food/orbital-bbq` | `center center` |
| DRINK | `assets-source/orbital-beer-garden-beer-New.png` | `public/images/food/orbital-draft-beer-v2` | `center 45%` |
| PREMIUM PLAN | `assets-source/orbital-beer-garden-PREMIUM-Plan.png` | `public/images/plans/premium-earth-view` | `center center` |
| PRIVATE PLAN | `assets-source/orbital-beer-garden-PRIVATE-Plan.png` | `public/images/plans/private-station` | `center 42%` |
| CAMPAIGN | `assets-source/orbital-beer-garden-Birthday.png` | `public/images/campaign/earth-photo-session` | `center 38%` |

FOODの `orbital-bbq` は、FEATURE 03の体験シーン画像とは分離し、料理単体の `orbital-beer-garden-GRILLE.png` から生成しています。

正式OGP画像 `public/images/og/orbital-beer-garden-og.png` は未作成です。配置されるまでは `/og-placeholder.svg` を使用します。モバイル専用画像は現在不要ですが、将来必要になった場合は後述の方法で追加できます。

### 船外テラス特別体験の画像

`src/components/ExtraVehicularTerrace.tsx` の船外テラス特別体験には、専用台帳項目 `siteImages.experience.extraVehicularTerrace` を使用します。元PNGは `assets-source/orbital-beer-garden-terrace-New.png`、公開画像は `public/images/experience/extra-vehicular-beer-terrace.avif` / `.webp` です。通常のFEATURE 02は引き続き `siteImages.features.terrace` を参照し、画像を別管理しています。

CONCEPTの宇宙での乾杯画像は `assets-source/orbital-beer-garden-cheers-in-space-New.png` から既存の `public/images/concept/cheers-in-space.avif` / `.webp` を再生成しました。新画像には宇宙人が登場するため、altも画像内容に合わせて更新しています。

画像枠には寸法と `aspect-ratio` があらかじめ設定されているため、画像の読み込み前後でレイアウトが大きく移動しない構成です。ヒーローだけは `loading="eager"` と `fetchPriority="high"`、それ以外は `loading="lazy"` と `decoding="async"` を使用します。

### altとトリミング位置

- altの変更: `src/data/images.ts` の各画像の `alt`
- PCのトリミング位置: 同ファイルの `objectPosition`
- モバイルのトリミング位置: 同ファイルの `mobileObjectPosition`
- 想定表示寸法: 同ファイルの `width` / `height`
- 撮影者表記の管理: 同ファイルの `credit`

`objectPosition` はCSSの `object-position` と同じ形式です。例: `"65% center"`、`"center 35%"`。

モバイルでさらに転送量を抑える場合は、同じ構図の幅違い画像を用意し、画像台帳へ `avifSrcSet` / `webpSrcSet` を追加できます。`ResponsiveImage`は各セクションで指定済みの `sizes` と組み合わせ、画面に適した候補をブラウザへ選択させます。

```ts
avifSrcSet:
  "/images/features/feature-rocket-v2-768.avif 768w, /images/features/feature-rocket-v2.avif 1500w",
webpSrcSet:
  "/images/features/feature-rocket-v2-768.webp 768w, /images/features/feature-rocket-v2.webp 1500w",
```

小さい候補ファイルをまだ配置していない段階では、`srcSet`を追加しないでください。未配置の候補を宣言すると余分な失敗リクエストが発生します。

### モバイル専用ヒーロー画像

モバイル専用素材を使用する場合は、次の2ファイルを追加します。

```text
public/images/hero/orbital-beer-garden-hero-v2-mobile.avif
public/images/hero/orbital-beer-garden-hero-v2-mobile.webp
```

その後、`src/data/images.ts` の `siteImages.hero` に次を追加してください。

```ts
mobileAvifSrc: "/images/hero/orbital-beer-garden-hero-v2-mobile.avif",
mobileWebpSrc: "/images/hero/orbital-beer-garden-hero-v2-mobile.webp",
mobileObjectPosition: "center center",
```

`ResponsiveImage`が767px以下でモバイル素材を優先します。モバイル素材を設定しない場合は、PCと同じ画像を `mobileObjectPosition` でトリミングします。

### OGP画像

正式OGP画像は次のパスへ、1200 × 630pxのPNGとして配置します。

```text
public/images/og/orbital-beer-garden-og.png
```

未配置中は `/og-placeholder.svg` が使用されます。Viteのビルド処理が正式PNGの有無を判定するため、正式画像を配置して開発サーバーを再起動、または再ビルドするだけで `og:image` が自動的に正式パスへ切り替わります。

公開ドメイン確定後は、SNSクローラー向けに絶対URLへ変更することを推奨します。OGPの正式パスとフォールバック情報は `src/data/images.ts` の `ogImage` にも記録しています。

### 画像変換例

Sharp CLIを一時実行して、元画像からWebPとAVIFを生成する例です。

```bash
npx sharp-cli -i source.png -o public/images/hero/orbital-beer-garden-hero-v2.webp webp --quality 82
npx sharp-cli -i source.png -o public/images/hero/orbital-beer-garden-hero-v2.avif avif --quality 58
```

先に1920 × 1080へトリミングする場合:

```bash
npx sharp-cli -i source.png -o /tmp/orbital-hero.png resize 1920 1080 --fit cover
npx sharp-cli -i /tmp/orbital-hero.png -o public/images/hero/orbital-beer-garden-hero-v2.webp webp --quality 82
npx sharp-cli -i /tmp/orbital-hero.png -o public/images/hero/orbital-beer-garden-hero-v2.avif avif --quality 58
```

変換後はブラウザで人物、地球、料理などの主要被写体がPC・スマートフォン双方で切れていないことを確認してください。

## 予約ボタンについて

すべての予約ボタンは説明モーダルを開くだけです。外部通信、フォーム送信、決済、個人情報の保存は行いません。モーダルはフォーカストラップ、Escapeキーでの終了、背景スクロールの抑止に対応しています。

## アクセシビリティとモーション

- セマンティックな見出し・セクション構造
- スキップリンク
- キーボード操作とフォーカス表示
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
├── images/        # 正式画像、画像フォールバック
├── favicon.svg
└── og-placeholder.svg
wrangler.jsonc
```
