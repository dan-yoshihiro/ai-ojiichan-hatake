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
  font-size: 1rem;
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
h1, h2, h3, h4 { color: var(--ink); font-weight: 700; }
@supports (word-break: auto-phrase) {
  h1, h2, h3, h4 { word-break: auto-phrase; text-wrap: balance; }
  /* 短い説明は文節で折り返し、行末に1〜2字だけ残さない */
  .stat-label, .route-q, .route-a { word-break: auto-phrase; text-wrap: pretty; }
}
h1 { font-size: clamp(1.7rem, 4vw, 2.45rem); line-height: 1.5; margin-top: 0.8em; margin-bottom: 0.6em; }
h2 { counter-increment: report-section; display: grid; grid-template-columns: 3rem 1fr; gap: 0.2em; align-items: baseline; scroll-margin-top: 5rem; font-size: clamp(1.3rem, 2.8vw, 1.65rem); line-height: 1.6; margin-top: 3.4em; margin-bottom: 1em; padding-top: 1.1em; border-top: 1px solid #cfcbc2; }
h2::before { content: counter(report-section, decimal-leading-zero); color: var(--tomato); font-family: var(--latin); font-size: 0.95em; font-weight: 600; letter-spacing: 0.06em; }
/* 原稿に「1. 」などの番号がある見出しは、自動の番号を出さない（番号が二重になるため） */
h2.has-number { grid-template-columns: 1fr; }
h2.has-number::before { content: none; }
h3 { font-size: 1.1rem; line-height: 1.6; margin-top: 2.2em; margin-bottom: 0.6em; }
.home h2 { padding-top: 0.9em; border-top: 1.5px solid var(--line-strong); }
p, ul, ol { margin-top: 0; margin-bottom: 1.2em; }
li + li { margin-top: 0.35em; }
li::marker { color: var(--muted); }
strong { color: var(--ink); font-weight: 700; }
h1 + p { margin-top: 0; margin-bottom: 2.2em; color: var(--muted); font-size: 0.9em; line-height: 1.7; }
h1 + p em { font-style: normal; font-variant-numeric: tabular-nums; }
pre, code { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 0.86em; }
pre { padding: 1.2em 1.35em; overflow-x: auto; color: #f2f1ec; background: var(--ink); border-radius: 4px; line-height: 1.7; }
code { padding: 0.12em 0.38em; background: var(--soft); border-radius: 3px; }
pre code { padding: 0; background: none; }
table { display: table; width: min(100%, var(--content-width)); border-collapse: collapse; margin-top: 1.5em; margin-bottom: 1.8em; font-size: 0.82em; line-height: 1.65; letter-spacing: 0.01em; font-feature-settings: normal; border-top: 1px solid var(--ink); border-bottom: 1px solid var(--line); }
th, td { min-width: 4em; padding: 0.75em 0.7em; border-bottom: 1px solid var(--line); text-align: start; vertical-align: top; font-variant-numeric: tabular-nums; overflow-wrap: normal; }
th[align="right"], td[align="right"] { text-align: right; }
/* 数字の列は折り返さない（「+10 / -1」が2行に割れないように） */
td[align="right"] { white-space: nowrap; }
th[align="center"], td[align="center"] { text-align: center; }
th:first-child, td:first-child { min-width: 0; padding-left: 0; white-space: nowrap; }
/* 最後の列は文章が入ることが多いので、ほかの列より先に幅を取る */
td:last-child:not([align]) { min-width: 11em; }
th:last-child, td:last-child { padding-right: 0; }
tr:last-child td { border-bottom: none; }
th { color: var(--ink); white-space: normal; overflow-wrap: normal; word-break: auto-phrase; vertical-align: bottom; font-weight: 700; font-size: 0.92em; }
blockquote { position: relative; margin-top: 1.6em; margin-bottom: 2.4em; padding: 1.3em 1.5em; color: var(--text); background: var(--soft); border: 0; font-size: 0.96em; line-height: 1.9; }
blockquote p { margin: 0; word-break: auto-phrase; text-wrap: pretty; }
blockquote strong:first-child { display: block; margin-bottom: 0.4em; color: var(--tomato); font-size: 0.88em; letter-spacing: 0.08em; }
blockquote strong.tldr-label { font-family: var(--latin); }
hr { margin-top: 3em; margin-bottom: 3em; border: none; border-top: 1px solid var(--line); }
img { display: block; max-width: 100%; height: auto; }
a { color: var(--ink); text-decoration-color: var(--tomato); text-decoration-thickness: 1px; text-underline-offset: 0.3em; }
a:hover { color: var(--tomato); text-decoration-color: var(--tomato); }
a:focus-visible { outline: 2px solid var(--tomato); outline-offset: 4px; }
.home > blockquote { padding: 1.4em 1.6em; }
.reading-progress { position: fixed; inset: 0 0 auto; z-index: 20; width: 100%; height: 3px; pointer-events: none; }
.reading-progress span { display: block; width: 100%; height: 100%; background: var(--tomato); transform: scaleX(0); transform-origin: left center; will-change: transform; }

/* 看板は下端の罫線と余白で本文と区切る */
.site-top { position: relative; margin: 0 calc(-1 * var(--gutter)) 48px; padding: 0 var(--gutter); border-bottom: 1px solid var(--line); }
.site-head, .site-nav { width: min(100%, var(--content-width)); margin-left: auto; margin-right: auto; }
.site-head { display: flex; padding: 22px 0 10px; }
.brand { display: inline-flex; align-items: center; gap: 12px; color: var(--ink); text-decoration: none; }
.brand img { width: 48px; height: 48px; border-radius: 12px; flex: none; }
.brand b { display: block; font-family: var(--hand); font-size: clamp(1.5rem, 3.6vw, 1.8rem); font-weight: 600; line-height: 1.25; letter-spacing: 0.04em; }
.brand small { display: block; margin-top: 3px; color: var(--text); font-size: 0.72rem; font-weight: 500; line-height: 1.4; letter-spacing: 0.06em; }
.brand:hover { color: var(--ink); }
.site-nav { display: flex; gap: 4px 26px; padding: 4px 0 0; overflow-x: auto; scrollbar-width: none; font-size: 0.86rem; }
.site-nav::-webkit-scrollbar { display: none; }
.site-nav a { flex: none; padding: 10px 0 12px; color: var(--text); text-decoration: none; white-space: nowrap; font-weight: 500; letter-spacing: 0.06em; border-bottom: 2px solid transparent; }
.site-nav a:hover { color: var(--ink); }
.site-nav a[aria-current="page"] { color: var(--ink); border-bottom-color: var(--tomato); }
.fence { display: none; }

/* トップ: X のヘッダー画像と、おじいちゃんの投稿の引用 */
.balcony { position: relative; margin-top: 2.4em; margin-bottom: 3em; }
.balcony img { width: 100%; aspect-ratio: 3 / 1; object-fit: cover; }
.balcony figcaption { position: relative; max-width: 28em; margin: -2.6em 0 0 auto; margin-right: 1.4em; padding: 1em 1.3em; color: var(--ink); background: var(--bg); box-shadow: 0 1px 0 var(--line), 0 0 0 1px var(--line); font-family: var(--hand); font-size: 1.02em; line-height: 1.85; }
.balcony cite { display: block; margin-top: 0.3em; color: var(--muted); font-family: var(--latin); font-size: 0.68em; font-style: normal; letter-spacing: 0.08em; }

.page-toc { margin-top: 2.6em; margin-bottom: 3.4em; padding: 0 0 1.3em; border-bottom: 1px solid var(--line); }
.page-toc summary { display: flex; align-items: center; justify-content: space-between; gap: 1em; color: var(--ink); cursor: pointer; font-weight: 700; list-style: none; }
.page-toc summary::-webkit-details-marker { display: none; }
.page-toc summary:focus-visible { outline: 2px solid var(--tomato); outline-offset: 4px; }
.page-toc summary::after { content: "+"; color: var(--tomato); font-family: var(--latin); font-size: 1.3em; font-weight: 500; }
.page-toc[open] summary::after { content: "−"; }
.page-toc ol { display: grid; grid-template-columns: 1fr; gap: 0.2em; margin: 1em 0 0; padding: 0; list-style: none; }
.page-toc li + li { margin-top: 0; }
.page-toc a.has-number { grid-template-columns: 1fr; }
.page-toc a { display: grid; grid-template-columns: 2.2em 1fr; gap: 0.25em; align-items: baseline; padding: 0.3em 0; color: var(--ink); text-decoration: none; font-size: 0.94em; line-height: 1.6; }
/* 目次は本の目次と同じ1列。行頭の朱の番号で「選んで移動する一覧」と分かるようにし、線は足さない */
.page-toc a > span:last-child { word-break: auto-phrase; }
.page-toc a:hover > span:last-child { text-decoration: underline; text-decoration-color: var(--tomato); text-decoration-thickness: 1px; text-underline-offset: 0.3em; }
.page-toc-index { color: var(--tomato); font-family: var(--latin); font-size: 0.82em; font-weight: 600; }
/* 「次に読む」は地の色で区切るので、前の区切り線は出さない */
hr:has(+ .reader-next) { display: none; }
.reader-next { margin-top: 3em; padding: 1.4em 1.6em; background: var(--soft); }
.reader-next strong { display: block; margin-bottom: 0.5em; color: var(--tomato); font-size: 0.9em; letter-spacing: 0.12em; }
.reader-next p { margin: 0.45em 0; line-height: 1.65; }
.reader-next p a::before { content: "→ "; color: var(--tomato); }
.view-footer { margin-top: 3em; padding-top: 1.4em; color: var(--muted); font-size: 0.76em; text-align: center; border-top: 1px solid var(--line); }
.view-footer a { color: inherit; }

/* 実測値は共通の罫線と数字の大きさでそろえる */
.stat-grid { list-style: none; padding: 0; margin-top: 2em; margin-bottom: 3em; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 20px; }
.stat-grid li + li { margin-top: 0; }
.stat { display: flex; flex-direction: column; gap: 0.6em; padding-top: 0.9em; border-top: 1px solid var(--line); }
.stat-value { color: var(--ink); font-family: var(--latin); font-size: 2.1em; font-weight: 500; letter-spacing: 0; line-height: 1.1; font-variant-numeric: tabular-nums; }
.stat-value small { font-family: var(--sans); font-size: 0.4em; font-weight: 700; letter-spacing: 0.04em; }
.stat-label { color: var(--muted); font-size: 0.78em; line-height: 1.7; }

/* 担当はラベルの文字で示す */
.flow { list-style: none; padding: 0; margin-top: 1.5em; margin-bottom: 2em; }
.flow-step { position: relative; display: grid; grid-template-columns: 4.6em 1fr; column-gap: 1.1em; padding: 1em 1.2em; background: var(--soft); }
.flow li + li { margin-top: 4px; }
.flow-step strong { grid-column: 2; line-height: 1.55; }
.flow-step > span:last-child { grid-column: 2; color: var(--muted); font-size: 0.84em; line-height: 1.7; }
.flow-who { grid-row: 1 / span 2; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 4.6em; min-height: 2.3em; color: var(--ink); background: var(--bg); border: 1px solid var(--line); font-size: 0.74em; font-weight: 700; letter-spacing: 0.08em; }

.route-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px; margin-top: 1.2em; margin-bottom: 2em; }
.home .route-grid { border-top: 1.5px solid var(--line-strong); }
.route-card { display: flex; flex-direction: column; gap: 0.5em; padding: 1.2em 0 1.3em; color: var(--text); border-bottom: 1px solid var(--line); text-decoration: none; transition: color 0.18s ease; }
.route-card:hover { color: var(--text); }
.route-card:hover .route-q { color: var(--tomato); }
.route-q { color: var(--ink); font-size: 1.02em; font-weight: 700; line-height: 1.65; transition: color 0.18s ease; }
.route-a { margin-top: auto; color: var(--muted); font-size: 0.8em; line-height: 1.6; }
.route-a::after { content: "  →"; color: var(--tomato); font-weight: 700; }

@media (max-width: 760px) {
  :root { --gutter: 18px; }
  .site-head { padding-top: 16px; }
  .site-nav { padding-right: 3em; -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 3em), transparent); mask-image: linear-gradient(to right, #000 calc(100% - 3em), transparent); }
  .balcony figcaption { margin-right: 0.6em; margin-left: 0.6em; }
  table { display: block; width: 100%; overflow-x: auto; }
  /* 文章だけの表は、1列目の折り返し禁止と最後の列の幅取りで真ん中の列が数文字幅に潰れるので、狭い幅では外してどの列も句で折り返す。数字の列がある表は横に流す今のまま */
  table:not(:has(td[align="right"])) :is(th, td):first-child { min-width: 5em; white-space: normal; }
  /* 句で割っても収まらない長い句やコード（?utm_source=… など）は、句の途中でも割る */
  table:not(:has(td[align="right"])) td { word-break: auto-phrase; overflow-wrap: anywhere; }
  table:not(:has(td[align="right"])) td:last-child:not([align]) { min-width: 6em; }
  .stat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .stat-value { font-size: 1.8em; }
  .route-grid { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .route-card, .route-q { transition: none; }
}
`.trim();
