// 人が読む HTML ビューの見た目（2026-12-29 リニューアル。読む画面から、使う画面へ）。
// 見本と決まりは、手元の design/ にある（Git の対象外）
// 色の意味は、後ろの「絵と色の面」にまとめてある
// 手書き風の書体は、屋号とおじいちゃんの言葉だけに使う。
// ここを変えたら、404.html（Functions を通らない 404）も書き出し直す
// .assetsignore の *.ts で静的配信から外れている
export const VIEW_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#26354A;--sub:#5B6676;--line:#D3D8DF;--past:#C3CAD3;--hit:#DD5A42;--tint:#F1F4F7;--sans:"Zen Kaku Gothic New","Hiragino Sans","Yu Gothic",sans-serif;--num:Jost,"Zen Kaku Gothic New","Hiragino Sans",sans-serif}
body{font:500 16px/1.7 var(--sans);color:var(--ink);background:#fff;padding-bottom:64px;-webkit-text-size-adjust:100%}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.in{max-width:1040px;margin:0 auto;padding:0 20px}
.bar{display:flex;align-items:center;justify-content:space-between;min-height:56px}
.brand{font:600 16px/1 "Klee One","Hiragino Mincho ProN",serif;min-height:48px;display:flex;align-items:center}
h1{font-size:28px;line-height:1.4;font-weight:700;letter-spacing:.01em;margin-top:16px}
h1 span{display:block}h1 i{font-style:normal;display:inline-block}
.nav{position:fixed;z-index:2;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(4,1fr);background:#fff;border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
.nav a{min-height:56px;display:grid;place-items:center;font-size:14px;font-weight:700}
.next{margin-top:32px;border-top:1px solid var(--line);list-style:none}
.next a{display:flex;align-items:center;justify-content:space-between;min-height:64px;font-weight:700;border-bottom:1px solid var(--line)}
.next a::after{content:"";width:8px;height:8px;border:solid var(--ink);border-width:2px 2px 0 0;transform:rotate(45deg);margin-right:4px}
@media(max-width:359px){h1{font-size:24px}.in{padding:0 16px}}
@media(min-width:760px){
 body{padding-bottom:0}
 .in{padding:0 32px}
 .bar{min-height:72px}
 .nav{position:static;display:flex;gap:32px;border:0}
 .nav a{font-size:16px}
 h1{font-size:40px;margin-top:40px}
 .next{display:grid;grid-template-columns:repeat(3,1fr);gap:0 32px;border:0;margin-top:56px}
}
[hidden]{display:none!important}
body{line-break:strict;overflow-wrap:anywhere}
h1,h2,h3{word-break:auto-phrase;overflow-wrap:break-word}
h1:focus,h2:focus{outline:none}
.bar .nav a{border-top:3px solid transparent}
.bar .nav a[aria-current]{border-top-color:var(--ink)}
.lead{margin-top:8px}
.s{font-size:14px;line-height:1.6;color:var(--sub)}
.h{font-size:20px;line-height:1.5;font-weight:700;margin-top:48px}
.btn{font:700 16px/1.4 var(--sans);min-height:56px;padding:8px 20px;border-radius:8px;border:1.5px solid var(--ink);background:#fff;color:var(--ink);cursor:pointer}
.btn.on{background:var(--ink);color:#fff}
/* 任せる前：6つの仕事。人は藍、AIは灰 */
.six{list-style:none;margin-top:24px;display:grid;grid-template-columns:1fr 1fr;gap:8px 16px}
.six li{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:0 12px;border-top:4px solid var(--past);padding:8px 0;min-height:72px}
.six b{font-size:28px;line-height:1.3;color:var(--sub);white-space:nowrap}
.six span{font-size:14px;line-height:1.5;color:var(--sub)}
.six .me{border-top-color:var(--ink)}.six .me b,.six .me span{color:var(--ink)}
.stat{display:grid;gap:16px;margin-top:16px}
.stat .n{font:600 64px/1 var(--num);letter-spacing:-.02em;white-space:nowrap}
.stat .n small{font:700 20px/1 var(--sans);letter-spacing:0;margin-left:4px}
.cols{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;align-items:end;list-style:none}
.cols li{display:grid;gap:4px;text-align:center;font-size:14px;line-height:1.4}
.cols b{font:600 16px/1 var(--num)}
.cols i{display:block;background:var(--ink);border-radius:2px 2px 0 0}
.cols .low i{background:var(--hit)}
.three{list-style:none;margin-top:8px;border-top:1px solid var(--line)}
.three li{padding:16px 0;border-bottom:1px solid var(--line);font-weight:700}
.three span{display:block;font-weight:500}
/* シート */
summary{min-height:56px;display:flex;align-items:center;justify-content:space-between;font-weight:700;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
summary::after{content:"";width:8px;height:8px;border:solid var(--ink);border-width:0 2px 2px 0;transform:rotate(45deg);margin:0 8px 4px 0;flex:none}
details[open]>summary::after{transform:rotate(225deg);margin-bottom:-4px}
#copied{min-height:28px;margin-top:8px}
/* 毎週の記録 */
.sw{display:grid;grid-template-columns:repeat(3,1fr);margin-top:24px;border:1.5px solid var(--ink);border-radius:8px;overflow:hidden}
.sw button{font:700 14px/1.3 var(--sans);min-height:48px;border:0;background:#fff;color:var(--ink);cursor:pointer;padding:4px}
.sw button+button{border-left:1.5px solid var(--ink)}
.sw [aria-pressed=true]{background:var(--ink);color:#fff}
.sw button:focus-visible{outline-offset:-5px}
.sw [aria-pressed=true]:focus-visible{outline-color:#fff}
.wk{list-style:none;margin-top:16px}
.wk li{border-bottom:1px solid var(--line)}
.wk .r{display:grid;grid-template-columns:1fr auto;gap:0 16px;align-items:center;padding:12px 0;min-height:72px}
.wk .d{font-weight:700;line-height:1.5}
.wk .v{font:600 20px/1 var(--num);text-align:right;white-space:nowrap}
.wk .m{grid-column:1/-1;height:8px;margin:4px 0}
.wk .m i{display:block;height:8px;border-radius:2px;background:var(--ink);transition:width .25s}
.wk .m .neg{background:var(--hit)}
.wk .s{grid-column:1/-1}
.wk a:hover .d{text-decoration:underline;text-underline-offset:4px}
/* 1週分 */
.p-week h1{font-size:20px;line-height:1.6;margin-top:8px}
.period{margin-top:24px}
.vs{width:100%;border-collapse:collapse;margin-top:24px}
.vs th{font-size:14px;line-height:1.5;text-align:left;font-weight:700;padding:12px 8px 12px 0}
.vs thead th,.vs thead td{color:var(--sub);font-weight:500;padding-bottom:4px}
.vs td,.vs thead th+th{text-align:right;white-space:nowrap}
.vs td{font:500 16px/1.4 var(--num);color:var(--sub);padding-left:12px}
.vs td:last-child{font-weight:600;font-size:20px;color:var(--ink)}
.vs tbody tr{border-top:1px solid var(--line)}
.one{border-left:8px solid var(--ink);padding-left:16px;font-weight:700;margin-top:16px}
/* 記事の本文 */
.art{margin-top:56px;border-top:4px solid var(--ink)}
.art>h2{font-size:20px;line-height:1.5;margin-top:16px}
.art h2 small{display:block;font-size:14px;font-weight:500;color:var(--sub)}
.art.plain{border-top:0;margin-top:24px}
.toc{border-bottom:1px solid var(--line)}
.toc ul{list-style:none;padding-bottom:16px}
.toc+.prose{margin-top:24px}
.toc a{display:flex;align-items:center;min-height:48px;font-size:14px;line-height:1.5;text-decoration:underline;text-decoration-color:var(--past);text-underline-offset:4px}
.prose{line-height:1.9;min-width:0}
.prose>*+*{margin-top:24px}
.prose h2{font-size:20px;line-height:1.5;margin-top:64px;scroll-margin-top:16px}
.prose h3{font-size:16px;margin-top:40px}
.prose h2+*,.prose h3+*{margin-top:12px}
.prose a{text-decoration:underline;text-underline-offset:4px}
.prose ul,.prose ol{padding-left:24px}.prose li+li{margin-top:8px}
.prose blockquote{border-left:4px solid var(--past);padding-left:16px}
.prose hr{border:0;border-top:1px solid var(--line);margin-top:48px}
.prose img{max-width:100%;height:auto;display:block}
.prose pre{border:1px solid var(--line);border-radius:8px;padding:16px;white-space:pre-wrap;font:500 14px/1.8 var(--sans)}
.prose code{font:500 14px/1.7 ui-monospace,"SF Mono",Menlo,monospace}
.prose pre code.language-text{font-family:var(--sans);line-height:1.8}
.tw{overflow-x:auto}
.prose table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.6}
.prose th,.prose td{text-align:left;vertical-align:top;padding:12px 16px 12px 0;border-bottom:1px solid var(--line);min-width:88px}
.prose th{border-bottom:1.5px solid var(--ink)}
.prose [align=right]{text-align:right}
.foot{border-top:1px solid var(--line);margin-top:64px}
.foot a{display:inline-flex;align-items:center;min-height:56px;font-size:14px;font-weight:700}
@media(max-width:359px){.six b{font-size:20px}.sw button{font-size:14px;padding:4px 2px}}
@media(min-width:760px){
 .bar .nav a{border-top:0;border-bottom:3px solid transparent;min-height:48px}
 .bar .nav a[aria-current]{border-bottom-color:var(--ink)}
 .h,.art>h2,.prose h2{font-size:24px}
 .art.plain{margin-top:32px}
 .six{grid-template-columns:repeat(6,1fr);margin-top:40px}
 .six li{grid-template-columns:1fr;align-content:start;padding-top:16px;gap:4px}
 .six b{font-size:36px}
 .stat{grid-template-columns:1fr 1fr;gap:64px;align-items:end}
 .stat .n{font-size:96px}
 .three{display:grid;grid-template-columns:repeat(3,1fr);gap:0 32px;border:0}.three li{border:0;border-top:1px solid var(--ink)}
 .sw{max-width:560px;margin-top:32px}
 .wk .r{grid-template-columns:200px 1fr 112px;gap:0 24px}
 .wk .d{grid-row:1;grid-column:1}.wk .m{grid-row:1;grid-column:2;height:16px;margin:0}.wk .m i{height:16px}.wk .v{grid-row:1;grid-column:3}
 .wk .s{grid-column:2/-1;grid-row:2}
 .p-week h1{font-size:24px;max-width:800px}
 .vs,.one{max-width:800px}
 .art{display:grid;grid-template-columns:240px minmax(0,680px);gap:0 64px;margin-top:80px}
 .art>h2{grid-column:1/-1}
 .toc{border:0;margin-top:24px;align-self:start;position:sticky;top:16px;max-height:calc(100vh - 32px);overflow:auto}
 .toc+.prose{margin-top:32px}
}
.p-week h1{word-break:normal}
.vs thead th{padding-right:0}
.vs thead th+th,.vs thead td+th{text-align:right}
@media(min-width:760px){.vs th+td,.vs td+td{width:36%}}
.vs th{word-break:keep-all}
.prose>p:first-child{font-size:14px;line-height:1.6;color:var(--sub)}.prose em{font-style:normal}
.p-weekly .stat{margin-top:24px}
@media(min-width:760px){.p-weekly .stat{align-items:center}}
.cost{margin-top:8px}.note{margin-top:16px}
a.btn{display:flex;align-items:center}
.p-week h1{letter-spacing:0}
/* 屋号とメニュー */
.brand{gap:12px}.brand img{width:44px;height:44px;border-radius:50%}
.brand span{font-size:20px;line-height:1.3}.brand small{display:block;font:500 14px/1.3 var(--sans);color:var(--sub)}
.bar{min-height:72px}
.nav a{line-height:1.35;align-content:center;padding:8px 0}
@media(min-width:760px){.bar{min-height:88px}.nav{gap:24px}.nav a{display:flex;align-items:center}}
/* トップ */
.hero{margin-top:24px}
.p-top h1{text-wrap:balance;margin-top:0;font-size:32px;line-height:1.35}
.p-top h1 small{display:block;font-size:16px;line-height:1.6;margin-top:12px}
.hero .lead{margin-top:16px}.hero .s{margin-top:12px}
.hero figure{display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:center;margin-top:24px}
.hero img{width:100%;height:auto;border-radius:12px;display:block}
.hero figcaption,.top cite{font:600 20px/1.6 "Klee One","Hiragino Mincho ProN",serif}
.hero figcaption small{display:block;font:500 14px/1.6 var(--sans);color:var(--sub);margin-top:4px}
.top>section{margin-top:72px}.top>section:first-child{margin-top:40px}
.top h2{font-size:24px;line-height:1.5}
.top p{margin-top:16px;max-width:680px}
.top p a,.top li a{text-decoration:underline;text-underline-offset:4px}
.stat-grid{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:24px 16px}
.stat-grid .stat{display:block;margin:0;border-top:4px solid var(--ink);padding-top:12px}
.stat-value{display:block;font:600 44px/1.1 var(--num);letter-spacing:-.02em;white-space:nowrap}
.stat-value small{font:700 16px/1 var(--sans);letter-spacing:0}
.stat-label{display:block;font-size:14px;line-height:1.6;color:var(--sub);margin-top:8px}
.top .stat-grid+p{margin-top:40px}
.top section>ul:not(.stat-grid){list-style:none;margin-top:24px;display:grid;gap:24px}
.top section>ul:not(.stat-grid)>li{border-top:1px solid var(--line);padding-top:16px;font-size:16px;line-height:1.8}
.top section>ul strong{display:block;font-size:20px;line-height:1.5;margin-bottom:8px;word-break:auto-phrase}
.top section:last-child>ul:not(.stat-grid){gap:0}.top section:last-child>ul:not(.stat-grid)>li{padding:12px 0;border-top:0;border-bottom:1px solid var(--line)}
.flow{list-style:none;display:grid;gap:24px 32px;margin-top:24px}
.flow-step{border-top:4px solid var(--past);padding-top:12px;display:grid;gap:4px;align-content:start}
.flow-step.is-human{border-top-color:var(--ink)}
.flow-who{font-size:14px;font-weight:700;color:var(--sub)}.is-human .flow-who{color:var(--ink)}
.flow-step strong{font-size:20px;line-height:1.5;word-break:auto-phrase}
.flow-step span:last-child{font-size:14px;line-height:1.6;color:var(--sub)}
.fc{margin-top:24px}
.top .fc .s{margin-top:4px}
.fc figcaption{display:flex;justify-content:space-between;font-size:14px;color:var(--sub);margin-top:8px}
.balcony{margin-top:24px}.balcony img{display:block;width:100%;height:auto;border-radius:12px}
.balcony figcaption{font:600 20px/1.7 "Klee One","Hiragino Mincho ProN",serif;margin-top:16px;max-width:680px}
.top .balcony cite{display:block;font:500 14px/1.6 var(--sans);color:var(--sub);margin-top:4px}
@media(min-width:760px){
 .hero{display:grid;grid-template-columns:1fr 320px;gap:0 64px;align-items:center;margin-top:32px}
 .p-top h1{font-size:48px;line-height:1.3}.p-top h1 small{font-size:24px;margin-top:16px}
 .hero .lead{margin-top:24px}
 .hero figure{display:block;margin-top:0}.hero figcaption{margin-top:12px}
 .top>section{margin-top:96px}.top>section:first-child{margin-top:56px}
 .top h2{font-size:28px}
 .stat-grid{gap:32px}.stat-value{font-size:56px}.stat-value small{font-size:20px}
 .top section>ul:not(.stat-grid){grid-template-columns:1fr 1fr;gap:40px 48px}
 .top section:last-child>ul:not(.stat-grid){grid-template-columns:1fr;max-width:680px}
 .latest{display:grid;grid-template-columns:1fr 1fr;gap:0 64px;align-items:end}.latest .fc{margin-top:0}
}
@media(min-width:760px) and (max-width:959px){.hero{grid-template-columns:1fr 240px;gap:0 32px}.p-top h1{font-size:40px}}
@media(min-width:960px){.stat-grid{grid-template-columns:repeat(4,1fr)}}
@media(min-width:960px) and (max-width:1099px){.stat-value{font-size:44px}}
@media(max-width:399px){.stat-value{font-size:40px}}
@media(max-width:359px){.p-top h1{font-size:28px}.stat-value{font-size:36px}.hero figure{grid-template-columns:88px 1fr}}
/* 伸びない：道具と質問 */
.h.first{margin-top:24px}
@media(min-width:760px){.h.first{margin-top:32px}}
.prose .next{padding-left:0;margin-top:32px}.prose .next li+li{margin-top:0}.prose .next a{text-decoration:none}
/* 押して進む案内は、トップの入口と同じ薄い面にそろえる。読む項目（罫線だけ）と見分けるため */
.next,.prose .next{border:0;display:grid;gap:8px}
.next a{background:var(--tint);border:0;border-radius:8px;padding:12px 20px;line-height:1.5;transition:background .15s}
.next a:hover{background:#E3E8EE}
.three{counter-reset:n}.three li{counter-increment:n;display:grid;grid-template-columns:32px 1fr}
.three li::before{content:counter(n);font:600 28px/1.1 var(--num);grid-row:1/3}
.three li{font-size:20px;line-height:1.5}.three span{font-size:16px;grid-column:2}
.fee .n small:first-child{font-size:28px;margin:0 4px 0 0}
@media(min-width:760px){.next,.prose .next{gap:16px}.next a{min-height:72px;padding:12px 24px}.prose .next{grid-template-columns:1fr}.three{margin-top:24px}.fee{align-items:center}.fee .n small:first-child{font-size:40px}}
/* 本文の後ろの案内 */
.reader-next{border-top:1.5px solid var(--ink);padding-top:16px;margin-top:64px}
.reader-next p{border-bottom:1px solid var(--line)}
.reader-next p a{display:flex;align-items:center;min-height:56px;line-height:1.6;text-decoration:none;font-weight:700}
.reader-next p a:hover{text-decoration:underline}
.foot .s{padding-bottom:24px}.foot .s a{display:inline;min-height:0;font-weight:500;text-decoration:underline}
/* 絵と色の面。白い空のベランダを、全ページの最初の画面の土台にする（夜の机の絵は、トップの入口1枚だけ）。最初の画面は白と絵だけで静かにする。
   その下は白地に置き、箱と背景色で囲まない。中身に合う形（大小の絵、見出しと本文の一覧、順番の線）で分ける。
   淡い黄は人の仕事と大事な1点、青は増えた数字、トマトは減った数字だけに使う */
:root{--ink:#0A1A4A;--sub:#52608A;--line:#DCE3F5;--past:#BCC8E6;--hit:#EC7A66;--top:#F4F5F7;--dusk:#FAFAFA;--face:#F5F7FD;--up:#476ED2;--link:#2F55BD;--auto:#EAF0FC;--lift:0 1px 2px rgba(10,26,74,.06),0 16px 40px rgba(10,26,74,.10)}
html{background:#fff;overflow-x:hidden}
body{background:linear-gradient(var(--top),#fff 1500px) no-repeat;overflow-x:clip}
.bar+main>.stage{margin-top:-1px}
.stage{position:relative;isolation:isolate;overflow:hidden;margin:0 calc(50% - 50vw);padding:16px calc(50vw - 50%) 148px}
.stage::after{content:"";position:absolute;z-index:-1;left:0;right:0;bottom:0;height:156px;background:url(/static/balcony-morning.webp) var(--x,66%) 78%/cover no-repeat;-webkit-mask-image:linear-gradient(transparent,#000 45%);mask-image:linear-gradient(transparent,#000 45%)}
.stage h1{margin-top:0}
.s-basket{--x:88%}.s-egg{--x:30%}.s-vine{--x:8%}
.stage .s,.stage .lead{color:var(--ink)}
.panel{position:relative;background:#fff;border-radius:12px;box-shadow:var(--lift);padding:24px 20px;margin-top:-56px}
.panel>:first-child{margin-top:0}
.btn{border-radius:8px;transition:background .15s}.btn.on:hover{background:#1B2F6E}
/* 押せる文字と矢印は青。青い文字を、押せないところに使わない */
.top p a,.top li>a,.prose a,.next a,.reader-next a,.toc a,.wk a .d{color:var(--link)}.next a::after{border-color:var(--link)}
.prose a,.toc a{text-decoration-color:currentColor}
.top h2{scroll-margin-top:24px}
/* トップ */
.p-top .hero{margin-top:0}
.p-top .stage{padding-bottom:172px;--x:70%}.p-top .stage::after{height:184px}
.p-top .top>section:first-child{margin-top:-56px;position:relative}
.stat-grid{background:#fff;border-radius:12px;box-shadow:var(--lift);padding:24px 20px}
.stat-grid .stat{border:0;padding:0}
/* 分かったこと：絵記号・見出し・1文の白い面 */
.top section:not(:last-child)>ul:not(.stat-grid){gap:16px}
.top section:not(:last-child)>ul:not(.stat-grid)>li{position:relative;background:#fff;border:1px solid var(--line);border-radius:12px;padding:24px 20px 24px 76px;font-size:14px;line-height:1.7}
.top section:not(:last-child)>ul:not(.stat-grid)>li::before{content:"";position:absolute;left:20px;top:24px;width:40px;height:40px;background:var(--i) center/contain no-repeat}
.top section:not(:last-child)>ul:not(.stat-grid) strong{text-wrap:balance}
/* 顔は白い面に、注意は左に見出し・右に一覧 */
.top>section:has(.balcony){background:#fff;border:1px solid var(--line);border-radius:12px;padding:32px 20px}
.flow{gap:0}.flow-step{position:relative;border:0;padding:0 0 32px 36px}
.flow-step::before{content:"";position:absolute;left:0;top:4px;width:16px;height:16px;border-radius:50%;border:2px solid var(--ink);background:#fff;z-index:1}
.flow-step.is-human::before{background:var(--ink)}
.flow-step:nth-child(-n+4)::after{content:"";position:absolute;left:9px;top:20px;bottom:-4px;width:2px;background:var(--past)}
.is-human .flow-who{justify-self:start;background:var(--ink);color:#fff;font-size:12px;font-weight:700;line-height:22px;border-radius:99px;padding:0 11px}
.flow-step span:last-child{color:var(--ink)}
.flow-step:not(.is-human) .flow-who{line-height:24px}
.balcony figcaption{margin-top:0}.balcony img{width:96px;border-radius:50%;margin-bottom:16px}
/* 任せる前 */
.six{margin-top:0;grid-template-columns:repeat(3,1fr);gap:24px 8px}
.six li{border:0;padding:0;grid-template-columns:1fr;gap:0;min-height:0}
.six b{font-size:22px;color:var(--ink);align-self:end}.six span{color:var(--sub);align-self:start;justify-self:start;line-height:24px}.six .me span{color:var(--sub)}.six i{display:inline-block;font-style:normal;background:var(--ink);color:#fff;font-size:12px;font-weight:700;line-height:22px;border-radius:99px;padding:0 11px;margin-right:6px}
.bento{display:grid;gap:16px;margin-top:24px}
.bento section{border-radius:12px;padding:24px 0}
.bento .h{margin-top:0}.bento .fee{border-bottom:1px solid var(--line);border-radius:0}
.bento .n{font:600 72px/1 var(--num);letter-spacing:-.02em;white-space:nowrap;margin:16px 0 12px}
.bento .n small{font:700 20px/1 var(--sans);letter-spacing:0;margin-left:4px}
.bento .cols{margin-top:24px}.cols i{border-radius:6px 6px 0 0;background:var(--up)}
.three{border:0;display:grid;gap:12px;margin-top:16px}
.three li,.three li:last-child{border:0;padding:12px 0;grid-template-columns:52px 1fr;align-items:center;align-content:center;word-break:auto-phrase}
.three li::before{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--ink);color:#fff;font-size:22px;line-height:1}
/* 道具 */
.wk .m i{border-radius:6px}
/* 毎週の記録 */
.wk .m i{background:var(--up)}.wk .m .neg{background:var(--hit)}
.wk a.r{border-radius:8px;transition:background .15s}.wk a.r:hover{background:var(--face)}
.p-weekly .stat{margin-top:0}
.p-weekly .fc{margin-top:8px}
/* 1週分 */
.p-week .stage{padding-bottom:152px}.p-week .stage::after{height:150px}
.p-week .vs{margin-top:0}.one{border:0;border-radius:12px;background:var(--auto);padding:20px}
/* 記事 */
.art{border-top:0}
.art.plain{margin-top:24px}
.prose h2{border-top:1px solid var(--line);padding-top:32px}
.prose th{background:var(--face);border-bottom-color:var(--past)}.prose th,.prose td{padding-left:12px}
.prose img{border-radius:12px}
.foot{background:var(--top);border:0;padding:24px 0 8px}.foot a{color:var(--link)}
.p-plain .stage{padding-bottom:136px}.p-plain .stage::after{height:130px}
@media(min-width:760px){
 .nav{background:none}
 .stage{padding-left:calc(50vw - 50%);padding-right:calc(50vw - 50%);padding-top:24px;padding-bottom:104px;min-height:0}
 .stage::after{top:0;left:44%;height:auto;-webkit-mask-image:linear-gradient(90deg,transparent,#000 48%);mask-image:linear-gradient(90deg,transparent,#000 48%)}
 .stage>*{max-width:560px}
 .panel{padding:40px;margin-top:-72px}
 .p-top .stage{padding-top:32px;padding-bottom:112px}.p-top .stage::after{height:auto}
 .p-top .hero{display:block}.p-top .hero h1{max-width:600px}.balcony{display:grid;grid-template-columns:120px 1fr;gap:0 32px;align-items:center}.balcony img{width:120px;margin:0}
 .p-top .top>section:first-child{margin-top:-72px}
 .stat-grid{padding:32px 40px}
 .top section:not(:last-child)>ul:not(.stat-grid){grid-template-columns:1fr 1fr;gap:24px}.top section:not(:last-child)>ul:not(.stat-grid)>li{padding:32px 22px 28px;min-height:280px}.top section:not(:last-child)>ul:not(.stat-grid)>li::before{position:static;display:block;width:64px;height:64px;margin:0 auto 24px}.top section:not(:last-child)>ul:not(.stat-grid)+p{margin-top:32px}
 .top>section:has(.balcony){padding:56px 64px}.top>section:has(.balcony) p{max-width:none}
 .top>section:last-child{display:grid;grid-template-columns:1fr 3fr;gap:0 48px}.top>section:last-child>h2{grid-row:1/3}.top>section:last-child>:not(h2){grid-column:2;max-width:none!important;margin-top:0}.top>section:last-child>p{margin-top:24px}.top>section:last-child li:first-child{padding-top:8px!important}
 .six{grid-template-columns:repeat(6,1fr);gap:12px}.six li{padding:0;gap:4px}.six b{font-size:28px}.six span{grid-column:1} .bento{grid-template-columns:2fr 3fr}.bento{gap:0 48px;margin-top:40px}.bento .days{padding:16px 0}.bento .fee{padding:16px 32px 16px 0;border-bottom:0;border-right:1px solid var(--line)}.bento .n{font-size:88px}
 .bento .days{display:grid;grid-template-columns:1fr 1fr;gap:0 32px;align-items:end}.bento .days .h{grid-column:1/-1;margin-bottom:24px}.bento .cols{margin-top:0}
 .three{gap:16px;margin-top:24px}.three li{padding:8px 0}
 .p-week .stage,.p-plain .stage{padding-top:16px;padding-bottom:112px;min-height:0}.p-week .stage::after,.p-plain .stage::after{height:auto}
 .p-plain .stage{padding:40px calc(50vw - 50%) 48px;min-height:200px}
 .p-week .stage>:not(.wnav){max-width:560px}.p-week .stage::after{top:64px;left:50%}.vs,.one{max-width:none}
 .p-weekly .panel .top2{display:grid;grid-template-columns:2fr 3fr;gap:0 48px;align-items:center}.p-weekly .panel .stat{grid-template-columns:1fr;gap:16px}
}
/* 縦の並びでは、リプライを線の外の別のまとまりにする（丸を並べると、線が切れて見える） */
/* 分担の図：上の段が人、下の段がAI。1本の線が、人の写真から下へ降り、AIの3つを通って、人の判断へ戻る */
@media(min-width:960px){
 .flow{grid-template-columns:repeat(5,1fr);row-gap:12px;margin-top:32px}
 .flow::before,.flow::after{border-radius:12px;padding:20px 24px 20px 62px;font-weight:700;font-size:20px;line-height:28px;background-repeat:no-repeat!important;background-size:28px!important}
 .flow::before{content:"人がやる";grid-area:1/1/2/-1;box-shadow:inset 0 0 0 1px var(--past);background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' fill='none' stroke='%230A1A4A' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='16' cy='10' r='6'/%3E%3Cpath d='M4 28c1-7 6-10 12-10s11 3 12 10'/%3E%3C/svg%3E") 24px 20px}
 .flow::after{content:"AIと自動";grid-area:2/1/3/-1;background:var(--auto) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' fill='none' stroke='%230A1A4A' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 9V4'/%3E%3Crect x='5' y='9' width='22' height='18' rx='5'/%3E%3Cpath d='M12 16v3M20 16v3'/%3E%3C/svg%3E") 24px 78px;padding-top:78px}
 .flow-step{grid-row:2;padding:80px 4px 32px 24px;gap:8px}.flow-step strong{font-size:18px}
 .flow-step.is-human{grid-row:1;padding:68px 12px 60px 24px}
 .flow-who{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 .flow-step:nth-child(1){grid-column:1}.flow-step:nth-child(2){grid-column:2}.flow-step:nth-child(3){grid-column:3}.flow-step:nth-child(4){grid-column:4}.flow-step:nth-child(5){grid-column:5}.flow-step:nth-child(6){grid-column:2/5;padding-right:64px}
 .flow-step::before{left:24px;top:36px}
 .flow-step:nth-child(1)::before{left:50%;top:auto;bottom:24px;margin-left:-8px}
 .flow-step:nth-child(5)::before{left:50%;top:auto;bottom:20px;width:12px;height:12px;margin-left:-6px;border-width:2px 0 0 2px;border-color:var(--ink);border-radius:0;background:none;transform:rotate(45deg)}
 .flow-step:nth-child(6)::before{display:none}
 .flow-step:nth-child(-n+4)::after{width:auto;height:2px;top:43px;bottom:auto;left:40px;right:-24px;background:var(--ink)}
 .flow-step:nth-child(1)::after,.flow-step:nth-child(4)::after{height:auto;background:none;border:solid var(--ink);border-width:0 0 2px 2px;border-radius:0 0 0 16px}
 .flow-step:nth-child(1)::after{left:calc(50% - 1px);top:calc(100% - 24px);bottom:-57px}
 .flow-step:nth-child(4)::after{left:40px;right:calc(-50% - 1px);top:-32px;bottom:calc(100% - 45px);border-width:0 2px 2px 0;border-radius:0 0 16px 0}
}
@media(min-width:1120px){.top section:not(:last-child)>ul:not(.stat-grid){grid-template-columns:repeat(4,1fr)}}
/* スマホのアカウント紹介：顔と投稿者名を横に並べ、言葉はその下に幅いっぱいで置く */
@media(max-width:759px){
 .top>section:has(.balcony){padding:28px 20px}.top>section:has(.balcony) h2{font-size:clamp(20px,6.4vw,24px)}
 .balcony{display:grid;grid-template-columns:64px 1fr;gap:12px 14px;align-items:center;border-top:1px solid var(--line);padding-top:24px}
 .balcony img{width:64px;margin:0}.balcony figcaption{display:contents}
 .top .balcony cite{grid-column:2;grid-row:1;margin:0;color:var(--ink);font-weight:700}.balcony cite span{display:block;font-weight:500;color:var(--sub);margin-left:-.5em}
 .balcony .quote{grid-column:1/-1;font:600 18px/1.75 "Klee One","Hiragino Mincho ProN",serif}
}
@media(max-width:759px){.stat-value{font-size:36px}}
@media(max-width:359px){.top>section:has(.balcony) p a{font-size:14px}.stat-value{font-size:28px}.stat-value small{font-size:14px}.six b{font-size:20px}.panel,.stat-grid,.bento section{padding-left:16px!important;padding-right:16px!important}}
@media(min-width:760px) and (max-width:959px){.stage::after{left:52%}.stage .lead{max-width:360px}.bento{grid-template-columns:1fr 2fr;gap:0 32px}.bento .fee{padding-right:24px}.bento .n{font-size:64px}.bento .days{gap:0 24px}.cols{gap:4px}.cols b,.cols span{white-space:nowrap}}
/* 下層をトップにそろえる：見出しと余白の大きさ、細い線の白い面（押せない）、小さい絵と青い題名の入口（押せる） */
h1{font-size:32px;line-height:1.35}
.stage h1 small{display:block;font-size:16px;line-height:1.6;margin-top:12px}
.stage .lead{font-weight:700;margin-top:12px}
.long h1{font-size:24px;line-height:1.5}
.h,.art>h2{font-size:24px}.h{margin-top:72px}.panel .h,.bento .h{font-size:20px;margin-top:0}
.art{margin-top:72px}
.bento{gap:16px;margin-top:32px}
.bento section,.bento .fee,.three li,.three li:last-child{background:#fff;border:1px solid var(--line);border-radius:12px;padding:24px 20px}
.bento .n,.stat .n{font-size:56px}
.cols i{background:#D3DEF8;border-radius:4px 4px 0 0}
.wk .m i{background:#BFCDF3}.wk li:first-child .m i{background:var(--up)}.wk li .m .neg{background:var(--hit)}
.next,.prose .next{gap:20px;margin-top:48px}
.next a{background:none;border:0;border-radius:0;padding:0;min-height:0;display:grid;grid-template-columns:120px 1fr;gap:0 16px;align-items:center;font-size:18px;line-height:1.5;word-break:auto-phrase}
.next a::before{content:"";height:80px;border-radius:8px;background:url(/static/balcony-morning.webp) var(--p,73% 46%)/360%}
.next a[href^="/sns-weekly-review"]{--p:97% 100%}.next a[href^="/weekly"]{--p:3% 34%}.next a[href^="/weekly/"]{--p:38% 60%}.next a[href="/"]::before{background-size:cover}
.next a[href="/ai-x-operation"]::before{background:url(/static/hero-growth-journey.webp) 60% 60%/cover}
.next a::after{display:none}.next a::before{transition:opacity .15s}.next a:hover::before{opacity:.8}
.next a:hover{background:none}
.toc a{min-height:0;padding:8px 0;text-decoration:none}.toc a:hover{text-decoration:underline}
@media(min-width:760px){
 h1{font-size:48px;line-height:1.3}.stage>*{max-width:620px}
 .stage .lead,.stage h1 small{font-size:24px;line-height:1.6;margin-top:16px}
 .long h1{font-size:32px;line-height:1.4}.long h1 small{font-size:18px;margin-top:12px}
 .p-week h1{font-size:28px;line-height:1.5}
 .h,.art>h2{font-size:28px}.h{margin-top:96px}.panel .h,.bento .h{font-size:24px;margin-top:0}
 .art{margin-top:96px}.art.plain{margin-top:48px}
 .bento{gap:24px;margin-top:48px}.bento section,.bento .fee,.bento .days{padding:32px;border:1px solid var(--line)}
 .bento .days{align-items:center}.three{gap:24px}.three li,.three li:last-child{padding:28px 24px}
 .next,.prose .next{grid-template-columns:repeat(3,1fr);gap:24px}.next a{grid-template-columns:1fr;gap:14px}.next a::before{grid-column:1/-1;height:auto;aspect-ratio:16/9;border-radius:12px}
 .art.plain>.prose:first-child{grid-column:1/-1}.art.plain>.prose:first-child .next{grid-template-columns:repeat(4,1fr)}
}
@media(min-width:760px) and (max-width:959px){h1{font-size:40px}.stage .lead{font-size:20px}.three{grid-template-columns:1fr}.next a{font-size:16px}.art.plain>.prose:first-child .next{grid-template-columns:1fr 1fr}}
@media(max-width:359px){h1{font-size:28px}.long h1{font-size:22px}}
/* 線を減らす：区切りは余白でつくる。罫線は表と週の一覧だけ、下線は文の途中のリンクだけ */
.top section:last-child>ul:not(.stat-grid)>li,.prose h2,.reader-next,.reader-next p,.toc,.balcony{border:0}
.top section:last-child>ul:not(.stat-grid)>li{padding:0 0 12px}
.prose h2{padding-top:0;margin-top:72px}.prose hr{display:none}
.balcony{padding-top:0}
.prose a,.top p a{text-decoration:underline;text-decoration-color:var(--past);text-decoration-thickness:1px;text-underline-offset:5px}
.prose a:hover,.top p a:hover{text-decoration-color:currentColor}
.prose .solo,.top .solo,.prose .next a,.reader-next p a,.foot .s a{text-decoration:none}
.solo{font-weight:700}.solo:hover,.toc a:hover,.foot a:hover,.reader-next p a:hover{text-decoration:underline}.next a:hover{text-decoration:none}
/* 入口は矢印がないぶん、絵・題名・説明の列を決めておく */
/* ヘッダー：顔と名前、4つの行き先だけ。いまいるページは濃い字と小さな点で示す */
.bar{min-height:64px}.brand{gap:10px}.brand img{width:36px;height:36px}.brand span{font-size:19px;letter-spacing:.02em}
.nav{background:rgba(255,255,255,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:0;box-shadow:0 -1px 12px rgba(10,26,74,.07)}
.bar .nav a{border:0;font-size:11px;font-weight:500;line-height:1.3;color:var(--sub);min-height:60px;padding:8px 0;display:grid;gap:4px;justify-items:center;align-content:center;white-space:nowrap}
.nav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.bar .nav a[aria-current]{color:var(--ink);font-weight:700}.nav a[aria-current] svg{stroke-width:2.1}
/* 足元：左に名前とひとこと、右に行き先。スマホでは、下のメニューと同じ4つは出さない */
.foot{margin-top:96px;padding:40px 0 32px}.foot .in{display:grid;gap:24px}
.foot .who p{font-size:14px;line-height:1.7;color:var(--sub);margin-top:4px;word-break:auto-phrase}
.foot ul{list-style:none;display:grid;gap:4px}.foot .pages{display:none}
.foot a,.foot .brand{color:var(--ink)}.foot li a{font-size:14px;font-weight:500;min-height:40px}
.foot a:hover{color:var(--link);text-decoration:none}.foot .brand{min-height:48px}
.foot .s{padding:0;font-size:12px;color:var(--sub)}
@media(min-width:760px){
 .bar{min-height:80px}.brand img{width:40px;height:40px}.brand span{font-size:20px}
 .nav{background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;gap:36px}.nav svg{display:none}
 .bar .nav a{position:relative;border:0;font-size:15px;display:flex;min-height:48px;padding:0;transition:color .15s}.bar .nav a:hover{color:var(--ink)}
 .nav a[aria-current]::after{content:"";position:absolute;left:50%;bottom:4px;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:var(--ink)}
 .foot{margin-top:128px;padding:56px 0 40px}.foot .in{grid-template-columns:1fr auto auto;gap:40px 72px}.foot .pages{display:grid}
 .foot .who p{max-width:300px}.foot li a{min-height:36px}.foot .s{grid-column:1/-1}
}
@media(min-width:760px) and (max-width:959px){.nav{gap:22px}.foot .in{gap:32px 40px}}
.foot ul{align-content:start}
@media(max-width:759px){.foot ul:not(.pages){display:flex;flex-wrap:wrap;gap:0 24px}}
.six span{margin-top:4px;white-space:nowrap;height:24px}
/* フォロワー数の線。横の線は目盛りだけ、点は最後の週だけ。触れた週は人数を出す */
.fc .plot{position:relative;height:200px;margin:64px 0 0 36px}
.fc .ticks span{position:absolute;left:0;right:0;height:0;border-top:1px solid var(--line);font:500 12px/0 var(--num);color:var(--sub);text-indent:-36px}
.fc svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.fc polyline{fill:none;stroke:var(--up);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fc ol{list-style:none;position:absolute;inset:0;display:flex}
.fc li{flex:1;position:relative;min-width:0}
.fc li::after{content:"";position:absolute;left:50%;bottom:var(--y);width:10px;height:10px;margin:0 0 -5px -5px;border-radius:50%;background:var(--up);box-shadow:0 0 0 3px #fff;opacity:0}
.fc .now::after{width:14px;height:14px;margin:0 0 -7px -7px;opacity:1}.fc li:hover::after{opacity:1}
.fc strong{position:absolute;bottom:calc(var(--y) + 12px);font:600 20px/1.2 var(--num);white-space:nowrap}
.fc .first strong{left:0;bottom:auto;top:calc(100% - var(--y) + 8px)}.fc .now strong{right:0;font-size:28px;bottom:calc(var(--y) + 14px)}
.fc li>span{position:absolute;z-index:1;left:50%;bottom:calc(var(--y) + 14px);translate:-50% 0;background:var(--ink);color:#fff;border-radius:8px;padding:6px 10px;font-size:12px;line-height:1.4;white-space:nowrap;opacity:0;pointer-events:none}
.fc li>span b{display:block;font-size:14px}.fc li:hover>span{opacity:1}
.fc li:nth-child(-n+4)>span{left:0;translate:0 0}.fc li:nth-last-child(-n+4)>span{left:auto;right:0;translate:0 0}
.fc figcaption{margin-left:36px;margin-top:12px}.fc>.s{margin-left:36px;word-break:auto-phrase}
@media(min-width:760px){.fc .plot{height:240px;margin-top:40px}}
/* 折り返しは lib/phrase.ts が入れた文節の切れ目だけ。画面の操作で差し替わる文は page-scripts.ts の「|」で指定 */
[data-w]{word-break:keep-all!important;overflow-wrap:anywhere}
h1[data-w],h1[data-w] span,h2[data-w],h3[data-w],strong[data-w],.three span,.next span,.reader-next span,.who p{text-wrap:balance}
.balcony figcaption,.lead,.fc>.s,.flow-step>span,.top li[data-w]{text-wrap:pretty}
.flow-step:last-child{padding-bottom:0}
@media(max-width:374px){.p-plain h1,.p-plain .stage h1{font-size:23px}}
/* いちばん狭い画面。長い文節が1行に入らず「、」だけ次の行へ落ちるのを防ぐ */
@media(max-width:359px){.top section:not(:last-child)>ul:not(.stat-grid) strong{font-size:18px}.next a{font-size:16px}.p-plain .stage h1{font-size:21px}.prose h2,.prose h3{font-size:19px}}
/* 入口。4つとも同じ大きさで、PCは2列×2段、スマホは横長の4段。絵は行き先ごとに1枚で、「次に読む」の案内でも同じ絵を使う */
.route-grid{display:grid;gap:24px;margin-top:24px}
.route-card{display:grid;grid-template-columns:104px 1fr;gap:4px 14px;align-content:center}
.route-card::before{content:"";grid-row:1/3;height:80px;border-radius:8px;background:var(--e) center/cover;transition:opacity .15s}.route-card:hover::before{opacity:.8}
.route-q{align-self:end;font-weight:700;font-size:17px;line-height:1.5;color:var(--link);text-wrap:balance}.route-a{align-self:start;font-size:14px;line-height:1.6;text-wrap:balance}
[href="/ai-x-operation"]{--e:url(/static/entry-split.svg)}[href^="/x-impressions-drop"]{--e:url(/static/entry-drop.svg)}[href="/sns-weekly-review"],.next a[href^="/weekly/"]{--e:url(/static/entry-sheet.svg)}[href="/weekly"]{--e:url(/static/entry-weekly.svg)}[href="/ai-posts-sound-the-same"]{--e:url(/static/entry-same.svg)}
.next a:not([href="/"])::before{background:var(--e) center/cover}
@media(min-width:760px){.route-grid{grid-template-columns:1fr 1fr;gap:40px 48px}.route-card{grid-template-columns:1fr;gap:4px}.route-card::before{grid-row:auto;height:auto;aspect-ratio:2/1;margin-bottom:12px;border-radius:12px}.route-q{font-size:22px}}
/* 6ヶ月で分かったこと。絵は入口と同じ描き方の小さな1枚。スマホは絵の横に題名、説明は下に幅いっぱい */
.top section:not(:last-child)>ul:not(.stat-grid)>li:nth-child(1){--i:url(/static/learn-words.svg)}.top section:not(:last-child)>ul:not(.stat-grid)>li:nth-child(2){--i:url(/static/learn-camera.svg)}.top section:not(:last-child)>ul:not(.stat-grid)>li:nth-child(3){--i:url(/static/learn-reply.svg)}.top section:not(:last-child)>ul:not(.stat-grid)>li:nth-child(4){--i:url(/static/learn-alert.svg)}
@media(max-width:759px){.top section:not(:last-child)>ul:not(.stat-grid)>li{padding:20px}.top section:not(:last-child)>ul:not(.stat-grid)>li::before{position:static;float:left;width:64px;height:64px;margin-right:14px}.top section:not(:last-child)>ul:not(.stat-grid) strong{display:grid;align-content:center;min-height:64px;margin-bottom:12px}}
@media(min-width:760px){.top section:not(:last-child)>ul:not(.stat-grid)>li::before{width:96px;height:96px;margin-bottom:20px}}
@media(max-width:359px){.top section:not(:last-child)>ul:not(.stat-grid)>li{padding:16px}.top section:not(:last-child)>ul:not(.stat-grid)>li::before{width:52px;height:52px;margin-right:12px}.top section:not(:last-child)>ul:not(.stat-grid) strong{min-height:52px}}
/* 6つの作業の絵。トップの「分かったこと」と同じ描き方 */
.six img{display:block;width:60px;height:60px;margin-bottom:10px}
@media(max-width:359px){.six i{padding:0 8px;margin-right:4px}.six span{font-size:12px}}
@media(min-width:760px){.six img{width:80px;height:80px;margin-bottom:12px}}
/* 5つ目とリプライの間も、ほかと同じ実線でつなぐ。「投稿とは別に」は説明文で伝える */
@media(max-width:959px){.flow-step:nth-child(5)::after{content:"";position:absolute;left:9px;top:20px;bottom:-4px;width:2px;background:var(--past)}}
/* 下層をトップにそろえる。要約はトップと同じ淡い青の面、追記は細い線の白い箱。縦線の引用と、見出しの番号は使わない */
.prose blockquote{border:1px solid var(--line);border-radius:12px;background:#fff;padding:16px 20px}
.prose>blockquote:first-of-type{border:0;background:var(--auto);padding:20px}
.btn.on{display:flex;align-items:center;justify-content:center;text-align:center}
.s[data-w],p[data-w]{text-wrap:pretty}
.three li::before{content:"";width:64px;height:64px;border-radius:0;background:var(--i) center/contain no-repeat}
.three li:nth-child(1){--i:url(/static/work-shoot.svg)}.three li:nth-child(2){--i:url(/static/work-reply.svg)}.three li:nth-child(3){--i:url(/static/work-count.svg)}
.three li,.three li:last-child{grid-template-columns:64px 1fr;gap:0 16px;padding:20px}
.h+.sw{margin-top:24px}
.prose .route-card,.prose .route-card:hover{text-decoration:none}.prose .route-grid{margin:24px 0}
@media(min-width:760px){.prose>blockquote:first-of-type{padding:28px 32px}.prose blockquote{padding:20px 24px}.prose .route-grid{gap:32px 24px}.prose .route-q{font-size:20px}}
@media(min-width:960px) and (max-width:1119px){.three li,.three li:last-child{padding:20px 16px;gap:0 12px}}
.prose img[src*="/fig-"]{border:1px solid var(--line);width:100%}.days .s{text-wrap:balance}
.route-a{color:var(--ink)}
/* 目次。1項目を1つのかたまりに見せる：行間は詰め、項目の間を空け、行は幅いっぱいまで使う。全部を青にせず、読んでいる所だけ面で示す */
.toc ul{display:grid;gap:4px;padding:8px 0 16px}
.toc a{display:block;color:var(--ink);font-size:14px;line-height:1.45;font-weight:500;padding:8px 12px;margin:0 -12px;border-radius:8px;transition:background .15s}
.toc a:hover{text-decoration:none;background:var(--face)}
.toc a[aria-current]{background:var(--auto)}bdi{white-space:nowrap}
@media(max-width:759px){.toc a{font-size:15px;padding:10px 12px}}
@media(min-width:960px){.art{grid-template-columns:264px minmax(0,1fr);gap:0 40px}}
@media(min-width:760px){.toc{padding:0 12px;margin-left:-12px;margin-right:-12px;scrollbar-width:thin}}
/* 図の色は3つだけ。薄い青＝比べる相手、濃い青＝見てほしい所、白抜き＝減った。どれも画面の中に言葉で書く。オレンジは画面の部品に使わない（絵の中だけ） */
.cols .low i{background:var(--up)}
.wk .m .neg,.wk li .m .neg{background:#fff;box-shadow:inset 0 0 0 2px var(--up)}
.key{margin-top:16px}
/* 伸びないとき：減ったものと、先にすること。答え（右）を太く、条件（左）は細く */
#ask,#blank{scroll-margin-top:16px}
.pick{width:100%;border-collapse:collapse}.pick th,.pick td{text-align:left;vertical-align:middle}
.pick tbody th{font-weight:500;font-size:16px;line-height:1.6}.pick td{font-weight:700;font-size:18px;line-height:1.5}
.pick tbody tr+tr{border-top:1px solid var(--line)}.pick thead th{font-size:14px;font-weight:500;color:var(--sub);padding-bottom:8px}
/* 振り返りシート：左に記入例、右に空の枠 */
.duo .h{margin:0}.duo .vs{margin-top:12px}.duo section+section{margin-top:40px}
.one .s+p{margin-top:4px;font-size:18px;line-height:1.5}.one .s{font-weight:500}
.duo pre{margin-top:16px;border:1px solid var(--line);border-radius:8px;padding:16px;white-space:pre-wrap;overflow-wrap:anywhere;font:500 15px/2 var(--sans)}
[data-copy]{width:100%;margin-top:16px}[data-copy][hidden]{display:none}[data-copy]+.s{margin-top:8px;min-height:1.7em}
@media(max-width:759px){.pick thead{display:none}.pick tr,.pick tbody th,.pick td{display:block}.pick tr{padding:14px 0}.pick tr:first-child{padding-top:0}.pick tr:last-child{padding-bottom:0}.pick tbody th{font-size:14px;color:var(--sub)}.pick td{margin-top:2px}}
@media(min-width:760px){.pick th,.pick td{padding:16px 0}.pick thead th{padding-top:0}.pick th{width:48%;padding-right:32px}.pick tbody tr:last-child>*{padding-bottom:0}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:0 56px}.duo section{display:flex;flex-direction:column}.duo section+section{margin-top:0}.duo .one{margin-top:auto}.duo pre{flex:1}}
.duo .vs th{font-size:15px}.duo .vs td:last-child{white-space:nowrap}
/* 記事の表。文節の途中では折らない。文章の表は、スマホでは1行ずつ縦に読む（lib/tables.ts） */
.prose th[data-w],.prose td[data-w]{overflow-wrap:break-word}.prose td code{overflow-wrap:anywhere;word-break:break-all}
@media(max-width:759px){
.prose .tw:not(.stack) th{white-space:nowrap}.prose .tw:not(.stack) td:first-child{min-width:96px}
.stack table,.stack tbody,.stack tr,.stack td{display:block}.stack thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.stack{position:relative}.stack tr{padding:16px 0;border-bottom:1px solid var(--line)}.stack tr:first-child{border-top:1px solid var(--line)}
.prose .stack td{padding:0;border:0;min-width:0;font-size:16px;line-height:1.6;overflow-wrap:anywhere}.prose .stack td+td{margin-top:10px}.prose .stack td:empty,.prose .stack td:has(>div:empty){display:none}
.prose .stack td:first-child{font-weight:700}
.stack td[data-l]::before{content:attr(data-l);display:block;font-size:14px;font-weight:500;line-height:1.5;color:var(--sub)}
.prose .stack td[data-l]{text-align:left}.prose .pair td[data-l]{display:grid;grid-template-columns:84px minmax(0,1fr);gap:12px;align-items:baseline}}
/* 矢印は文字で打たず、描いた印にする。文の最後の行に必ず付き、1つだけ次の行へ落ちない */
:root{--arrow:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E")}
p>.solo{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:10px 18px 10px 20px;border:1.5px solid var(--link);border-radius:8px;background:#fff;line-height:1.5;transition:background .15s}p>.solo:hover{text-decoration:none;background:var(--auto)}
p>.solo::after{content:"";flex:none;width:18px;height:18px;background:var(--link);-webkit-mask:var(--arrow) center/contain no-repeat;mask:var(--arrow) center/contain no-repeat;transition:transform .15s}
p>.solo:hover::after{transform:translateX(3px)}p>.solo[href^="http"]::after{transform:rotate(-45deg)}p>.solo[href^="http"]:hover::after{transform:rotate(-45deg) translateX(3px)}
.reader-next p>a::before,.reader-next p>a::after{display:none}
.to{display:inline-block;width:.62em;height:.62em;margin:0 .18em;background:var(--link);-webkit-mask:var(--arrow) center/contain no-repeat;mask:var(--arrow) center/contain no-repeat;font-size:.8em;text-indent:200%;white-space:nowrap;overflow:hidden}
/* 目次：左の縦線がページの上から下まで、濃い所がいま読んでいる段。一覧の印を題の頭に付ける */
.toc summary::before{content:"";flex:none;width:20px;height:20px;margin-right:8px;background:var(--link);-webkit-mask:var(--list) center/contain no-repeat;mask:var(--list) center/contain no-repeat}
:root{--list:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01'/%3E%3C/svg%3E")}
.toc summary{justify-content:flex-start}.toc summary::after{margin-left:auto}
.toc ul{gap:0;margin:4px 0 16px 9px;padding:0;border-left:2px solid var(--past)}
.toc a{margin:0 0 0 -2px;padding:7px 8px 7px 17px;border-left:2px solid transparent;border-radius:0}
.toc a:hover{background:none;color:var(--link)}
.toc a[aria-current]{background:none;color:var(--link);border-left-color:var(--link)}
@media(max-width:759px){.toc a{padding:10px 8px 10px 17px}}
@media(max-width:759px){.prose .stack td.none{display:none}}
/* 6つの作業は、絵・名前・担当を中央でそろえる（幅がまちまちで、左ぞろえだと右がばらつく） */
.six li{justify-items:center;text-align:center}.six b{align-self:center}
.six span{justify-self:center;display:inline-flex;align-items:center;gap:6px}.six i{margin-right:0}
@media(max-width:359px){.six i{margin-right:0}.six span{gap:4px}}
/* 3行以上になる説明の文：語の途中で折ってよいので、行末まで詰める（字の間は広げない）。文節で折るのは見出しと短い文だけ */
[data-fill]{word-break:normal;line-break:strict;text-wrap:pretty}
/* 振り返りシートのくわしい2枚：たたんでおき、押すと開く */
.fold{margin:16px 0 24px;border:1px solid var(--line);border-radius:12px;padding:0 20px}.fold summary{color:var(--link)}.fold summary::after{border-color:var(--link)}
.fold[open]{padding-bottom:20px}.prose .fold pre{margin-top:0}
p>.solo span{text-wrap:balance}
/* PC の分担の図は欄が細い。文節で折ると1行に数文字だけ残るので、行末まで詰める */
@media(min-width:760px){.flow strong+span[data-w]{word-break:normal!important;line-break:strict}}
/* スマホの数字の表：余白を詰め、4列までは横に流さず収める */
@media(max-width:759px){.prose .tw:not(.stack) th,.prose .tw:not(.stack) td{padding-left:8px;padding-right:8px;min-width:52px}.prose .tw:not(.stack) td:first-child{min-width:84px}}
/* 見出しは欄の幅で折り返す。それでも収まらない表は、1列目（週など）を残して右だけ動かす */
@media(max-width:759px){.prose .tw:not(.stack) th[data-w]{white-space:normal;overflow-wrap:normal;font-size:13px}
.prose .tw:not(.stack) th,.prose .tw:not(.stack) td{padding-left:6px;padding-right:6px}
.prose .tw:not(.stack) td:first-child{min-width:76px}
.prose .tw:not(.stack) :is(th,td):first-child{position:sticky;left:0;z-index:1}.prose .tw:not(.stack) td:first-child{background:var(--card,#fff)}}
@media(max-width:759px){.prose .tw:not(.stack) th[data-w]{text-wrap:balance}
.prose .tw:not(.stack) td:first-child{min-width:68px}.prose .tw:not(.stack) :is(th,td):first-child::before{content:"";position:absolute;top:0;bottom:0;left:-8px;width:8px;background:inherit}
.prose .tw:has(th:nth-child(7)) td:nth-child(5){white-space:nowrap}}
/* 週報の前後の案内。上は戻り先と丸い矢印2つ、下は日付とその週のことを書いたカード */
.wnav{display:flex;align-items:center;justify-content:space-between;min-height:56px}.wnav>a{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:14px;font-weight:700;color:var(--link);text-decoration:none}.wnav>a:hover{text-decoration:underline}
.wnav>a::before{content:"";width:20px;height:20px;background:var(--link);-webkit-mask:var(--list) center/contain no-repeat;mask:var(--list) center/contain no-repeat}
.wnav>div{display:flex;gap:8px}.wnav>div>*{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px var(--line)}.wnav>div>a:hover{background:var(--auto)}
.wnav>div>*::after,.wend>div>a::after{content:"";width:18px;height:18px;background:var(--link);-webkit-mask:var(--arrow) center/contain no-repeat;mask:var(--arrow) center/contain no-repeat}.wnav>div>:first-child::after,.wend a[rel=prev]::after{transform:rotate(180deg)}
.wnav>div>span{background:none}.wnav>div>span::after{background:var(--past)}
.wend{margin-top:80px}.wend>div{display:grid;gap:16px;margin:20px 0 16px}.wend>div>a{display:grid;grid-template-columns:1fr 18px;align-items:center;gap:2px 16px;padding:20px;border:1px solid var(--line);border-radius:12px;background:#fff;color:var(--ink);text-decoration:none}.wend>div>a:hover{border-color:var(--link)}
.wend>div>a>*{grid-column:1}.wend>div>a::after{grid-column:2;grid-row:1/4}.wend strong{font-size:18px;color:var(--link)}.wend .w{font-size:15px;line-height:1.6}
@media(min-width:760px){.wend>div{grid-template-columns:1fr 1fr;gap:24px}.wend a[rel=prev]{grid-template-columns:18px 1fr}.wend a[rel=prev]>*{grid-column:2}.wend a[rel=prev]::after{grid-column:1}.wend a[rel=next]:first-child{grid-column:2}}
.p-week .stage>nav.wnav{max-width:none}.wend .solo{color:var(--link);text-decoration:none}
@media(max-width:759px){.wend a[rel=prev]{grid-template-columns:18px 1fr!important}.wend a[rel=prev]>*{grid-column:2!important}.wend a[rel=prev]::after{grid-column:1!important}}
@media(max-width:759px){.prose .tw:has(th:nth-child(6)):not(:has(th:nth-child(7))) :is(th,td){padding-left:4px;padding-right:4px}}
@media(max-width:759px){.prose .tw:not(.stack) table{border-collapse:separate;border-spacing:0}.prose .tw:not(.stack) :is(th,td):first-child{left:-1px}}
p:has(>.solo){margin-top:24px}
/* 「次に読む」は題名の一覧。ボタンにせず、細い線で区切って右端に矢印を置く */
.reader-next p:has(>.solo){margin:0;border-bottom:1px solid var(--line)}.reader-next p>.solo{display:flex;justify-content:space-between;gap:16px;min-height:56px;padding:12px 4px 12px 0;border:0;border-radius:0;background:none}.reader-next p>.solo:hover{background:none;text-decoration:underline}
.reader-next p>.solo::after{display:block}
/* スマホの案内ボタンは、カードと同じ幅いっぱい。文は中央、矢印は右端 */
@media(max-width:759px){:not(.reader-next)>p>.solo{display:flex;justify-content:center;position:relative;min-height:56px;padding:12px 44px}:not(.reader-next)>p>.solo::after{position:absolute;right:18px;top:50%;margin-top:-9px}}
@media(max-width:759px){.duo pre{padding:12px;font-size:14px}.latest .fc{margin-top:40px}}
/* 注意：点を付けて、どこからが次の項目かを示す。下層の箇条書きと同じ形 */
.top section:last-child>ul:not(.stat-grid){list-style:disc;padding-left:24px;gap:8px}.top section:last-child>ul:not(.stat-grid)>li{display:list-item;padding:0!important}.top section:last-child>ul:not(.stat-grid)>li::marker{color:var(--link)}
.top section:last-child>p+ul:not(.stat-grid){margin-top:12px!important}
@media(min-width:760px){.top>section:last-child>h2{grid-row:1/5}.top>section:last-child>h2+ul{padding-top:8px}}
/* 分担の図の名札：左端に色の欄を作り、作業の名前と見分ける。顔と色は、入口の絵のおじいちゃん（紺）とロボット（薄紫）と同じ */
@media(min-width:960px){
 .flow{grid-template-columns:112px .85fr .9fr 1fr 1.1fr 1.1fr}
 .flow::before,.flow::after{display:grid;place-content:center;text-align:center;padding:68px calc(100% - 112px) 0 0;font-size:16px;line-height:24px;background-size:56px,112px 100%!important;background-position:28px calc(50% - 16px),0 0!important}
 .flow::before{color:#fff;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' fill='none' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='32' cy='38' r='19' fill='%23fff'/%3E%3Cpath d='M17 24c0-11 6-18 15-18s15 7 15 18z' fill='%23F3DCAE'/%3E%3Cpath d='M7 27c16-5 34-5 50 0' stroke='%23F3DCAE' stroke-width='6'/%3E%3Ccircle cx='25.500' cy='39' r='2.500' fill='%230A1A4A'/%3E%3Ccircle cx='38.500' cy='39' r='2.500' fill='%230A1A4A'/%3E%3Cpath d='M26 47c4 4 8 4 12 0' stroke='%230A1A4A' stroke-width='2.600'/%3E%3C/svg%3E"),linear-gradient(var(--ink),var(--ink))}
 .flow::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' fill='none' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M32 18V9' stroke='%230A1A4A' stroke-width='3'/%3E%3Ccircle cx='32' cy='8' r='4' fill='%23E07C6A' stroke='%230A1A4A' stroke-width='2.500'/%3E%3Cpath d='M5 32v9M59 32v9' stroke='%230A1A4A' stroke-width='3'/%3E%3Crect x='11' y='18' width='42' height='36' rx='10' fill='%23fff' stroke='%230A1A4A' stroke-width='3'/%3E%3Ccircle cx='24' cy='34' r='3.500' fill='%234A6BD0'/%3E%3Ccircle cx='40' cy='34' r='3.500' fill='%234A6BD0'/%3E%3Cpath d='M25 44h14' stroke='%230A1A4A' stroke-width='2.600'/%3E%3C/svg%3E"),linear-gradient(var(--past),var(--past))}
 .flow-step.is-human{padding-top:28px}
 .flow-step:nth-child(1){grid-column:2}.flow-step:nth-child(2){grid-column:3}.flow-step:nth-child(3){grid-column:4}.flow-step:nth-child(4){grid-column:5}.flow-step:nth-child(5){grid-column:6}.flow-step:nth-child(6){grid-column:3/6}
}
/* 絵つきの入口：絵と文を1枚のカードにし、丸い矢印を付ける。矢印のあるカードは押せる、ないカードは読むだけ */
:root{--go:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232F55BD' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E");--go-on:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E")}
.route-grid{gap:16px}.next,.prose .next{gap:16px}
.route-card,.next a{grid-template-columns:104px 1fr 36px;gap:2px 14px;align-content:center;padding-right:16px;border:1px solid var(--line);border-radius:12px;background:#fff;overflow:hidden;transition:border-color .15s,box-shadow .15s}
.route-card::before,.next a::before{height:100%;min-height:96px;border-radius:0}
.route-card::after,.next a::after{content:"";display:block;grid-column:3;width:36px;height:36px;margin:0;border:0;border-radius:50%;transform:none;background:var(--auto) var(--go) center/18px no-repeat;transition:background-color .15s}
.route-card::after{grid-row:1/3;align-self:center}.route-card .route-q{padding-top:14px}.route-card .route-a{padding-bottom:14px}
.route-card:hover,.next a:hover{border-color:var(--link);box-shadow:var(--lift);background:#fff}.route-card:hover::before,.next a:hover::before{opacity:1}
.route-card:hover::after,.next a:hover::after{background-color:var(--link);background-image:var(--go-on)}
@media(min-width:760px){
 .route-grid,.prose .route-grid{gap:24px}.next,.prose .next{gap:24px}
 .route-card,.next a{grid-template-columns:1fr 36px;gap:0 12px;padding:0 20px 0 0}
 .route-card::before,.next a::before{grid-column:1/-1;height:auto;min-height:0;margin:0 -20px 0 0;border-radius:0}
 .route-card>span{margin-left:20px}.route-card .route-q{padding-top:18px}.route-card .route-a{padding-bottom:20px}
 .route-card::after{grid-column:2;grid-row:2/4}.next a::after{grid-column:2}
 .next a{padding-bottom:18px;row-gap:18px}.next a>*{margin-left:20px}
}
/* 横いっぱいに並んだカードの下のボタンは中央。文章に続くボタンは、文章と同じ左 */
.top section:not(:last-child)>ul:not(.stat-grid)+p:has(>.solo),.wend>p{max-width:none;text-align:center}
@media(min-width:960px){.flow{grid-template-columns:112px .8fr .85fr 1.05fr 1.1fr 1.1fr}.flow-step:nth-child(1){padding-right:4px}}
/* スマホの入口：絵は切らずに全体を見せ、文の欄を広く取る */
@media(max-width:759px){.route-card,.next a{grid-template-columns:88px 1fr 28px;gap:2px 10px;padding-right:12px;font-size:16px}.route-q{font-size:16px}.route-card::before,.next a:not([href="/"])::before{background:var(--auto) var(--e) center/auto 60px no-repeat}.route-card::after,.next a::after{width:28px;height:28px;background-size:15px}}
/* PCのメニュー：いまいるページは、文字の後ろに淡い青を敷いて示す */
@media(min-width:760px){.nav{gap:6px;margin-right:-15px}.bar .nav a{min-height:44px;padding:0 15px;border-radius:8px;transition:color .15s,background .15s}.nav a[aria-current]::after{display:none}.bar .nav a:hover{background:#fff}.bar .nav a[aria-current]{background:#E1E9FA;color:var(--link)}}
@media(min-width:760px) and (max-width:959px){.nav{gap:2px;margin-right:-10px}.bar .nav a{padding:0 10px}}
/* PCの入口：絵が中央にあるので、文も中央。矢印は右端 */
@media(min-width:760px){.route-card,.next a{position:relative;grid-template-columns:1fr;padding-right:0;text-align:center}.route-card::before,.next a::before{margin-right:0}.route-card>span,.next a>*{margin:0 56px}.next a{font-size:16px}.route-card::after,.next a::after{position:absolute;right:16px;bottom:14px}.route-card::after{bottom:26px}}
@media(min-width:760px) and (max-width:959px){.route-card>span,.next a>*{margin:0 44px}.route-card::after,.next a::after{width:28px;height:28px;right:10px;background-size:15px}}
/* 入口が奇数のとき、最後の1枚は2列分の幅で横に並べる */
@media(min-width:760px){.route-card:last-child:nth-child(odd){grid-column:1/-1;grid-template-columns:1fr 1fr}.route-card:last-child:nth-child(odd)::before{grid-column:1;grid-row:1/3}.route-card:last-child:nth-child(odd)>span{grid-column:2}.route-card:last-child:nth-child(odd)::after{grid-row:1/3;bottom:calc(50% - 18px)}}
@media(min-width:760px) and (max-width:959px){.next a{font-size:15px}.next a>*{margin:0 34px}.next a::after{width:24px;height:24px;right:8px;background-size:14px}}
@media(min-width:960px){.art.plain>.prose:first-child .next a>*{margin:0 40px}.art.plain>.prose:first-child .next a::after{width:28px;height:28px;right:10px;background-size:15px}}
.next li{display:grid}@media(min-width:760px){.next a{grid-template-rows:auto 1fr;align-content:stretch}}
/* サイト名：字は見出しと同じゴシック、顔は入口の絵と同じ線画。描き込んだ顔の絵は、大きく出る所だけに使う */
.brand{gap:10px;font-family:var(--sans)}.brand span,.foot .brand span{font-size:17px;font-weight:700;letter-spacing:.03em}
@media(min-width:760px){.brand{gap:12px}.brand img{width:44px;height:44px}.brand span,.foot .brand span{font-size:19px}}
`.trim();
