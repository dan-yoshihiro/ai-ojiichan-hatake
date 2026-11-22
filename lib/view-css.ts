// 人が読む HTML ビューの見た目（2026-11-22 リニューアル）。
// 色は X @ojiichan_hatake のアイコン・ヘッダーから取った（作務衣の藍・三つ葉・麦わら・トマト）。
// 組み方はトンマナの本 CASE 12「個人農園のブランドツール」に合わせた:
// 白い地、平らで鮮やかな3色、枠線のない切り絵の丸、細い罫線と英字の小見出し。
// 手書き風の書体は屋号とおじいちゃんの言葉（X の投稿の引用）だけに使う。
// 設計書: 親リポジトリ ai/docs/marketing/stylebook.html
// .assetsignore の *.ts で静的配信から外れている
export const VIEW_CSS = `
:root {
  color-scheme: light;
  --bg: #ffffff;
  --soft: #f6f5f1;
  --grid-bg: #f3f4ef;
  --ink: #26354a;
  --text: #3c4655;
  --muted: #7d8590;
  --line: #e4e2dc;
  --line-strong: #26354a;
  --leaf: #5a9e46;
  --leaf-soft: #ecf4e7;
  --straw: #eaa64c;
  --straw-soft: #fcf1e1;
  --tomato: #dd5a42;
  --grid: rgba(38, 53, 74, 0.06);
  --hand: "Klee One", "Hiragino Mincho ProN", serif;
  --sans: "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif;
  --latin: "Jost", "Zen Kaku Gothic New", sans-serif;
  --content-width: 880px;
  --gutter: 24px;
}
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; background: var(--bg); }
body {
  counter-reset: report-section;
  font-family: var(--sans);
  font-size: 16px;
  font-weight: 500;
  min-height: 100vh;
  margin: 0;
  padding: 0 var(--gutter) 64px;
  color: var(--text);
  background: var(--bg);
  line-height: 1.9;
  letter-spacing: 0.02em;
  overflow-wrap: anywhere;
}
body > :where(:not(.site-top, .reading-progress, script)) {
  width: min(100%, var(--content-width));
  margin-left: auto;
  margin-right: auto;
}
h1, h2, h3, h4 { color: var(--ink); font-family: var(--sans); font-weight: 700; letter-spacing: 0.02em; }
@supports (word-break: auto-phrase) { h1, h2, h3, h4 { word-break: auto-phrase; text-wrap: balance; } }
h1 { font-size: clamp(1.7rem, 4vw, 2.45rem); line-height: 1.5; margin-top: 0.8em; margin-bottom: 0.6em; }
h1::before { display: flex; align-items: center; gap: 0.8em; margin-bottom: 1.2rem; color: var(--ink); font-family: var(--latin); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.22em; }
.home h1::before { content: "FIELD NOTE — 6 MONTHS"; }
.article h1::before { content: "OBSERVATION LOG"; }
h2 { counter-increment: report-section; display: grid; grid-template-columns: 3rem 1fr; gap: 0.2em; align-items: baseline; scroll-margin-top: 5rem; font-size: clamp(1.3rem, 2.8vw, 1.65rem); line-height: 1.6; margin-top: 3.4em; margin-bottom: 1em; padding-top: 0.9em; border-top: 1.5px solid var(--line-strong); }
h2::before { content: counter(report-section, decimal-leading-zero); color: var(--tomato); font-family: var(--latin); font-size: 0.95em; font-weight: 600; letter-spacing: 0.06em; }
/* 原稿に「1. 」などの番号がある見出しは、自動の番号を出さない（番号が二重になるため） */
h2.has-number { grid-template-columns: 1fr; }
h2.has-number::before { content: none; }
h3 { font-size: 1.1rem; line-height: 1.6; margin-top: 2.2em; margin-bottom: 0.6em; }
p, ul, ol { margin-top: 0; margin-bottom: 1.2em; }
li + li { margin-top: 0.35em; }
li::marker { color: var(--leaf); }
strong { color: var(--ink); font-weight: 700; }
h1 + p { margin-top: 0; margin-bottom: 2.2em; color: var(--muted); font-size: 0.9em; line-height: 1.7; }
h1 + p em { font-style: normal; font-variant-numeric: tabular-nums; }
pre, code { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 0.86em; }
pre { padding: 1.2em 1.35em; overflow-x: auto; color: #f2f1ec; background: var(--ink); border-radius: 4px; line-height: 1.7; }
code { padding: 0.12em 0.38em; background: var(--soft); border-radius: 3px; }
pre code { padding: 0; background: none; }
table { display: table; width: min(100%, var(--content-width)); border-collapse: collapse; margin-top: 1.5em; margin-bottom: 1.8em; font-size: 0.9em; line-height: 1.7; border-top: 1.5px solid var(--line-strong); border-bottom: 1px solid var(--line); }
th, td { min-width: 5.5em; padding: 0.8em 0.9em; border-bottom: 1px solid var(--line); text-align: start; vertical-align: top; font-variant-numeric: tabular-nums; overflow-wrap: normal; }
th[align="right"], td[align="right"] { text-align: right; }
th[align="center"], td[align="center"] { text-align: center; }
th:first-child, td:first-child { min-width: 11em; }
tr:last-child td { border-bottom: none; }
th { color: var(--ink); white-space: normal; overflow-wrap: anywhere; font-weight: 700; font-size: 0.9em; }
blockquote { position: relative; margin-top: 1.6em; margin-bottom: 2.4em; padding: 1.4em 1.6em; color: var(--text); background: var(--grid-bg); border: 0; font-size: 0.96em; line-height: 1.9;
  background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px); background-size: 20px 20px; }
blockquote p { margin: 0; }
blockquote strong:first-child { display: block; margin-bottom: 0.4em; color: var(--tomato); font-family: var(--latin); font-size: 0.78em; letter-spacing: 0.18em; }
hr { margin-top: 3em; margin-bottom: 3em; border: none; border-top: 1px solid var(--line); }
img { display: block; max-width: 100%; height: auto; }
a { color: var(--ink); text-decoration-color: var(--straw); text-decoration-thickness: 2px; text-underline-offset: 0.3em; }
a:hover { color: var(--tomato); text-decoration-color: var(--tomato); }
a:focus-visible { outline: 2px solid var(--tomato); outline-offset: 4px; }
.reading-progress { position: fixed; inset: 0 0 auto; z-index: 20; width: 100%; height: 3px; pointer-events: none; }
.reading-progress span { display: block; width: 100%; height: 100%; background: var(--tomato); transform: scaleX(0); transform-origin: left center; will-change: transform; }

/* 看板: 白地に屋号 */
.site-top { position: relative; margin: 0 calc(-1 * var(--gutter)) 40px; padding: 0 var(--gutter); background: var(--bg); border-bottom: 1px solid var(--line); }
.site-head, .site-nav { width: min(100%, var(--content-width)); margin-left: auto; margin-right: auto; }
.site-head { padding: 18px 0 6px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 22px; }
.brand { display: inline-flex; align-items: center; gap: 12px; color: var(--ink); text-decoration: none; }
.brand img { width: 46px; height: 46px; border-radius: 50%; flex: none; }
.brand b { display: block; font-family: var(--hand); font-size: 1.4rem; font-weight: 600; line-height: 1.2; letter-spacing: 0.02em; }
.brand small { display: block; color: var(--muted); font-family: var(--latin); font-size: 0.66rem; font-weight: 500; line-height: 1.3; letter-spacing: 0.16em; }
.brand:hover { color: var(--ink); }
.site-purpose { color: var(--muted); font-size: 0.76rem; line-height: 1.6; margin: 0; flex: 1 1 280px; }
.site-nav { display: flex; gap: 4px 24px; padding: 10px 0 0; overflow-x: auto; scrollbar-width: none; font-size: 0.84rem; }
.site-nav::-webkit-scrollbar { display: none; }
.site-nav a { flex: none; padding: 6px 0 10px; color: var(--muted); text-decoration: none; white-space: nowrap; font-weight: 700; border-bottom: 3px solid transparent; }
.site-nav a:hover { color: var(--ink); }
.site-nav a[aria-current="page"] { color: var(--ink); border-bottom-color: var(--leaf); }
.fence { display: none; }

/* トップ: X のヘッダー画像と、おじいちゃんの投稿の引用 */
.balcony { position: relative; margin-top: 2.4em; margin-bottom: 3em; }
.balcony img { width: 100%; aspect-ratio: 3 / 1; object-fit: cover; }
.balcony figcaption { position: relative; max-width: 28em; margin: -2.6em 0 0 auto; margin-right: 1.4em; padding: 1em 1.3em; color: var(--ink); background: var(--bg); box-shadow: 0 1px 0 var(--line), 0 0 0 1px var(--line); font-family: var(--hand); font-size: 1.02em; line-height: 1.85; }
.balcony cite { display: block; margin-top: 0.3em; color: var(--muted); font-family: var(--latin); font-size: 0.68em; font-style: normal; letter-spacing: 0.08em; }

.page-toc { margin-top: 2.6em; margin-bottom: 3.4em; padding: 1.2em 0 1.3em; border-top: 1.5px solid var(--line-strong); border-bottom: 1px solid var(--line); }
.page-toc summary { display: flex; align-items: center; justify-content: space-between; gap: 1em; color: var(--ink); cursor: pointer; font-weight: 700; list-style: none; }
.page-toc summary::-webkit-details-marker { display: none; }
.page-toc summary:focus-visible { outline: 2px solid var(--tomato); outline-offset: 4px; }
.page-toc summary::after { content: "+"; color: var(--tomato); font-family: var(--latin); font-size: 1.3em; font-weight: 500; }
.page-toc[open] summary::after { content: "−"; }
.page-toc ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.4em 2em; margin: 1em 0 0; padding: 0; list-style: none; }
.page-toc li + li { margin-top: 0; }
.page-toc a.has-number { grid-template-columns: 1fr; }
.page-toc a { display: grid; grid-template-columns: 2.2em 1fr; gap: 0.25em; align-items: baseline; padding: 0.3em 0; color: var(--text); text-decoration: none; line-height: 1.6; }
.page-toc a:hover { color: var(--ink); }
.page-toc-index { color: var(--tomato); font-family: var(--latin); font-size: 0.82em; font-weight: 600; }
.reader-next { margin-top: 3em; padding: 1.4em 1.6em; background: var(--soft); }
.reader-next strong { display: block; margin-bottom: 0.5em; color: var(--tomato); font-family: var(--latin); font-size: 0.78em; letter-spacing: 0.18em; }
.reader-next strong::after { content: " / READ NEXT"; }
.reader-next p { margin: 0.45em 0; line-height: 1.65; }
.reader-next p a::before { content: "→ "; color: var(--tomato); }
.view-footer { margin-top: 3em; padding-top: 1.4em; color: var(--muted); font-size: 0.76em; text-align: center; border-top: 1px solid var(--line); }
.view-footer a { color: inherit; }

/* 数字: 枠なし。上に色の線、大きい数字 */
.stat-grid { list-style: none; padding: 0; margin-top: 2em; margin-bottom: 3em; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 20px; }
.stat-grid li + li { margin-top: 0; }
.stat { display: flex; flex-direction: column; gap: 0.6em; padding-top: 0.9em; border-top: 4px solid var(--leaf); }
.stat:nth-child(2) { border-top-color: var(--straw); }
.stat:nth-child(3) { border-top-color: var(--tomato); }
.stat:nth-child(4) { border-top-color: var(--ink); }
.stat-value { color: var(--ink); font-family: var(--latin); font-size: 2.1em; font-weight: 500; letter-spacing: 0; line-height: 1.1; font-variant-numeric: tabular-nums; }
.stat-value small { font-family: var(--sans); font-size: 0.4em; font-weight: 700; letter-spacing: 0.04em; }
.stat-label { color: var(--muted); font-size: 0.78em; line-height: 1.7; }

/* だれがやったか: 人は麦わら、AI と自動は三つ葉。平らな面で分ける */
.flow { list-style: none; padding: 0; margin-top: 1.5em; margin-bottom: 2em; }
.flow-step { position: relative; display: grid; grid-template-columns: 4.6em 1fr; column-gap: 1.1em; padding: 1em 1.2em; background: var(--straw-soft); }
.flow-step.is-ai { background: var(--leaf-soft); }
.flow li + li { margin-top: 4px; }
.flow-step strong { grid-column: 2; line-height: 1.55; }
.flow-step > span:last-child { grid-column: 2; color: var(--muted); font-size: 0.84em; line-height: 1.7; }
.flow-who { grid-row: 1 / span 2; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 4.6em; min-height: 2.3em; color: #fff; background: var(--straw); font-size: 0.74em; font-weight: 700; letter-spacing: 0.08em; }
.flow-step.is-ai .flow-who { background: var(--leaf); }

.route-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px; margin-top: 1.2em; margin-bottom: 2em; border-top: 1.5px solid var(--line-strong); }
.route-card { display: flex; flex-direction: column; gap: 0.5em; padding: 1.2em 0 1.3em; color: var(--text); border-bottom: 1px solid var(--line); text-decoration: none; transition: color 0.18s ease; }
.route-card:hover { color: var(--text); }
.route-card:hover .route-q { color: var(--tomato); }
.route-q { color: var(--ink); font-size: 1.02em; font-weight: 700; line-height: 1.65; transition: color 0.18s ease; }
.route-a { margin-top: auto; color: var(--muted); font-size: 0.8em; line-height: 1.6; }
.route-a::after { content: "  →"; color: var(--tomato); font-weight: 700; }

@media (max-width: 760px) {
  :root { --gutter: 18px; }
  body { font-size: 15px; }
  .site-head { padding-top: 14px; }
  .site-purpose { display: none; }
  .site-nav { padding-right: 3em; -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 3em), transparent); mask-image: linear-gradient(to right, #000 calc(100% - 3em), transparent); }
  .balcony figcaption { margin-right: 0.6em; margin-left: 0.6em; }
  .page-toc ol { grid-template-columns: 1fr; }
  table { display: block; width: 100%; overflow-x: auto; }
  .stat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .stat-value { font-size: 1.8em; }
  .route-grid { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .route-card, .route-q { transition: none; }
}
`.trim();
