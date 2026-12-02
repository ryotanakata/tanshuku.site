# セキュリティ規約（tanshuku）

## CSRF 対策

Rails の `protect_from_forgery` を必ず有効化する。

| ケース                      | 方法                                                                     |
| --------------------------- | ------------------------------------------------------------------------ |
| HTML フォーム（通常）       | Rails が自動で authenticity_token を埋め込む                             |
| React → API（Fetch / axios）| `<meta name="csrf-token">` を読み取り `X-CSRF-TOKEN` ヘッダーで送信     |

React 側の実装は `app/frontend/utils/internalApi.ts` のインターセプターが担う。新しい API クライアントを作る場合も同様に CSRF ヘッダーを付けること。

## 入力値の検証・サニタイズ

- Controller では `params.permit()` で許可するパラメータのみ抽出する（Strong Parameters）
- バリデーションロジックは `app/validators/` の Validator クラスに書く
- `eval` / `system` / `exec` へのユーザー入力の渡し込みは絶対禁止

## SQL インジェクション

- Active Record のメソッド（`find_by`, `where` 等）は必ずプレースホルダを使う
- 生 SQL が必要な場合は `ActiveRecord::Base.connection.execute(sanitize_sql_array([...]))` を使う

```ruby
# NG: 文字列補間（インジェクション可能）
User.where("email = '#{email}'")

# OK: プレースホルダ
User.where("email = ?", email)
User.where(email: email)
```

## 出力エスケープ

| 出力先                | 方法                                       |
| --------------------- | ------------------------------------------ |
| ERB テンプレート      | `<%= %>` の自動エスケープ（`<%== %>` は禁止） |
| JSON レスポンス       | `render json:` で `application/json` として返す。Rails 8.1 から `< > &` は HTML エスケープされないため、受け取った値は React の JSX（自動エスケープ）で表示し、HTML に直接埋め込まない |
| React `{ }` の展開   | JSX の自動エスケープ（`dangerouslySetInnerHTML` は禁止） |

例外（エスケープせずに出してよいのは次の2経路だけ。どちらもユーザー入力を含まないこと。新たに `html_safe` を使う経路を足さない）:

- 事前描画した HTML（`app/views/pages/_prerendered_*.html`）: `scripts/prerender.mjs` が書き出すビルド成果物だけを `PagesHelper#prerendered_page` で描画する（本番環境のみ）。リクエストごとの値を混ぜない。ページ名はビューに書いたリテラルだけを渡す（`params` から組み立てない）
- 構造化データ（JSON-LD）: 定数かリポジトリに含まれるデータ（`faqData.json` など）だけを `ApplicationHelper#json_ld_tag` で `<script type="application/ld+json">` に入れる（中で `json_escape(...).html_safe`）。`json_escape` を省かない。`json_ld_tag` を経由せずに JSON-LD を書かない

## URL バリデーション

短縮対象 URL は以下を検証する：

- `http://` または `https://` で始まること
- 有効なドメイン名形式であること（IP アドレス直打ちは不可）
- ブロックリスト（`SiteConfig::BLOCKED_DOMAINS`）に含まれないこと
- 2048 文字以内であること

フロントエンド（Zod）とバックエンド（`ShortenedUrlValidator`）の両方で検証する。フロントエンドのみでは不十分。

## 地理的アクセス制限

`IpAddressService` が MaxMind DB で日本国内 IP を判定する。海外からのアクセスは Controller でブロックする。Cloudflare の `CF-Connecting-IP` ヘッダーを信頼する（`cloudflare-rails` gem で設定済み）。

## レートリミット

`rack-attack` で設定（`config/initializers/rack_attack.rb`）。POST /api/urls には特に厳しいレートリミットを設けている。新しいエンドポイントを追加したら rack-attack の設定も更新する。ただし、入力を受け付けない静的な HTML のページ（トップ・`/safety`・`/guide/qr`・`/terms` のような `PagesController` の GET）は対象外とする。

## 機密情報の管理

- Rails credentials（`config/credentials.yml.enc`）または環境変数（`ENV`）で管理する
- シークレット情報をコードや Git にコミットしない
- `config/master.key` は `.gitignore` 対象

## Brakeman

コードを変更したら `bundle exec brakeman` を実行してセキュリティ警告がないか確認する。CI でも実行している。

## 依存パッケージの脆弱性

- `bundle audit` で Gem の既知脆弱性をチェックする
- `npm audit` で npm パッケージの既知脆弱性をチェックする

## ボット対策

短縮 URL のリダイレクト時に `CrawlerService` で User-Agent を検査し、クローラー・ボットからのアクセスをリダイレクトログに記録しない（またはスキップする）。
