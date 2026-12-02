import { TERMS } from "@/constants/termsConstant";
import { Article } from "@/components/Article";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const [y, m, d] = TERMS.LAST_UPDATED.split("-");

export default function TermsPage() {
  return (
    <>
      <Header />
      <Article title="利用規約">
        <p>
          最終更新日：
          <time dateTime={TERMS.LAST_UPDATED}>{`${y}年${m}月${d}日`}</time>
        </p>
        {TERMS.SECTIONS.map((section, i) => (
          <section key={section.TITLE} aria-labelledby={`terms-${i + 1}`}>
            <h2 id={`terms-${i + 1}`}>{section.TITLE}</h2>
            {section.CONTENT?.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {section.CATEGORIES?.map((category) => (
              <div key={category.TITLE}>
                <h3>{category.TITLE}</h3>
                <ul>
                  {category.ITEMS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </Article>
      <Footer />
    </>
  );
}
