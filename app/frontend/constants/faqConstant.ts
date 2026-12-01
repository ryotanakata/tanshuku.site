import type { Faq } from "@/types/faqType";
import type { PageName } from "@/types/pageType";
import faqData from "@/constants/faqData.json";

/**
 * ページごとのよくある質問。中身は faqData.json にあり、Rails 側（PagesHelper#faq_page_json_ld_tag）も同じファイルから
 * FAQPage の構造化データを作る（画面に出していない内容を構造化データに書かないため、1か所にまとめる）。
 * 同じ質問を複数のページに置かない
 */
const FAQS: Record<PageName, readonly Faq[]> = faqData;

export { FAQS };
