import { FAQS } from "@/constants/faqConstant";
import { HOW_TO_STEPS } from "@/constants/guideConstant";
import styles from "@/components/Main/Guide/style.module.scss";

/**
 * フォームの下に置く「tanshukuとは・使い方・よくある質問」。
 * 事前描画の HTML に含め、検索エンジンにサービスの内容を伝える
 */
const Guide = () => (
  <div className={styles.guide}>
    <section aria-labelledby="guide-about">
      <h2 id="guide-about">tanshukuとは</h2>
      <p>
        tanshukuは、長いURLを短くできる国産のURL短縮サービスです。登録不要・無料で、SNSやメッセージで共有しやすい短いURLを作れます。
      </p>
    </section>
    <section aria-labelledby="guide-howto">
      <h2 id="guide-howto">使い方</h2>
      <ol>
        {HOW_TO_STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
    <section aria-labelledby="guide-faq">
      <h2 id="guide-faq">よくある質問</h2>
      {FAQS.map((faq) => (
        <div key={faq.question} className={styles.faq}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}
    </section>
  </div>
);

export { Guide };
