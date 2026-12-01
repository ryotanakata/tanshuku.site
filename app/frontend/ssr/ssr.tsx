import { PAGES, PAGE_NAMES } from "@/pages";
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import type { PageName } from "@/types/pageType";

/**
 * ページを HTML 文字列に描画する（ビルド時の事前描画用。scripts/prerender.mjs から全ページ分呼ぶ）
 * entrypoints/application.tsx と同じツリーを描画し、ブラウザ側の hydrateRoot と一致させる
 */
const render = (pageName: PageName) => {
  const Page = PAGES[pageName];
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>
  );
};

export { PAGE_NAMES, render };
