# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 開発環境の起動

```bash
# Docker コンテナ起動（PostgreSQL）
docker-compose up -d

# 依存インストール
bundle install
npm install

# DB セットアップ
bin/rails db:create db:migrate

# 開発サーバ起動（Rails + Vite を同時起動）
bin/dev
```

- Rails アプリ: http://localhost:3000
- Vite dev サーバ: http://localhost:3036

環境変数は `.env` を作成して設定する（`DATABASE_URL` など）。

**主なコマンド**:

```bash
# フロントエンドビルド（本番）
npm run build

# 全ページの事前描画（SSR 用ビルド → app/views/pages/_prerendered_<ページ名>.html を生成）
npm run prerender

# テスト
bundle exec rspec

# セキュリティ検査
bundle exec brakeman

# コードフォーマット
npx prettier --write "app/frontend/**/*.{ts,tsx,scss}"
```

## ディレクトリ構成

```
app/
├── controllers/                 # プレゼンテーション層（薄い Controller）
│   ├── application_controller.rb
│   ├── pages_controller.rb      # トップ・下層ページ（/safety・/guide/qr・/terms。React マウント先）
│   ├── redirects_controller.rb  # 短縮 URL リダイレクト
│   └── api/
│       ├── base_controller.rb   # API 共通基底クラス
│       └── urls_controller.rb   # POST /api/urls
├── models/                      # エンティティ（Active Record）
│   ├── shortened_url.rb
│   └── redirect_log.rb
├── services/                    # ビジネスロジック層
│   ├── shortened_url_service.rb
│   ├── redirect_log_service.rb
│   ├── crawler_service.rb
│   └── ip_address_service.rb
├── repositories/                # データアクセス層
│   ├── shortened_url_repository.rb
│   └── redirect_log_repository.rb
├── validators/                  # バリデーション層
│   └── shortened_url_validator.rb
├── exceptions/                  # カスタム例外クラス
├── frontend/                    # React + TypeScript（Vite で管理）
│   ├── entrypoints/
│   │   └── application.tsx      # Vite エントリポイント（React マウント / ハイドレーション）
│   ├── ssr/
│   │   └── ssr.tsx              # ビルド時の事前描画用エントリ（renderToString）
│   ├── components/              # React コンポーネント
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Article/             # 下層ページの枠（ロゴ・h1・本文・トップへの誘導）
│   │   ├── Faq/                 # よくある質問の一覧（トップと下層ページで共通）
│   │   ├── Icon/                # インライン SVG のアイコン（Material Icons Round と同じ形）
│   │   ├── Logo/                # tanshuku のロゴ
│   │   └── Main/
│   │       ├── index.tsx
│   │       ├── style.module.scss
│   │       ├── Form/
│   │       ├── Guide/           # tanshukuとは・使い方・よくある質問
│   │       └── Mv/
│   ├── pages/                   # ページコンポーネント
│   │   ├── index.ts             # ページ名とコンポーネントの対応（PAGES）
│   │   ├── top/page.tsx
│   │   ├── safety/page.tsx      # 安全への取り組み（/safety）
│   │   ├── guideQr/page.tsx     # QRコードに入れるURLを短くする方法（/guide/qr）
│   │   └── terms/page.tsx       # 利用規約（/terms。文言は constants/termsConstant.ts）
│   ├── hooks/                   # カスタムフック
│   ├── schemas/                 # Zod バリデーションスキーマ
│   ├── constants/               # 定数（faqData.json は Rails の FAQPage の JSON-LD と共有）
│   ├── types/                   # TypeScript 型定義
│   ├── utils/                   # 汎用ユーティリティ
│   └── styles/                  # グローバル SCSS
│       ├── style.scss           # エントリ（Foundation と Object を束ねる）
│       ├── Foundation/          # reset / base / variable / mixin / utility
│       └── Object/              # 再利用コンポーネントスタイル
└── views/
    ├── layouts/
    │   └── application.html.erb # <div id="root"> を持つシングルページ
    └── pages/
        ├── index.html.erb       # React マウント先（#root の data-page でページを選ぶ）
        ├── safety.html.erb
        ├── guide_qr.html.erb
        └── terms.html.erb       # よくある質問が無いので FAQPage は出さない

config/
├── routes.rb                    # ルーティング定義
└── ...

spec/                            # RSpec テスト
├── controllers/
├── services/
├── repositories/
├── validators/
└── requests/
```

## アーキテクチャ概要

このリポジトリは「tanshuku」（国産 URL 短縮サービス）の Rails + React アプリを管理する。

### レンダリングフロー

Rails は SPA として動作する。`pages#index` が `application.html.erb` を返し、そこに React がマウントされる。
本番では各ページ（トップ・`/safety`・`/guide/qr`・`/terms`）をビルド時に事前描画（SSR）し、`#root` に HTML を入れて返す（SEO のため。Node の常駐サーバーは使わない）。

```
ビルド時（Dockerfile の npm run prerender）
  → bin/vite build --ssr（app/frontend/ssr/ssr.tsx → tmp/vite-ssr/ssr.js）
  → scripts/prerender.mjs が全ページを renderToString し app/views/pages/_prerendered_<ページ名>.html を書き出す（.gitignore 対象）

ブラウザ → GET /（/safety・/guide/qr・/terms も同じ流れ）
  → PagesController#index（#safety・#guide_qr・#terms）
    → app/views/layouts/application.html.erb
      （head の title・description・canonical・OGP は PagesHelper#page_meta。WebApplication の JSON-LD）
      → app/views/pages/index.html.erb（safety.html.erb・guide_qr.html.erb・terms.html.erb）
        → <div id="root" data-page="top"> に PagesHelper#prerendered_page("top") の HTML を入れる
          （本番以外・事前描画が無いときは空のまま。ローカルの古い事前描画ファイルは使わない）
        → 末尾にそのページの FAQPage の JSON-LD（PagesHelper#faq_page_json_ld_tag("top")。画面と同じ constants/faqData.json から作る）
        → app/frontend/entrypoints/application.tsx
          → data-page のページを pages/index.ts の PAGES から選び、#root に HTML があれば hydrateRoot、空なら createRoot で描画
```

robots.txt・sitemap.xml は `public/` の静的ファイル。

**ページを増やすとき**: `config/routes.rb`（小文字のパス。短縮コードの `/[A-Z0-9]{6}` と衝突させない）・`PagesController` のアクション・`app/views/pages/<アクション名>.html.erb`（`data-page` と `prerendered_page`・`faq_page_json_ld_tag` にページ名のリテラル）・`PagesHelper::PAGE_META`・`app/frontend/types/pageType.ts` と `pages/index.ts`・`faqData.json` のキー（よくある質問を置く場合。`types/faqType.ts` の `FaqPageName` にも足す）・`public/sitemap.xml` をそろえて足す。

### URL 短縮フロー（フロントエンド → API）

```
Form コンポーネント（React）
  → POST /api/urls （X-CSRF-TOKEN ヘッダー付き）
    → Api::UrlsController#create
      → ShortenedUrlValidator#validate_creation!  （バリデーション）
      → ShortenedUrlService#create_shortened_url  （ビジネスロジック）
        → ShortenedUrlRepository#find_by_original_url  （既存チェック）
        → ShortenedUrlRepository#create                 （新規作成）
  → 短縮 URL を含む JSON を返す
```

### リダイレクトフロー

```
ブラウザ → GET /:short_code
  → RedirectsController#show
    → ShortenedUrlService#find_by_short_code
      → ShortenedUrlRepository#find_by_short_code
    → IpAddressService / CrawlerService でボット判定
    → RedirectLogService で記録
    → redirect_to original_url
```

### サービスリポジトリパターン

レイヤーの依存方向は一方向（Controller → Service → Repository → Model）。

| レイヤー   | 場所                  | 責務                                                     |
| ---------- | --------------------- | -------------------------------------------------------- |
| Controller | `app/controllers/`    | ルーティング・パラメータ抽出・レスポンス生成のみ         |
| Service    | `app/services/`       | ビジネスロジック。Active Record 操作は直接行わない       |
| Repository | `app/repositories/`   | Active Record を通じたデータアクセス。ビジネスロジック禁止 |
| Validator  | `app/validators/`     | ドメイン固有のバリデーション（形式・ルール）             |
| Model      | `app/models/`         | DB スキーマ定義・Active Record コールバック              |

Controller が Repository を直接呼ぶことは禁止。必ず Service を経由する。

### 依存性注入（DI）パターン

Service と Repository は **コンストラクタ DI** を使う。テスト時にモックを注入できる。

```ruby
class ShortenedUrlService
  def initialize(shortened_url_repository: ShortenedUrlRepository.new)
    @shortened_url_repository = shortened_url_repository
  end
end
```

### フロントエンドの CSRF 対策

Rails の CSRF トークンをメタタグ経由で React から取得する。`internalApi.ts` の axios インターセプターが自動でヘッダーに付与する。

```typescript
// app/frontend/utils/internalApi.ts
const token = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content;
config.headers["X-CSRF-TOKEN"] = token;
```

## 技術スタック

- Ruby 3.4 / Rails 8.1
- PostgreSQL 15（Docker）
- React 19 + TypeScript
- Vite 7（vite_rails gem で統合）
- SCSS（Sass）+ CSS Modules
- React Hook Form 7 + Zod 4（フォームバリデーション）
- Axios（API クライアント）
- RSpec 8（テスト）
- Brakeman（セキュリティ静的解析）
- Prettier 3（JS / TS / SCSS フォーマット）
- Cloudflare（CDN・セキュリティ）
- Railway（デプロイ）
- rack-attack（レートリミット）
- maxmind-db（IP ジオロケーション）

## 自律開発ループ（Notion連携）

Notion をタスク管理に使った自律開発ループを導入している。開発フローは次のとおり:

```
Notion起票（背景・要求・受け入れ条件AC） → ルーチン実行（実装・自己レビュー・PR作成） → 人間レビュー → マージ
```

- **Notion 参照元**: `.claude/notion.json`（DB ID・Statusプロパティの値・base ブランチ・テストコマンドを集約。値をコード側に直書きしない）
- **ルーチンのプロンプト**: `.claude/routine-prompt.md`（クラウド側ルーチンの設定にはこのファイルの内容をそのまま使う。プロンプトをリポジトリ内で管理することで、コードと一緒にレビューされずに実態とドリフトするのを防ぐ）
- **コミット前の規約レビュー**: `.claude/skills/rules-review/SKILL.md`（`.claude/agents/rules-reviewer.md` を並列起動して照合）。`git commit` は `.claude/hooks/review-gate.sh` のゲート（`.claude/settings.json` の `PreToolUse` hook）を通過しないとブロックされる
- **出荷（レビュー→意味単位コミット→PR作成）**: `.claude/skills/ship/SKILL.md`
- **PRテンプレート**: `.github/pull_request_template.md`。`## 受け入れ条件（AC）` の見出しは表記を変えない（AC の箇条書きを差分と照合する仕組みが前提のため）
- ルーチンが作った PR は、人間がレビュー・マージするまで Notion 上のタスクを完了にしない
