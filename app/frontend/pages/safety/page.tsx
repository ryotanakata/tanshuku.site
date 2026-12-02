import { FAQS } from "@/constants/faqConstant";
import { Article } from "@/components/Article";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function SafetyPage() {
  return (
    <>
      <Header />
      <Article title="tanshukuの安全への取り組み">
        <p>
          tanshukuは、日本国内で安心して使えることを大切にしている国産のURL短縮サービスです。安全に使っていただくために行っていることをまとめています。
        </p>
        <section aria-labelledby="safety-domestic">
          <h2 id="safety-domestic">日本国内からのアクセスに限定しています</h2>
          <p>
            tanshukuは日本国内での利用を対象としたサービスです。短縮URLが開かれたときに、アクセス元のIPアドレスから国を判定し、海外からのアクセスは転送先へ案内せずにお断りしています（検索エンジンのクローラーと、SNSがリンクのプレビューを作るためのアクセスは除きます）。
          </p>
        </section>
        <section aria-labelledby="safety-url">
          <h2 id="safety-url">短縮できるURLを制限しています</h2>
          <p>
            短縮できるのは、http:// または https://
            で始まり、有効なドメイン名を含むURLだけです。IPアドレスを直接指定したURLや、tanshuku自身のURLは短縮できません。
          </p>
        </section>
        <section aria-labelledby="safety-limit">
          <h2 id="safety-limit">大量の作成を制限しています</h2>
          <p>
            同じアクセス元から短い時間に大量の短縮URLを作れないよう、作成できる回数に上限を設けています。
          </p>
        </section>
        <section aria-labelledby="safety-terms">
          <h2 id="safety-terms">有害なリンクは削除します</h2>
          <p>
            違法なサイト、フィッシングサイト、マルウェアを配布するサイトなどへのリンクは、
            <a href="/terms">利用規約</a>
            で禁止しています。見つけた場合は、予告なく短縮URLを削除または無効にすることがあります。
          </p>
        </section>
        <section aria-labelledby="safety-open">
          <h2 id="safety-open">短縮URLを開くときのポイント</h2>
          <p>
            短縮URLは、開くまで転送先のページがわかりません。心当たりのない短縮URLは、送ってくれた相手に転送先を確かめてから開くと安心です。
          </p>
        </section>
        <section aria-labelledby="safety-faq">
          <h2 id="safety-faq">よくある質問</h2>
          <Faq faqs={FAQS.safety} />
        </section>
      </Article>
      <Footer />
    </>
  );
}
