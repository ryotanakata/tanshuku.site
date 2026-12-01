import { FAQS } from "@/constants/faqConstant";
import { GUIDE_LINKS, HOW_TO_STEPS } from "@/constants/guideConstant";
import { Faq } from "@/components/Faq";
import styles from "@/components/Main/Guide/style.module.scss";

/**
 * フォームの下に置く「tanshukuとは・使い方・よくある質問・詳しい説明へのリンク」。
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
      <Faq faqs={FAQS.top} />
    </section>
    <section aria-labelledby="guide-more">
      <h2 id="guide-more">くわしく知る</h2>
      <ul>
        {GUIDE_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </section>
  </div>
);

export { Guide };
