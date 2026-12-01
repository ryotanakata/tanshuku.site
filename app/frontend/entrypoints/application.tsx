import TopPage from "@/pages/top/page";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@/styles/style.scss";

const container = document.getElementById("root");

const app = (
  <StrictMode>
    <TopPage />
  </StrictMode>
);

if (!container) {
  console.error("root not found");
} else if (container.firstElementChild) {
  // ビルド時に事前描画した HTML がある（本番）
  hydrateRoot(container, app);
} else {
  // 事前描画が無い（開発中など）
  createRoot(container).render(app);
}
