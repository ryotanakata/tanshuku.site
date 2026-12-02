/** トップの「使い方」の手順 */
const HOW_TO_STEPS = [
  "短縮したいURLを入力欄に貼り付けます。",
  "「短縮する」ボタンを押します。",
  "表示された短縮URLをコピーボタンでコピーして、SNSやメッセージで共有します。",
] as const;

/** トップの「詳しく知る」に並べる下層ページへのリンク（パスは config/routes.rb と public/sitemap.xml に合わせる） */
const GUIDE_LINKS = [
  { href: "/safety", label: "tanshukuの安全への取り組み" },
  { href: "/guide/qr", label: "QRコードに入れるURLを短くする方法" },
  { href: "/terms", label: "利用規約" },
] as const;

export { GUIDE_LINKS, HOW_TO_STEPS };
