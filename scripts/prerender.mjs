// 全ページをビルド時に事前描画し、Rails のパーシャル（app/views/pages/_prerendered_<ページ名>.html）として書き出す。
// 先に `bin/vite build --ssr` で SSR 用のバンドル（config/vite.json の ssrOutputDir）を作っておくこと。
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const bundlePath = path.join(root, "tmp/vite-ssr/ssr.js");
const outputDir = path.join(root, "app/views/pages");

const { PAGE_NAMES, render } = await import(pathToFileURL(bundlePath).href);

await mkdir(outputDir, { recursive: true });
for (const pageName of PAGE_NAMES) {
  const html = render(pageName);
  const outputPath = path.join(outputDir, `_prerendered_${pageName}.html`);
  await writeFile(outputPath, html);
  console.log(
    `prerender: ${path.relative(root, outputPath)} (${html.length} bytes)`
  );
}
