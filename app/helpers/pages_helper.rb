module PagesHelper
  # よくある質問のデータ。画面（app/frontend/constants/faqConstant.ts）と同じファイルを読み、表示と構造化データをそろえる
  FAQ_DATA_PATH = Rails.root.join("app/frontend/constants/faqData.json").freeze

  # schema.org の FAQPage（トップのよくある質問）。開発中に JSON を変えても反映されるよう、呼ぶたびにファイルを読む
  def faq_page_json_ld_tag
    json_ld_tag(
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: JSON.parse(FAQ_DATA_PATH.read).map do |faq|
        { "@type": "Question", name: faq["question"], acceptedAnswer: { "@type": "Answer", text: faq["answer"] } }
      end
    )
  end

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
