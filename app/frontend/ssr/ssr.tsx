import TopPage from "@/pages/top/page";
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";

/**
 * トップページを HTML 文字列に描画する（ビルド時の事前描画用。scripts/prerender.mjs から呼ぶ）
 * entrypoints/application.tsx と同じツリーを描画し、ブラウザ側の hydrateRoot と一致させる
 */
const render = () =>
  renderToString(
    <StrictMode>
      <TopPage />
    </StrictMode>
  );

export { render };
