import { useFooterHooks } from "@/components/Footer/hooks";
import styles from "@/components/Footer/style.module.scss";

const Footer = () => {
  const { year } = useFooterHooks();

  return (
    <footer className={styles.footer}>
      <div>
        <nav className={styles.terms} aria-label="サイトの情報">
          <a href="/terms">利用規約</a>
        </nav>
        <div className={styles.copyright}>
          <p>
            &copy;{year} <span translate="no">tanshuku</span> -
            シンプルな国産URL短縮サービス
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
