module ApplicationHelper
  # schema.org の WebApplication（無料のブラウザ用サービスであることを検索エンジンに伝える）
  WEB_APPLICATION_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "tanshuku",
    alternateName: "tanshuku - シンプルな国産URL短縮サービス",
    url: "https://tanshuku.site",
    description: "「tanshuku」は2025年8月にリリースされた国産のURL短縮サービス。シンプルで使いやすく、日本国内で安心してご利用いただけます。",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: "ja",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "JPY" }
  }.freeze

  def web_application_json_ld_tag
    json_ld_tag(WEB_APPLICATION_JSON_LD)
  end

  # 構造化データ（JSON-LD）の script タグ。渡すのは定数か、リポジトリに含まれるデータだけ（ユーザー入力を渡さない）。
  # json_escape で < > & をエスケープし、script 要素を途中で閉じられないようにする
  def json_ld_tag(data)
    tag.script(json_escape(data.to_json).html_safe, type: "application/ld+json")
  end
end
