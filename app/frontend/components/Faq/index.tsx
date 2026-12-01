import type { Faq as FaqItem } from "@/types/faqType";
import styles from "@/components/Faq/style.module.scss";

/** よくある質問の一覧（質問は h3。見出しの h2 は置く側で付ける） */
const Faq = ({ faqs }: { faqs: readonly FaqItem[] }) => (
  <div className={styles.faq}>
    {faqs.map((faq) => (
      <div key={faq.question}>
        <h3>{faq.question}</h3>
        <p>{faq.answer}</p>
      </div>
    ))}
  </div>
);

export { Faq };
