// 道具として動く画面の JavaScript（2026-12-29 リニューアル）。該当するページにだけ埋め込む。
// 動かなくても本文と数字は読める。入力させる仕掛けは置かない（2026-12-30 に計算・質問・シートの入力欄を外した）。
// String.raw なので、正規表現のバックスラッシュはそのまま書ける。

/** 目次: 狭い画面では閉じておき、項目を選んだら閉じる */
export const COMMON_JS = String.raw`(function(){
var t=document.querySelector('.toc'),m=matchMedia('(max-width:759px)');if(!t)return;
if(m.matches)t.removeAttribute('open');
t.addEventListener('click',function(e){if(m.matches&&e.target.closest('a'))t.removeAttribute('open')});
// 読んでいる所を目次に出す。画面の上から3分の1を過ぎた、いちばん下の見出しを今の場所とみなす
var as=[].slice.call(t.querySelectorAll('a')),hs=as.map(function(a){return document.getElementById(a.hash.slice(1))}),now=null,wait=false;
function spy(){wait=false;var c=null;hs.forEach(function(h,i){if(h&&h.getBoundingClientRect().top<innerHeight/3)c=as[i]});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)c=as[as.length-1];
 if(c===now)return;if(now)now.removeAttribute('aria-current');now=c;if(!c)return;c.setAttribute('aria-current','location');
 if(!m.matches){var r=c.getBoundingClientRect(),b=t.getBoundingClientRect();if(r.bottom>b.bottom||r.top<b.top)t.scrollTop+=r.top-b.top-b.height/2}}
addEventListener('scroll',function(){if(!wait){wait=true;requestAnimationFrame(spy)}},{passive:true});spy();
})();`;

/** 振り返りシート: 空の枠をコピーする。ボタンは、すぐ前の pre を写す */
export const COPY_JS = String.raw`(function(){
[].forEach.call(document.querySelectorAll('[data-copy]'),function(b){
 var pre=b.previousElementSibling,note=b.nextElementSibling;b.hidden=false;
 var done=function(ok){note.textContent=ok?'コピーしました。':'コピーできませんでした。枠を選んで、コピーしてください。';if(!ok)getSelection().selectAllChildren(pre)};
 b.addEventListener('click',function(){
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(pre.textContent.trim()).then(function(){done(true)},function(){done(false)});else done(false)});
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
