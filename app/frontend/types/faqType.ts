/** よくある質問の1問（画面と FAQPage の構造化データで共通） */
type Faq = {
  question: string;
  answer: string;
};

/** よくある質問を置くページ（利用規約のページには置かない） */
type FaqPageName = "top" | "safety" | "guide_qr";

export type { Faq, FaqPageName };
