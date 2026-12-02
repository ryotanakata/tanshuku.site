import { FAQS } from "@/constants/faqConstant";
import { GUIDE_LINKS, HOW_TO_STEPS } from "@/constants/guideConstant";
import { Faq } from "@/components/Faq";
import styles from "@/components/Main/Guide/style.module.scss";

/**
 * フォームの下に置く「tanshukuとは・使い方・よくある質問・詳しい説明へのリンク」。
 * それぞれ details で折りたためるようにし、初めは「tanshukuとは」だけを開いておく。
 * 閉じていても本文は事前描画の HTML に含まれる（検索エンジンにサービスの内容を伝えるため）
 */
const Guide = () => (
  <div className={styles.guide}>
    <details open>
      <summary>
        <h2>tanshukuとは</h2>
      </summary>
      <div>
        <p>
          tanshukuは、長いURLを短くできる国産のURL短縮サービスです。登録不要・無料で、SNSやメッセージで共有しやすい短いURLを作れます。
        </p>
      </div>
    </details>
    <details>
      <summary>
        <h2>使い方</h2>
      </summary>
      <div>
        <ol>
          {HOW_TO_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </details>
    <details>
      <summary>
        <h2>よくある質問</h2>
      </summary>
      <div>
        <Faq faqs={FAQS.top} />
      </div>
    </details>
    <details>
      <summary>
        <h2>くわしく知る</h2>
      </summary>
      <div>
        <ul>
          {GUIDE_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </details>
  </div>
);

export { Guide };
