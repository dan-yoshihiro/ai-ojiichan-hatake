// 人が読む HTML ビューの見た目（2026-12-29 リニューアル。読む画面から、使う画面へ）。
// 見本と決まりは、手元の design/ にある（Git の対象外）
// 色は、藍（字・線・いまの数字・人の仕事）、灰（前の週・AIと自動）、トマト（減った所と先に直す所だけ）。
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
.tbl{width:100%;border-collapse:collapse;margin-top:16px;table-layout:fixed}
.tbl th{font-size:14px;font-weight:500;color:var(--sub);text-align:left;line-height:1.5}
.tbl thead th{padding-bottom:4px}
.tbl col:first-child{width:26%}
.tbl tbody th{color:var(--ink);font-weight:700;padding-right:8px}
.tbl td{padding:4px 0 4px 8px}
input{width:100%;height:56px;border:1.5px solid var(--ink);border-radius:8px;background:#fff;color:var(--ink);font:500 28px/1 var(--num);font-variant-numeric:tabular-nums;padding:0 12px;-moz-appearance:textfield;appearance:textfield}
input::-webkit-inner-spin-button{display:none}
.past input{border-color:#8791A0}
.ex{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px;color:var(--sub);line-height:1.5;margin-top:4px}
.ex button{font:700 14px/1 var(--sans);color:var(--ink);background:none;border:0;min-height:48px;padding:0 0 0 8px;cursor:pointer;text-decoration:underline;text-underline-offset:4px;white-space:nowrap}
.res{margin-top:8px}
.res h2{font-size:20px;line-height:1.5;font-weight:700;display:flex;align-items:center;gap:16px;min-height:72px}
#big{font:600 64px/1 var(--num);letter-spacing:-.02em;white-space:nowrap}#big small{font:700 20px/1 var(--sans);letter-spacing:0;margin-left:4px}#big:empty{display:none}
#ttl{word-break:auto-phrase}
.cmp{display:grid;grid-template-columns:26% 1fr;gap:12px 8px;margin-top:12px;align-items:center}
.cmp dt{font-size:14px;font-weight:700;line-height:1.5}
.cmp dd{display:grid;gap:4px}
.b{display:flex;align-items:center;gap:8px;height:16px}
.b i{display:block;height:16px;border-radius:2px;background:var(--past);min-width:2px;transition:width .25s}
.b.now i{background:var(--ink)}
.hit .b.now i{background:var(--hit)}
.b span{font:500 16px/1 var(--num);font-variant-numeric:tabular-nums;color:var(--sub)}
.b.now span{color:var(--ink);font-weight:600}
.say{display:flex;gap:12px;align-items:center;margin-top:16px}
.say img{width:48px;height:48px;border-radius:50%;flex:none}
.say p{white-space:pre-line;font:600 16px/1.6 "Klee One","Hiragino Mincho ProN",serif}
.nav{position:fixed;z-index:2;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(4,1fr);background:#fff;border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
.nav a{min-height:56px;display:grid;place-items:center;font-size:14px;font-weight:700}
.next{margin-top:32px;border-top:1px solid var(--line);list-style:none}
.next a{display:flex;align-items:center;justify-content:space-between;min-height:64px;font-weight:700;border-bottom:1px solid var(--line)}
.next a::after{content:"";width:8px;height:8px;border:solid var(--ink);border-width:2px 2px 0 0;transform:rotate(45deg);margin-right:4px}
@media(max-width:359px){h1{font-size:24px}input{padding:0 8px;font-size:24px}.in{padding:0 16px}}
@media(prefers-reduced-motion:reduce){.b i{transition:none}}
@media(min-width:760px){
 body{padding-bottom:0}
 .in{padding:0 32px}
 .bar{min-height:72px}
 .nav{position:static;display:flex;gap:32px;border:0}
 .nav a{font-size:16px}
 h1{font-size:40px;margin-top:40px}
 .work{display:grid;grid-template-columns:1fr 1fr;gap:0 64px;margin-top:32px;align-items:start}
  .tbl{margin-top:0}.res{margin-top:0}input{height:72px;font-size:36px}#big{font-size:96px}.res h2{font-size:24px;min-height:104px}.say p{font-size:20px}.say img{width:64px;height:64px}
 .cmp{gap:20px 8px;margin-top:16px}
 .b,.b i{height:20px}
 .say{margin-top:24px}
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
.txt{font:700 14px/1.4 var(--sans);color:var(--ink);background:none;border:0;min-height:48px;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:4px}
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
/* 伸びない：4つの質問 */
.quiz{margin-top:24px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.steps i{height:4px;background:var(--past);border-radius:2px}.steps .on{background:var(--ink)}
.quiz h2{font-size:28px;line-height:1.4;font-weight:700;margin-top:16px}
.quiz .s{margin-top:16px}
.opts{display:grid;gap:8px;margin-top:16px}
.opts .btn{text-align:left}
.quiz.done h2{border-left:8px solid var(--hit);padding-left:16px}
/* シート */
.sheet .tbl th small{display:block;font:600 16px/1.4 var(--num);color:var(--ink)}
.sheet h2{font-size:20px;margin-top:24px}
textarea{width:100%;display:block;border:1.5px solid var(--ink);border-radius:8px;background:#fff;color:var(--ink);font:500 16px/1.7 var(--sans);padding:12px;min-height:104px;margin-top:8px;resize:vertical}
.sheet label{display:block;font-weight:700;margin-top:16px}
summary{min-height:56px;display:flex;align-items:center;justify-content:space-between;font-weight:700;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
summary::after{content:"";width:8px;height:8px;border:solid var(--ink);border-width:0 2px 2px 0;transform:rotate(45deg);margin:0 8px 4px 0;flex:none}
details[open]>summary::after{transform:rotate(225deg);margin-bottom:-4px}
.sheet details{border:solid var(--line);border-width:1px 0;margin-top:24px}.sheet details[open]{padding-bottom:16px}
.sheet .btn{width:100%;margin-top:24px}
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
.pager{display:grid;grid-template-columns:1fr auto 1fr;border-bottom:1px solid var(--line)}
.pager>*{min-height:48px;display:flex;align-items:center;font-size:14px;font-weight:700}
.pager>:last-child{justify-content:flex-end}
.pager span{color:var(--sub);font-weight:500}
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
@media(max-width:359px){.six b{font-size:20px}.quiz h2{font-size:20px}.sw button{font-size:14px;padding:4px 2px}}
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
 .quiz{max-width:640px;margin-top:40px}
 .sheet{display:grid;grid-template-columns:1fr 1fr;gap:0 64px;margin-top:32px;align-items:start}
 .sheet .last>label:first-child{margin-top:0}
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
@media(max-width:759px){.sheet .last>label:first-child textarea{min-height:72px}.sheet .last>label:first-child{margin-top:8px}.sheet details{margin-top:0}.sheet .btn{margin-top:16px}}
.vs thead th+th,.vs thead td+th{text-align:right}
@media(min-width:760px){.vs th+td,.vs td+td{width:36%}}
.vs th{word-break:keep-all}
.prose>p:first-child{font-size:14px;line-height:1.6;color:var(--sub)}.prose em{font-style:normal}
.p-weekly .stat{margin-top:24px}
@media(min-width:760px){.p-weekly .stat{align-items:center}}

.tbl thead th{padding-left:8px}
.cost{margin-top:8px}.note{margin-top:16px}.quiz .after{margin-top:16px}
.quiz .txt+.txt{margin-left:24px}
a.btn{display:flex;align-items:center}
a.txt{display:inline-flex;align-items:center}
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
.hero img{width:100%;height:auto;border-radius:16px;display:block}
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
.route-grid{display:grid;gap:12px;margin-top:24px}
.route-card{display:grid;grid-template-columns:1fr auto;align-content:center;align-items:center;gap:4px 16px;background:var(--tint);border-radius:12px;padding:20px;min-height:104px;transition:background .15s}
.route-card::after{content:"";grid-column:2;grid-row:1/3;width:10px;height:10px;border:solid var(--ink);border-width:2px 2px 0 0;transform:rotate(45deg);margin-right:4px}
.route-q{font-weight:700;font-size:20px;line-height:1.5;word-break:auto-phrase}.route-a{font-size:14px;line-height:1.6;color:var(--sub)}
.route-card:hover{background:#E3E8EE}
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
.fc ol{list-style:none;display:flex;align-items:flex-end;gap:4px;height:200px;border-bottom:1.5px solid var(--ink);padding-top:28px}
.fc li{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;position:relative;min-width:0}
.fc i{display:block;background:var(--past);border-radius:2px 2px 0 0;flex:none}.fc .now i{background:var(--ink)}
.fc b{font:600 20px/1.3 var(--num);white-space:nowrap}.fc .now b{align-self:flex-end}
.top .fc .s{margin-top:4px}
.fc figcaption{display:flex;justify-content:space-between;font-size:14px;color:var(--sub);margin-top:8px}
.balcony{margin-top:24px}.balcony img{display:block;width:100%;height:auto;border-radius:16px}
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
 .route-grid{grid-template-columns:1fr 1fr;gap:16px}.route-card{padding:24px;min-height:128px}
 .top section>ul:not(.stat-grid){grid-template-columns:1fr 1fr;gap:40px 48px}
 .top section:last-child>ul:not(.stat-grid){grid-template-columns:1fr;max-width:680px}
 .flow{grid-template-columns:repeat(3,1fr);gap:40px 32px}
 .latest{display:grid;grid-template-columns:1fr 1fr;gap:0 64px;align-items:end}.latest .fc{margin-top:0}
 .fc ol{height:260px;gap:8px}
}
@media(min-width:760px) and (max-width:959px){.hero{grid-template-columns:1fr 240px;gap:0 32px}.p-top h1{font-size:40px}}
@media(min-width:960px){.stat-grid{grid-template-columns:repeat(4,1fr)}}
@media(min-width:960px) and (max-width:1099px){.stat-value{font-size:44px}}
@media(max-width:399px){.stat-value{font-size:40px}}
@media(max-width:359px){.p-top h1{font-size:28px}.stat-value{font-size:36px}.hero figure{grid-template-columns:88px 1fr}}
/* 伸びない：道具と質問 */
.h.first{margin-top:24px}
.res .btn{margin-top:24px}
.ask{margin-top:56px;scroll-margin-top:16px}.ask .h{margin-top:0}
@media(min-width:760px){.h.first{margin-top:32px}.ask{display:grid;grid-template-columns:1fr 1fr;gap:0 64px;margin-top:80px;border-top:1px solid var(--line);padding-top:48px}.ask .quiz{margin-top:0}}
.prose .next{padding-left:0;margin-top:32px}.prose .next li+li{margin-top:0}.prose .next a{text-decoration:none}
/* 押して進む案内は、トップの入口と同じ薄い面にそろえる。読む項目（罫線だけ）と見分けるため */
.next,.prose .next{border:0;display:grid;gap:8px}
.next a{background:var(--tint);border:0;border-radius:12px;padding:12px 20px;line-height:1.5;transition:background .15s}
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
.pager+.next{margin-top:0}
.art+.pager{margin-top:64px;border-top:1px solid var(--line)}
.foot .s{padding-bottom:24px}.foot .s a{display:inline;min-height:0;font-weight:500;text-decoration:underline}
`.trim();
