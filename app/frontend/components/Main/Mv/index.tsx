import { Logo } from "@/components/Logo";
import styles from "@/components/Main/Mv/style.module.scss";

const Mv = () => {
  return (
    <section className={styles.mv}>
      <div>
        <h1>tanshuku - シンプルな国産URL短縮サービス</h1>
        <Logo />
      </div>
    </section>
  );
};

export { Mv };
