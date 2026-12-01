module PagesHelper
  # ビルド時に事前描画した React の HTML（app/views/pages/_prerendered_<name>.html）を描画する。
  # 中身は scripts/prerender.mjs が書き出したビルド成果物だけで、ユーザー入力を含まない。
  # 本番以外（開発・テスト）と事前描画が無いときは nil を返し、ブラウザ側で createRoot に任せる
  # （ローカルに残った古い事前描画ファイルで、ハイドレーション不一致や古い表示を起こさないため）。
  # name は partial 名の組み立てに使うため、ビューに書いたリテラルだけを渡す（リクエスト由来の値を渡さない）
  def prerendered_page(name)
    partial = "prerendered_#{name}"
    return unless Rails.env.production?
    return unless lookup_context.exists?(partial, [ "pages" ], true)

    render "pages/#{partial}"
  end
end
