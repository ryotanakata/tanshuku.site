import { useEffect, useState } from "react";

const useFooterHooks = () => {
  // 年は事前描画せず（ビルド時と閲覧時で変わりハイドレーション不一致になるため）、描画後にブラウザの年を入れる
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return { year };
};

export { useFooterHooks };
