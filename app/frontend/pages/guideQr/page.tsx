import { FAQS } from "@/constants/faqConstant";
import { Article } from "@/components/Article";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function GuideQrPage() {
  return (
    <>
      <Header />
      <Article title="QRコードに入れるURLを短くする方法">
        <p>
          チラシやポスター、名刺などに載せるQRコード。長いURLをそのまま入れると、QRコードの模様が細かくなり、小さく印刷したときに読み取りにくくなることがあります。tanshukuでURLを短くしてからQRコードにすると、模様がシンプルになります。
        </p>
        <section aria-labelledby="qr-why">
          <h2 id="qr-why">URLが短いとQRコードが読み取りやすくなる理由</h2>
          <p>
            QRコードは、入れる文字数が多いほどマス目（モジュール）の数が増えます。同じ大きさで印刷すると1マスが小さくなり、カメラで読み取りにくくなります。短縮URLにすれば文字数が減り、マス目の少ないQRコードにできます。
          </p>
        </section>
        <section aria-labelledby="qr-howto">
          <h2 id="qr-howto">手順</h2>
          <ol>
            <li>
              tanshukuのトップで、QRコードにしたいURLを入力して「短縮する」を押します。
            </li>
            <li>表示された短縮URLをコピーします。</li>
            <li>
              お使いのQRコード作成ツールに短縮URLを貼り付けて、QRコードを作ります。
            </li>
            <li>
              印刷する前に、スマートフォンで読み取って、目的のページが開くか確かめます。
            </li>
          </ol>
        </section>
        <section aria-labelledby="qr-note">
          <h2 id="qr-note">印刷物に使うときの注意</h2>
          <ul>
            <li>
              短縮URLは海外からは開けません。海外の方も読み取る印刷物には、元のURLを使ってください。
            </li>
            <li>
              長期間アクセスのない短縮URLは、削除する場合があります。長く配布する印刷物は、ときどき読み取れるか確かめてください。
            </li>
            <li>
              短縮URLの転送先は、あとから変えられません。転送先のページのURLが変わる予定があるときはご注意ください。
            </li>
          </ul>
        </section>
        <section aria-labelledby="qr-faq">
          <h2 id="qr-faq">よくある質問</h2>
          <Faq faqs={FAQS.guide_qr} />
        </section>
      </Article>
      <Footer />
    </>
  );
}
