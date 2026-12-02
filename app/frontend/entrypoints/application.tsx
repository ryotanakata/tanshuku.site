import { PAGES, isPageName } from "@/pages";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@/styles/style.scss";

const container = document.getElementById("root");
const pageName = container?.dataset.page;

if (!container) {
  console.error("root not found");
} else if (!isPageName(pageName)) {
  console.error(`unknown page: ${pageName}`);
} else {
  const Page = PAGES[pageName];
  const app = (
    <StrictMode>
      <Page />
    </StrictMode>
  );

  if (container.firstElementChild) {
    // ビルド時に事前描画した HTML がある（本番）
    hydrateRoot(container, app);
  } else {
    // 事前描画が無い（開発中など）
    createRoot(container).render(app);
  }
}
