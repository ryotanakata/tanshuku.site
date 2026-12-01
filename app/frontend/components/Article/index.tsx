import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import styles from "@/components/Article/style.module.scss";

/**
 * 下層ページ（安全性・QRコードの説明など）の枠。ロゴ（トップへのリンク）・h1・本文・トップへの誘導を並べる。
 * 本文（children）は section > h2 + p / ol / ul で書く
 */
const Article = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <main className={styles.article}>
    <div>
      <a href="/" className={styles.logo} aria-label="tanshuku トップへ">
        <Logo />
      </a>
      <h1>{title}</h1>
      {children}
      <p className={styles.cta}>
        <a href="/">tanshukuでURLを短縮する</a>
      </p>
    </div>
  </main>
);

export { Article };
