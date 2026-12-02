import GuideQrPage from "@/pages/guideQr/page";
import SafetyPage from "@/pages/safety/page";
import TermsPage from "@/pages/terms/page";
import TopPage from "@/pages/top/page";
import type { PageName } from "@/types/pageType";

/**
 * ページの名前とページコンポーネントの対応。entrypoints/application.tsx（#root の data-page で選ぶ）と
 * ssr/ssr.tsx（全ページを事前描画する）で共通に使う。ページを足したら Rails のルートとビューも足す
 */
const PAGES: Record<PageName, () => React.JSX.Element> = {
  top: TopPage,
  safety: SafetyPage,
  guide_qr: GuideQrPage,
  terms: TermsPage,
};

const PAGE_NAMES = Object.keys(PAGES) as PageName[];

const isPageName = (value: string | undefined): value is PageName =>
  value !== undefined && (PAGE_NAMES as string[]).includes(value);

export { PAGES, PAGE_NAMES, isPageName };
