import type { Faq } from "@/types/faqType";
import faqData from "@/constants/faqData.json";

/**
 * よくある質問。中身は faqData.json にあり、Rails 側（PagesHelper#faq_page_json_ld_tag）も同じファイルから
 * FAQPage の構造化データを作る（画面に出していない内容を構造化データに書かないため、1か所にまとめる）
 */
const FAQS: readonly Faq[] = faqData;

export { FAQS };
