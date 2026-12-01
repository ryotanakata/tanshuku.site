// トップページをビルド時に事前描画し、Rails のパーシャルとして書き出す。
// 先に `bin/vite build --ssr` で SSR 用のバンドル（config/vite.json の ssrOutputDir）を作っておくこと。
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const bundlePath = path.join(root, "tmp/vite-ssr/ssr.js");
const outputPath = path.join(root, "app/views/pages/_prerendered_top.html");

const { render } = await import(pathToFileURL(bundlePath).href);
const html = render();

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, html);
console.log(
  `prerender: ${path.relative(root, outputPath)} (${html.length} bytes)`
);
