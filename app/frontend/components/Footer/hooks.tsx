import { useHaptic } from "react-haptic";
import { COPYRIGHT_YEAR } from "@/constants/siteConstant";
import { TERMS } from "@/constants/termsConstant";
import { useDialog } from "@/hooks/useDialog";

const useFooterHooks = () => {
  const year = COPYRIGHT_YEAR;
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
