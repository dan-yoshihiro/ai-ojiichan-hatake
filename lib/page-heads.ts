// 主なページの「最初の画面」（2026-12-29 リニューアル）。原稿の本文は、この下に全文を残す。
// 見本と決まりは、手元の design/ にある（Git の対象外）
import { CHECK_JS, SHEET_JS, SPLIT_JS, WEEKLY_JS } from './page-scripts';

export interface WeekRow {
  /** 週報がある週だけ入る（例: 2026-w52） */
  id?: string;
  date: string;
  replies: string;
  exposure: string;
  hits: string;
  flow: string;
  net: number;
  followers: string;
  label: string;
}

export interface PageHead {
  /** main の先頭に出す HTML。h1 を1つ含む */
  html: string;
  /** 本文の前に出す見出し。空なら「くわしい記録」だけを出す */
  articleTitle: string;
  /** 本文の後ろに出す HTML */
  tail?: string;
  script?: string;
  bodyClass?: string;
}

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 表のセルの先頭にある整数を読む（「15,855」「40件」「-2」） */
const toInt = (s: string): number => {
  const n = parseInt(s.replace(/,/g, ''), 10);
  return Number.isNaN(n) ? 0 : n;
};

/**
 * docs/weekly-reports.md の「週ごとの数字」の表を読む。数字の置き場所はこの表1か所だけにする。
 * 列: 週 | リプライ数 | 総露出 | 100以上の投稿 | 新規 / 離脱 | フォロワー数 | 記録
 */
export function parseWeekRows(markdown: string): WeekRow[] {
  const rows: WeekRow[] = [];
  for (const line of markdown.split('\n')) {
    if (!/^\|\s*\d+月\d+日〜/.test(line)) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 7) continue;
    const [date, replies, exposure, hits, flow, followers, record] = cells;
    const [gained = '0', lost = '0'] = flow.split('/');
    const link = record.match(/\[(.+?)\]\(\/weekly\/(\d{4}-w\d{2})\)/);
    rows.push({
      id: link?.[2],
      date,
      replies,
      exposure,
      hits: hits.replace(/（.*$/, ''),
      flow,
      net: toInt(gained) - Math.abs(toInt(lost)),
      followers,
      label: link ? link[1] : record,
    });
  }
  return rows;
}

const nextLinks = (items: Array<[string, string]>): string =>
  `<ul class="next">${items.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>`;

const TWO_WEEKS_HEAD =
  '<colgroup><col><col><col></colgroup><thead><tr><td></td><th scope="col">前の週</th><th scope="col">今週</th></tr></thead>';

const bar = (value: string, width: number, now = false): string =>
  `<div class="b${now ? ' now' : ''}"><i style="width:${width}%"></i><span>${value}回</span></div>`;

const signed = (n: number): string => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');

/** トップの最初の画面。題名は原稿の h1（「題：副題」）から取る。
 * 文字は題名と副題だけにし、要約と更新日は数字の下（_middleware.ts）に置く */
export function topHero(title: string): string {
  const [main, sub = ''] = title.split('：');
  return `<div class="stage"><div class="hero"><h1><span>${esc(main)}</span>${sub ? `<small>${esc(sub)}</small>` : ''}</h1></div></div>`;
}

/** トップの「最新週の数字」に添える、週ごとのフォロワー数の棒。数字は週報の一覧の表から読む */
export function followerChart(weeks: WeekRow[]): string {
  if (weeks.length < 2) return '';
  const rows = [...weeks].reverse();
  const max = Math.max(...rows.map((w) => toInt(w.followers)));
  const last = rows.length - 1;
  const cols = rows.map((w, i) => {
    const n = toInt(w.followers);
    return `<li${i === last ? ' class="now"' : ''} title="${esc(w.date)}：${n}人">${i === 0 || i === last ? `<b>${n}</b>` : ''}<i style="height:${(n / max * 100).toFixed(1)}%"></i></li>`;
  }).join('');
  return `<figure class="fc"><ol aria-label="週ごとのフォロワー数。${esc(rows[0].date)}は${esc(rows[0].followers)}、${esc(rows[last].date)}は${esc(rows[last].followers)}">${cols}</ol><figcaption><span>${esc(rows[0].date)}</span><span>${esc(rows[last].date)}</span></figcaption><p class="s">週の終わりのフォロワー数</p></figure>`;
}

// 費用の出典も同じ原稿の「書かせない決まりと、1回だけ起きた事故、かかっている費用」。
// 月ごとの日数の出典: docs/ai-x-account-6-months.md「人に残ったこと1」。合計は151日
const POSTED_DAYS: Array<[string, number]> = [
  ['4月', 27], ['5月', 30], ['6月', 30], ['7月', 30], ['8月', 20], ['9月', 14],
];

const BEFORE_HTML = `<div class="stage night"><h1><span>AIにXの投稿を任せても、</span><span>人に3つ残りました。</span></h1>
<p class="lead">家庭菜園のXアカウントを約6ヶ月、自動で投稿して分かった分担です。</p></div>
<div class="panel"><ol class="six"><li class="me"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><b>撮る</b><span>人</span></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13 7l4 4"/></svg><b>書く</b><span>AI</span></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3L3 10l7 3 3 8z"/><path d="M21 3L10 13"/></svg><b>出す</b><span>自動</span></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16M7 16v-4M12 16V6M17 16V9"/></svg><b>数える</b><span>自動</span></li>
<li class="me"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 10h8"/></svg><b>返す</b><span>人。案はAI</span></li>
<li class="me"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg><b>決める</b><span>人</span></li></ol></div>
<div class="bento"><section class="fee"><h2 class="h">かかった費用</h2><p class="n"><small>月</small>2<small>ドルほど</small></p><p>X API の費用です。5月に確かめたときのペースで、前払いした5ドルを上限にしています。生成AIは無料枠の範囲でした。</p></section>
<section class="days"><h2 class="h">止まったのは、人の手でした</h2><div><p class="n">151<small>日 / 171日</small></p><p>AIは写真が届けば書きます。8月と9月は、写真が届かない日が増えました。</p></div>
<div><ol class="cols" aria-label="月ごとの、投稿があった日数">${POSTED_DAYS.map(([month, days], i) => `<li${i > 3 ? ' class="low"' : ''}><b>${days}</b><i style="height:${days * 4}px"></i><span>${month}</span></li>`).join('')}</ol><p class="s cost">投稿があった日数。2026年4月〜9月20日</p></div></section></div>
<h2 class="h">任せる前に、決めておく3つ</h2>
<ol class="three"><li>写真<span>だれが、1日のどこで撮って送るか</span></li><li>返信<span>送る相手を、どう選ぶか</span></li><li>数字<span>週に1回見る画面に、何を出すか</span></li></ol>
${nextLinks([['/sns-weekly-review', '週1回のシートを見る'], ['/weekly', '任せたあとの数字を見る'], ['/x-impressions-drop', 'もう任せていて、伸びない']])}`;

// 道具の初期表示の例は、2026年11月2日〜8日（12件・平均189.0）と 11月9日〜15日（7件・平均190.9）の実測。
// 1問目は page-scripts.ts の Q[0] と同じ文にする
const CHECK_HTML = `<div class="stage"><h1><span>伸びないとき、</span><span>先に直す所を1つ選ぶ</span></h1></div>
<div class="panel"><h2 class="h first">表示が減ったのは、回数のせい？ 届き方のせい？</h2>
<div class="work">
<form onsubmit="return false">
<table class="tbl">${TWO_WEEKS_HEAD}<tbody>
<tr><th scope="row">投稿回数</th><td class="past"><input id="n0" inputmode="numeric" autocomplete="off" aria-label="前の週に投稿した回数" value="12"></td><td><input id="n1" inputmode="numeric" autocomplete="off" aria-label="今週投稿した回数" value="7"></td></tr>
<tr><th scope="row">表示の合計</th><td class="past"><input id="v0" inputmode="numeric" autocomplete="off" aria-label="前の週の表示回数の合計" value="2268"></td><td><input id="v1" inputmode="numeric" autocomplete="off" aria-label="今週の表示回数の合計" value="1336"></td></tr>
</tbody></table>
<p class="ex"><span id="note">例：うちの11月の数字</span><button type="button" id="clr">自分の数字を入れる</button></p>
<p class="s">表示の合計は、その週に出した投稿の表示回数を足した数です。表示回数は、投稿ごとにXの画面で見られます。</p>
</form>
<section class="res" aria-live="polite"><h2><b id="big">41<small>%減</small></b><span id="ttl">投稿回数が減ったぶんです</span></h2>
<dl class="cmp" id="cmp"><dt>投稿回数</dt><dd id="ra" class="hit">${bar('12', 62)}${bar('7', 36.2, true)}</dd><dt>1回の表示</dt><dd id="rb">${bar('189', 61.4)}${bar('191', 62, true)}</dd></dl>
<div class="say"><img src="/static/ojiichan-avatar.jpg" alt="おじいちゃん" width="48" height="48"><p id="say">文章は直さんでええ。
出せんかったわけが先じゃ。</p></div>
<a class="btn on" id="carry" href="/sns-weekly-review">来週やることを1つ決める</a></section>
</div></div>
<section class="ask" id="ask"><div><h2 class="h">4つの質問で、直す所を選ぶ</h2><p class="lead">届き方が減っていたとき、数字が手元にないときはこちらです。今週と前の週を比べて答えてください。</p></div>
<div class="quiz" id="q"><div class="steps" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div><p class="s">質問 1 / 4</p><h2 tabindex="-1">投稿した日数は？</h2><div class="opts"><button type="button" class="btn" data-o="0">減った</button><button type="button" class="btn" data-s>前の週と変わらない</button></div></div></section>
<noscript><p class="s">質問が動かないときは、下の「前の週と並べる4項目」の表を見てください。</p></noscript>`;

const sheetRow = (key: string, label: string): string =>
  `<tr><th scope="row">${label}<small data-diff="${key}"></small></th><td class="past"><input name="${key}2" inputmode="numeric" autocomplete="off" aria-label="前の週：${label}"></td><td><input name="${key}1" inputmode="numeric" autocomplete="off" aria-label="今週：${label}"></td></tr>`;

const SHEET_HTML = `<div class="stage s-basket"><h1><span>週に1回、5分。</span><span>来週やることを1つ決める</span></h1></div>
<form class="sheet panel" id="form" onsubmit="return false"><div><table class="tbl">${TWO_WEEKS_HEAD}<tbody>${sheetRow('a', '投稿日数')}${sheetRow('b', 'フォロワー')}${sheetRow('c', '最多の表示')}</tbody></table>
<p class="s cost">「最多の表示」は、いちばん見られた投稿の表示回数です。分からない数字は空けたままで構いません。</p></div>
<div class="last"><label>来週、1つだけすること<textarea name="n"></textarea></label><a class="txt" href="/x-impressions-drop#ask">決まらないときは、4つの質問で選ぶ</a>
<details><summary>くわしく書く</summary><table class="tbl">${TWO_WEEKS_HEAD}<tbody>${sheetRow('d', 'リプライ数')}${sheetRow('e', 'リプライの表示')}</tbody></table><label>気になった投稿と、その数字<textarea name="p"></textarea></label><label>分かったこと<textarea name="k"></textarea></label><label>まだ分からないこと<textarea name="u"></textarea></label></details>
<button type="button" class="btn on" id="copy">書いた内容をコピーする</button><p id="copied" class="s" role="status">書いた内容は、どこにも送信されません。</p><label id="manual" hidden>コピーする文面<textarea readonly rows="10"></textarea></label></div></form>
${nextLinks([['/weekly/2026-w39', '記入例を見る'], ['/x-impressions-drop#ask', '4つの質問で決める'], ['/weekly', 'うちの毎週の数字を見る']])}`;

function weeklyHtml(weeks: WeekRow[]): string {
  const max = Math.max(1, ...weeks.map((w) => Math.abs(w.net)));
  const items = weeks.map((w) => {
    const tag = w.id ? 'a' : 'div';
    return `<li><${tag} class="r"${w.id ? ` href="/weekly/${w.id}"` : ''} data-net="${w.net}" data-rep="${toInt(w.replies)}" data-exp="${toInt(w.exposure)}"><span class="d">${esc(w.date)}</span><span class="v">${signed(w.net)}人</span><span class="m"><i${w.net < 0 ? ' class="neg"' : ''} style="width:${(Math.abs(w.net) / max * 100).toFixed(1)}%"></i></span><span class="s">${esc(w.label)}</span></${tag}></li>`;
  }).join('\n');
  return `<div class="stage s-vine"><h1><span>AIに任せたXの、</span><span>毎週の数字</span></h1></div>
<div class="panel"><div class="top2"><div class="stat"><p class="n">${toInt(weeks[0].followers)}<small>人</small></p><p>${esc(weeks[0].date)}のフォロワー数です。4月4日に1人から始めました。週を押すと、試したことと結果が見られます。</p></div>${followerChart(weeks)}</div></div>
<div class="sw" role="group" aria-label="棒で比べる数字" hidden><button type="button" data-k="net" aria-pressed="true">フォロワー</button><button type="button" data-k="rep" aria-pressed="false">リプライ数</button><button type="button" data-k="exp" aria-pressed="false">リプライの表示</button></div>
<ul class="wk">
${items}
</ul>
<p class="s note">1つのアカウントの記録です。リプライや投稿が、フォロワーの増減の原因だったとは言えません。</p>
${nextLinks([['/sns-weekly-review', '自分の週を書く'], ['/x-impressions-drop#ask', '4つの質問で決める'], ['/ai-x-operation', 'AIに投稿を任せる前に読む']])}`;
}

function weekHead(id: string, title: string, markdown: string, weeks: WeekRow[]): PageHead | undefined {
  const index = weeks.findIndex((w) => w.id === id);
  // 一覧の表にまだ足していない週は、原稿の題名だけで出す
  if (index < 0) return undefined;
  const week = weeks[index];
  const older = weeks[index + 1];
  const newer = weeks[index - 1];
  const pager = (label: string): string => `<nav class="pager" aria-label="${label}">${older?.id ? `<a href="/weekly/${older.id}">← 前の週</a>` : '<span>最初の週</span>'}<a href="/weekly">一覧</a>${newer?.id ? `<a href="/weekly/${newer.id}">次の週 →</a>` : '<span>最新の週</span>'}</nav>`;
  // 題名は「Xの週次振り返り実例：◯◯な週（2026年…）」の形。前置きと期間は小さい字へ分ける
  const period = title.match(/（(\d{4}年[^）]*)）\s*$/)?.[1] ?? week.date;
  const headline = title.replace(/^Xの週次振り返り実例：/, '').replace(/（\d{4}年[^）]*）\s*$/, '');
  const plan = markdown.match(/^## 6\.[^\n]*\n[\s\S]*?\*\*([\s\S]+?)\*\*/m)?.[1];
  const row = (label: string, pick: (w: WeekRow) => string): string =>
    `<tr><th scope="row">${label}</th><td>${older ? esc(pick(older)) : '—'}</td><td>${esc(pick(week))}</td></tr>`;
  return {
    html: `<div class="stage s-vine">${pager('前後の週')}
<p class="s period">Xの週次振り返り実例・${esc(period)}</p>
<h1>${esc(headline)}</h1></div>
<div class="panel"><table class="vs"><thead><tr><td></td><th scope="col">前の週</th><th scope="col">この週</th></tr></thead><tbody>${row('フォロワー', (w) => w.followers)}${row('新規 / 離脱', (w) => w.flow)}${row('リプライ数', (w) => w.replies)}${row('リプライの表示', (w) => `${w.exposure}回`)}${row('100回以上表示', (w) => w.hits)}</tbody></table></div>
${plan ? `<h2 class="h">次の週に、1つだけ試すこと</h2>\n<p class="one">${esc(plan)}</p>` : ''}`,
    articleTitle: '',
    tail: pager('前後の週（下）'),
    bodyClass: 'p-week',
  };
}

/** 正規 URL から最初の画面を引く。無いページ（技術の記録・about・404）は undefined */
export function buildPageHead(path: string, title: string, markdown: string, weeks: WeekRow[]): PageHead | undefined {
  switch (path) {
    case '/ai-x-operation':
      return { html: BEFORE_HTML, articleTitle: title, bodyClass: 'p-night' };
    case '/x-impressions-drop':
      return { html: CHECK_HTML, articleTitle: title, script: `${SPLIT_JS}\n${CHECK_JS}` };
    case '/sns-weekly-review':
      return { html: SHEET_HTML, articleTitle: title, script: SHEET_JS };
    case '/weekly':
      return weeks.length
        ? { html: weeklyHtml(weeks), articleTitle: title, script: WEEKLY_JS, bodyClass: 'p-weekly' }
        : undefined;
    default: {
      const id = path.match(/^\/weekly\/(\d{4}-w\d{2})$/)?.[1];
      return id ? weekHead(id, title, markdown, weeks) : undefined;
    }
  }
}
