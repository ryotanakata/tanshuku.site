module PagesHelper
  # よくある質問のデータ。画面（app/frontend/constants/faqConstant.ts）と同じファイルを読み、表示と構造化データをそろえる
  FAQ_DATA_PATH = Rails.root.join("app/frontend/constants/faqData.json").freeze

  SITE_URL = "https://tanshuku.site".freeze

  # ページごとの title・description・正規の URL（layouts/application.html.erb の head で使う。キーはアクション名）
  PAGE_META = {
    "index" => {
      title: "tanshuku - シンプルな国産URL短縮サービス",
      description: "「tanshuku」は2025年8月にリリースされた国産のURL短縮サービス。シンプルで使いやすく、日本国内で安心してご利用いただけます。",
      url: SITE_URL
    },
    "safety" => {
      title: "短縮URLの安全への取り組み｜国産URL短縮サービス tanshuku",
      description: "国産URL短縮サービスtanshukuが安全に使えるよう行っていること。日本国内からのアクセスへの限定、短縮できるURLの制限、大量作成の制限、有害なリンクの削除などをまとめています。",
      url: "#{SITE_URL}/safety"
    },
    "guide_qr" => {
      title: "QRコードに入れるURLを短くする方法｜tanshuku",
      description: "長いURLをそのままQRコードにすると模様が細かくなり、読み取りにくくなることがあります。tanshukuで短縮したURLをQRコードに使う手順と、印刷物に使うときの注意点を紹介します。",
      url: "#{SITE_URL}/guide/qr"
    },
    "terms" => {
      title: "利用規約｜国産URL短縮サービス tanshuku",
      description: "国産URL短縮サービスtanshukuの利用規約です。禁止事項、短縮URLの有効期限、記録する情報、免責事項などを定めています。",
      url: "#{SITE_URL}/terms"
    }
  }.freeze

  # 今のページの title・description・URL（知らないアクションはトップと同じ）
  def page_meta
    PAGE_META.fetch(action_name, PAGE_META["index"])
  end

  # schema.org の FAQPage（そのページのよくある質問）。page は faqData.json のキーで、ビューに書いたリテラルだけを渡す。
  # 開発中に JSON を変えても反映されるよう、呼ぶたびにファイルを読む
  def faq_page_json_ld_tag(page)
    json_ld_tag(
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: JSON.parse(FAQ_DATA_PATH.read).fetch(page).map do |faq|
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
