// 道具として動く画面の JavaScript（2026-12-29 リニューアル）。該当するページにだけ埋め込む。
// 動かなくても本文と数字は読める（答えの初期表示と一覧は HTML に入れてある）。
// 入力した数字は、画面を移るあいだだけブラウザの sessionStorage に置く。サーバーへは送らない。
// String.raw なので、正規表現のバックスラッシュはそのまま書ける。

/** 目次: 狭い画面では閉じておき、項目を選んだら閉じる */
export const COMMON_JS = String.raw`(function(){
var t=document.querySelector('.toc'),m=matchMedia('(max-width:759px)');if(!t)return;
if(m.matches)t.removeAttribute('open');
t.addEventListener('click',function(e){if(m.matches&&e.target.closest('a'))t.removeAttribute('open')});
})();`;

/** 伸びないとき: 前の週と今週の4つの数字から、減った原因を回数と届き方に分ける */
export const SPLIT_JS = String.raw`(function(){
var $=function(i){return document.getElementById(i)},ids=['n0','n1','v0','v1'],plan='';
var read=function(i){var s=$(i).value.replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[,，\s]/g,'');return /^\d+$/.test(s)?+s:NaN};
var f=function(x){return Math.round(x).toLocaleString('ja-JP')};
function bars(id,a,b,hit){var m=Math.max(a,b)||1,e=$(id);e.className=hit?'hit':'';e.innerHTML='<div class="b"><i style="width:'+a/m*62+'%"></i><span>'+f(a)+'回</span></div><div class="b now"><i style="width:'+b/m*62+'%"></i><span>'+f(b)+'回</span></div>'}
function out(t,s,d){$('big').innerHTML=d?d+'<small>%減</small>':'';$('ttl').textContent=t;$('say').textContent=s}
function calc(){
 var own=ids.some(function(i){return $(i).value!==$(i).defaultValue});
 $('note').textContent=own?'数字は送信されません':'例：うちの11月の数字';plan='';
 var n0=read('n0'),n1=read('n1'),v0=read('v0'),v1=read('v1');
 if([n0,n1,v0,v1].some(isNaN)||!n0||!v0){$('cmp').style.visibility='hidden';$('carry').hidden=true;return out('4つの数字を入れると、ここに答えが出ます。','Xのアナリティクスを見ながら、ゆっくりでええ。')}
 $('cmp').style.visibility='visible';$('carry').hidden=false;
 var d=Math.round((1-v1/v0)*100),A=false,B=false,t,s,p='';
 if(!n1){A=true;t='今週は投稿がなく、表示が止まりました。';s='文章の話ではないのう。出せんかったわけを、先に見るんじゃ。';p='文章は変えず、投稿を出せなかった理由を先に片づける'}
 else if(v1>=v0){t='表示は減っていません';s='このまま、同じ調子でええ。'}
 else if(d<5){t='ほとんど変わっていません';s='このくらいの差なら、もう1週見てからでええ。'}
 else if(!v1){B=true;t='投稿は出ているのに、表示が0回です。';s='数字の写しまちがいがないか、もう一度見てみるんじゃ。'}
 else{
  var c=Math.log(n1/n0)/Math.log(v1/v0);
  if(c>=.7){A=true;t='投稿回数が減ったぶんです';s='文章は直さんでええ。\n出せんかったわけが先じゃ。';p='文章は変えず、投稿を出せなかった理由を先に片づける'}
  else if(c<=.3){B=true;t='届き方が減ったぶんです';s='回数は足りとる。\n変えるのは、1つだけじゃ。'}
  else{A=B=true;t='回数と届き方、両方です';s='まず回数を戻す。\n文章を直すのは、そのあとじゃ。';p='まず投稿の回数を戻す。文章は変えない'}
 }
 if(own)plan=p;
 var ask=B&&!A&&v1;$('carry').textContent=ask?'4つの質問で、減った所を選ぶ':'来週やることを1つ決める';$('carry').setAttribute('href',ask?'#ask':'/sns-weekly-review');
 bars('ra',n0,n1,A);bars('rb',v0/n0,n1?v1/n1:0,B);out(t,s,v1<v0&&v1&&n1&&d>=5?d:0);
}
ids.forEach(function(i){$(i).addEventListener('input',calc)});
$('clr').addEventListener('click',function(){ids.forEach(function(i){$(i).value=''});calc();$('n0').focus()});
$('carry').addEventListener('click',function(){if(plan)try{sessionStorage.setItem('plan',plan)}catch(e){}});
addEventListener('pageshow',calc);
})();`;

/** 伸びないとき: 4つの質問に上から答え、先に直す所を1つ出す */
export const CHECK_JS = String.raw`(function(){
var Q=[
 {q:'投稿した日数は？',o:[['減った','文章は変えず、投稿を出せなかった理由を先に片づける','文章のせいにせんでええ。']]},
 {q:'リプライ（返信）は？',o:[['件数が減った','文章は変えず、リプライの件数を戻す','文章のせいにせんでええ。'],['件数は同じで、表示だけ減った','リプライを送る相手の選び方を見直す','どこへ出向くかを、見直すんじゃ。']],x:'リプライは送っていない'},
 {q:'100回以上表示された投稿の本数は？',o:[['本数は同じで、合計だけ減った','前の週に、大きく表示された1本がなかったかを見る','前の週が、よすぎただけかもしれん。']]},
 {q:'新しくフォローした人は？',o:[['減った','知らない人の目に入る機会が減っていないか、投稿の日数とリプライの件数をもう一度見る','急がんでええ。もう一度、数えてみるんじゃ。']]}
],step=0,put='',box=document.getElementById('q');
var btn=function(a,t,c){return '<button type="button" class="'+(c||'btn')+'" '+a+'>'+t+'</button>'};
function focus(){box.querySelector('h2').focus({preventScroll:true})}
function ask(){var c=Q[step];box.className='quiz';
 box.innerHTML='<div class="steps" aria-hidden="true">'+Q.map(function(_,i){return '<i'+(i<=step?' class="on"':'')+'></i>'}).join('')+'</div><p class="s">質問 '+(step+1)+' / 4</p><h2 tabindex="-1">'+c.q+'</h2><div class="opts">'+c.o.map(function(o,i){return btn('data-o="'+i+'"',o[0])}).join('')+btn('data-s','前の週と変わらない')+(c.x?btn('data-s',c.x):'')+'</div>'+(step?btn('data-b','1つ前に戻る','txt'):'');
 focus()}
function res(t,s){put=t;box.className='quiz done';
 box.innerHTML='<p class="s">先にすること</p><h2 tabindex="-1">'+t+'</h2><div class="say"><img src="/static/ojiichan-avatar.jpg" alt="おじいちゃん" width="48" height="48"><p>'+s+'</p></div><p class="after">来週は、これ1つだけにします。2つ同時に変えると、どちらの結果か分からなくなります。</p><div class="opts"><a class="btn on" href="/sns-weekly-review" data-put>これをシートに入れる</a></div>'+btn('data-b2','1つ前に戻る','txt')+btn('data-r','最初から答える','txt');
 focus()}
box.addEventListener('click',function(e){var t=e.target.closest('button,a');if(!t)return;var d=t.dataset;
 if('put' in d){try{sessionStorage.setItem('plan',put)}catch(x){}return}
 if(d.o!==undefined){var o=Q[step].o[+d.o];return res(o[1],o[2])}
 if('s' in d){if(step===3)return res('投稿の中身を、1つだけ変える','ここではじめて、文章を見るんじゃ。');step++}
 if('b' in d)step--;if('r' in d)step=0;ask()});
})();`;

/** 振り返りシート: 差を出し、書いた内容をコピーする。書きかけは同じタブの中だけに残す */
export const SHEET_JS = String.raw`(function(){
var $=function(i){return document.getElementById(i)},F=$('form'),E=[].slice.call(F.querySelectorAll('[name]')),v=function(n){return F.elements[n].value.trim()};
var num=function(s){s=s.replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[,，\s]/g,'');return /^\d+$/.test(s)?+s:NaN};
function diff(){[].forEach.call(F.querySelectorAll('[data-diff]'),function(s){var d=num(v(s.dataset.diff+'1'))-num(v(s.dataset.diff+'2'));s.textContent=isNaN(d)?'':d>0?'+'+d:d<0?'−'+-d:'±0'})}
function save(){try{var o={};E.forEach(function(e){if(e.value)o[e.name]=e.value});sessionStorage.setItem('sheet',JSON.stringify(o))}catch(e){}}
function load(){try{var o=JSON.parse(sessionStorage.getItem('sheet')||'{}'),p=sessionStorage.getItem('plan'),n=F.elements.n;E.forEach(function(e){if(o[e.name])e.value=o[e.name]});
 if(p){if(n.value.indexOf(p)<0)n.value=n.value?n.value+'\n'+p:p;sessionStorage.removeItem('plan');save()}}catch(e){}diff()}
F.addEventListener('submit',function(e){e.preventDefault()});
F.addEventListener('input',function(){diff();save()});addEventListener('pageshow',load);
$('copy').addEventListener('click',function(){
 var two=function(l,k){return l+'：'+(v(k+'1')||'不明')+' / '+(v(k+'2')||'不明')},o=['今週のSNS振り返り（今週 / 前の週）',two('投稿した日数','a'),two('フォロワー数（週末）','b'),two('いちばん見られた投稿の表示回数','c')];
 if(v('d1')||v('d2'))o.push(two('リプライ数','d'));if(v('e1')||v('e2'))o.push(two('リプライの表示回数の合計','e'));
 [['気になった投稿と、その数字','p'],['分かったこと','k'],['まだ分からないこと','u']].forEach(function(x){if(v(x[1]))o.push('',x[0],v(x[1]))});
 o.push('','来週、1つだけすること',v('n')||'（まだ決めていない）');
 var text=o.join('\n'),done=function(ok){$('copied').textContent=ok?'コピーしました。メモアプリなどに貼って残してください。':'コピーできませんでした。下の文面を選んで、コピーしてください。';$('manual').hidden=ok;if(!ok)$('manual').querySelector('textarea').value=text};
 var old=function(){var a=document.createElement('textarea'),ok=false;a.value=text;a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.focus({preventScroll:true});a.select();try{ok=document.execCommand('copy')}catch(e){}a.remove();done(ok)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){done(true)},old);else old();
});
})();`;

/** 毎週の記録: 棒で比べる数字を切り替える（数字は HTML の data 属性から読む） */
export const WEEKLY_JS = String.raw`(function(){
var L=[].slice.call(document.querySelectorAll('.wk .r')),S=document.querySelector('.sw');if(!S)return;S.hidden=false;
S.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset.k;
 var val=function(r){return +r.dataset[k]},max=Math.max.apply(null,L.map(function(r){return Math.abs(val(r))}))||1;
 L.forEach(function(r){var v=val(r),i=r.querySelector('.m i'),n=v.toLocaleString('ja-JP');
  i.style.width=(v?Math.max(Math.abs(v)/max*100,.5):0)+'%';i.className=v<0?'neg':'';
  r.querySelector('.v').textContent=k==='net'?(v>0?'+'+v:v<0?'−'+-v:'±0')+'人':n+(k==='rep'?'件':'回')});
 [].forEach.call(S.children,function(x){x.setAttribute('aria-pressed',x===b)});
});
})();`;
