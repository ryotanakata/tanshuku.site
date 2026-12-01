import { useEffect, useState } from "react";
import { useHaptic } from "react-haptic";
import { TERMS } from "@/constants/termsConstant";
import { useDialog } from "@/hooks/useDialog";

const useFooterHooks = () => {
  // 年は事前描画せず（ビルド時と閲覧時で変わりハイドレーション不一致になるため）、描画後にブラウザの年を入れる
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  const { dialogRef, openDialog, closeDialog } = useDialog();
  const [y, m, d] = TERMS.LAST_UPDATED.split("-");
  const date = `${y}年${m}月${d}日`;
  const { vibrate } = useHaptic();
  const handleClickCloseButton = () => {
    vibrate();
    closeDialog();
  };
  const handleClickTermsButton = () => {
    vibrate();
    openDialog();
  };

  return {
    year,
    date,
    dialogRef,
    handleClickCloseButton,
    handleClickTermsButton,
  };
};

export { useFooterHooks };
