// 主なページの「最初の画面」（2026-12-29 リニューアル）。原稿の本文は、この下に全文を残す。
// 見本と決まりは、手元の design/ にある（Git の対象外）
import { COPY_JS, WEEKLY_JS } from './page-scripts';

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
  /** 最初の画面と重なる所を、本文から外す */
  prose?: (html: string) => string;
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

const signed = (n: number): string => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');

/** トップの最初の画面。題名は原稿の h1（「題：副題」）から取る。
 * 文字は題名と副題だけにし、要約と更新日は数字の下（_middleware.ts）に置く */
export function topHero(title: string): string {
  const [main, sub = ''] = title.split('：');
  return `<div class="stage"><div class="hero"><h1><span>${esc(main)}</span>${sub ? `<small>${esc(sub)}</small>` : ''}</h1></div></div>`;
}

/** トップの「最新週の数字」に添える、週ごとのフォロワー数の線。数字は週報の一覧の表から読む */
// フォロワー数は前の週から積み重なる数字なので、棒ではなく線で出す（2026-12-30）。
// 目盛りは0から始めないので、目盛りの数字と「○人から」の断り書きを必ず一緒に出す
export function followerChart(weeks: WeekRow[]): string {
  if (weeks.length < 2) return '';
  const rows = [...weeks].reverse();
  const values = rows.map((w) => toInt(w.followers));
  const max = Math.max(...values);
  const min = Math.min(...values);
  const step = max - min > 200 ? 100 : 50;
  const low = Math.max(0, Math.floor((min - 1) / step) * step);
  const high = max + (max - low) * 0.05;
  const last = rows.length - 1;
  const up = (n: number): string => ((n - low) / (high - low) * 100).toFixed(2);
  const ticks: string[] = [];
  for (let n = low; n <= max; n += step) ticks.push(`<span style="bottom:${up(n)}%">${n}</span>`);
  const points = values.map((n, i) => `${((i + 0.5) / rows.length * 100).toFixed(2)},${(100 - Number(up(n))).toFixed(2)}`).join(' ');
  const items = rows.map((w, i) => {
    const mark = i === last ? ' class="now"' : i === 0 ? ' class="first"' : '';
    return `<li${mark} style="--y:${up(values[i])}%"><span>${esc(w.date)}<b>${values[i]}人</b></span>${i === 0 || i === last ? `<strong aria-hidden="true">${values[i]}</strong>` : ''}</li>`;
  }).join('');
  return `<figure class="fc"><div class="plot"><div class="ticks" aria-hidden="true">${ticks.join('')}</div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${points}"/></svg><ol aria-label="週ごとのフォロワー数">${items}</ol></div><figcaption><span>${esc(rows[0].date)}</span><span>${esc(rows[last].date)}</span></figcaption><p class="s">週の終わりのフォロワー数。${low > 0 ? `目盛りは${low}人から` : ''}</p></figure>`;
}

// 費用の出典も同じ原稿の「書かせない決まりと、1回だけ起きた事故、かかっている費用」。
// 月ごとの日数の出典: docs/ai-x-account-6-months.md「人に残ったこと1」。合計は151日
const POSTED_DAYS: Array<[string, number]> = [
  ['4月', 27], ['5月', 30], ['6月', 30], ['7月', 30], ['8月', 20], ['9月', 14],
];

const BEFORE_HTML = `<div class="stage s-egg"><h1><span>AIにXの投稿を任せても、</span><span>人に3つ残りました。</span></h1>
<p class="lead">Xを約6ヶ月、自動投稿して分かった分担</p></div>
<div class="panel" id="work"><ol class="six"><li class="me"><img src="/static/work-shoot.svg" alt="" width="80" height="80"><b>撮る</b><span><i>人</i></span></li>
<li><img src="/static/work-write.svg" alt="" width="80" height="80"><b>書く</b><span>AI</span></li>
<li><img src="/static/work-send.svg" alt="" width="80" height="80"><b>出す</b><span>自動</span></li>
<li><img src="/static/work-count.svg" alt="" width="80" height="80"><b>数える</b><span>自動</span></li>
<li class="me"><img src="/static/work-reply.svg" alt="" width="80" height="80"><b>返す</b><span><i>人</i>案はAI</span></li>
<li class="me"><img src="/static/work-decide.svg" alt="" width="80" height="80"><b>決める</b><span><i>人</i></span></li></ol></div>
<div class="bento"><section class="fee"><h2 class="h">かかった費用</h2><p class="n"><small>月</small>2<small>ドルほど</small></p><p data-w>X API の費用です。5月に確かめたときのペースで、前払いした5ドルを上限にしています。生成AIは無料枠の範囲でした。</p></section>
<section class="days"><h2 class="h">止まったのは、人の手でした</h2><div><p class="n">151<small>日 / 171日</small></p><p data-w>AIは写真が届けば書きます。8月と9月は、写真が届かない日が増えました。</p></div>
<div><ol class="cols" aria-label="月ごとの、投稿があった日数">${POSTED_DAYS.map(([month, days], i) => `<li${i > 3 ? ' class="low"' : ''}><b>${days}</b><i style="height:${days * 4}px"></i><span>${month}</span></li>`).join('')}</ol><p class="s cost">投稿があった日数。濃い棒は、写真が届かない日が増えた月。2026年4月〜9月20日</p></div></section></div>
<h2 class="h">任せる前に、決めておく3つ</h2>
<ol class="three"><li>写真<span>だれが、1日のどこで撮って送るか</span></li><li>返信<span>送る相手を、どう選ぶか</span></li><li>数字<span>週に1回見る画面に、何を出すか</span></li></ol>
${nextLinks([['/sns-weekly-review', '週1回のシートを見る'], ['/weekly', '任せたあとの数字を見る'], ['/x-impressions-drop', 'もう任せていて、伸びない']])}`;

// 担当の表と「決めておく3つ」は最初の画面と同じ内容。原稿（.md）には残し、画面では本文と目次から外す
const beforeProse = (html: string): string =>
  html
    .replace(/(<p>写真をLINEに送ったあとは、[^<]*)<\/p>\s*<div class="tw[^>]*>[\s\S]*?<\/table><\/div>/, '$1作業ごとの担当は、<a href="#work">このページの最初の図</a>にまとめました。</p>')
    .replace(/<h2[^>]*>AIに任せる前に決めておく3つ<\/h2>\s*<ol>[\s\S]*?<\/ol>/, '')
    .replace(/<li><a [^>]*>AIに任せる前に決めておく3つ<\/a><\/li>\n?/, '');

// 減ったものと、先にすること。原稿の「前の週と並べる4項目」の表と同じ内容を、上から順に選べる形にしたもの
const PICKS: Array<[string, string]> = [
  ['投稿した日が減った', '投稿を出せなかった理由を片づける'],
  ['リプライの件数が減った', 'リプライの件数を戻す'],
  ['リプライの件数は同じで、表示だけ減った', 'リプライを送る相手の選び方を見直す'],
  ['100回以上表示された投稿の本数は同じで、合計だけ減った', '前の週に、大きく表示された1本がなかったかを見る'],
  ['新しくフォローした人が減った', '投稿した日とリプライの件数を、もう一度見る'],
  ['どれも前の週と変わらない', '投稿の中身を、1つだけ変える'],
];

const CHECK_HTML = `<div class="stage"><h1><span>伸びないとき、</span><span>先に直す所を1つ選ぶ</span></h1><p class="lead">上から見て、最初に当てはまった所だけ直す</p></div>
<div class="panel" id="ask"><table class="pick"><thead><tr><th scope="col">前の週と比べて</th><th scope="col">先にすること</th></tr></thead><tbody>${PICKS.map(([when, act]) => `<tr><th scope="row"><p data-w>${when}</p></th><td><p data-w>${act}</p></td></tr>`).join('')}</tbody></table></div>
<p class="s note">2つ同時に変えると、翌週の数字がどちらの結果なのか分からなくなります。</p>
${nextLinks([['/sns-weekly-review', '決めたことを書く枠を見る'], ['/weekly', 'うちの毎週の数字を見る'], ['/ai-x-operation', 'AIに任せる前に読む']])}`;

// 同じ表を1ページに2回出さない。原稿（.md）には表を残し、画面では最初の表へ案内する
const checkProse = (html: string): string =>
  html.replace(/<p>用意するのは、[^<]*<\/p>\s*<div class="tw[^>]*>[\s\S]*?<\/table><\/div>/, '<p>用意するのは、Xのアナリティクスの今週と前の週の数字です。見る順番は、<a href="#ask">このページの最初の表</a>にまとめました。</p>');

const copyButton = (label: string): string =>
  `<button type="button" class="btn on" data-copy hidden>${label}</button><p class="s" role="status"></p>`;

/** 記入例は 2026年9月21日〜27日の実測（原稿の「記入済みのシート」と同じ数字）。空の枠は、原稿の最初の枠をそのまま使う */
function sheetHtml(blank: string): string {
  const row = (label: string, before: string, now: string): string =>
    `<tr><th scope="row">${label}</th><td>${before}</td><td>${now}</td></tr>`;
  return `<div class="stage s-basket"><h1><span>週に1回、5分。</span><span>来週やることを1つ決める</span></h1></div>
<div class="panel duo"><section><h2 class="h">記入例</h2><p class="s">2026年9月21日〜27日の実測</p>
<table class="vs"><thead><tr><td></td><th scope="col">前の週</th><th scope="col">今週</th></tr></thead><tbody>${row('投稿した日数', '4日', '7日')}${row('フォロワー', '134人', '142人')}${row('いちばん<wbr>見られた投稿', '97回', '185回')}</tbody></table>
<div class="one"><p class="s">来週、1つだけすること</p><p data-w>芽の変化を書いた投稿を、もう1本出す</p></div></section>
<section id="blank"><h2 class="h">空の枠</h2><p class="s">メモアプリなどに貼って使います</p>
<pre>${esc(blank)}</pre>${copyButton('空の枠をコピーする')}</section></div>
${nextLinks([['/weekly/2026-w39', '記入例の週をくわしく見る'], ['/x-impressions-drop', '先に直す所を選ぶ表を見る'], ['/weekly', 'うちの毎週の数字を見る']])}`;
}

// 短い枠は最初の画面にあるので、本文では案内に替える。くわしい枠にはコピーのボタンを付ける
const sheetProse = (html: string): string =>
  html
    .replace(/<pre><code[^>]*>前の週 \/ 今週[\s\S]*?<\/code><\/pre>/, '<p>最初に書くのは、<a href="#blank">このページの最初にある空の枠</a>の4行だけです。</p>')
    // くわしい2枚は長いので、押すと開く形にたたむ。中身は最初から HTML に入っている
    .replace(/<pre><code[^>]*>今週のSNS振り返り（2026年[\s\S]*?<\/code><\/pre>/, '<details class="fold"><summary>記入済みのシートを開く</summary>$&</details>')
    .replace(/<pre><code[^>]*>今週のSNS振り返り（____年[\s\S]*?<\/code><\/pre>/, `<details class="fold"><summary>空のシートを開く</summary>$&${copyButton('くわしい枠をコピーする')}</details>`);

function weeklyHtml(weeks: WeekRow[]): string {
  const max = Math.max(1, ...weeks.map((w) => Math.abs(w.net)));
  const items = weeks.map((w) => {
    const tag = w.id ? 'a' : 'div';
    return `<li><${tag} class="r"${w.id ? ` href="/weekly/${w.id}"` : ''} data-net="${w.net}" data-rep="${toInt(w.replies)}" data-exp="${toInt(w.exposure)}"><span class="d">${esc(w.date)}</span><span class="v">${signed(w.net)}人</span><span class="m"><i${w.net < 0 ? ' class="neg"' : ''} style="width:${(Math.abs(w.net) / max * 100).toFixed(1)}%"></i></span><span class="s">${esc(w.label)}</span></${tag}></li>`;
  }).join('\n');
  return `<div class="stage s-vine"><h1><span>AIに任せたXの、</span><span>毎週の数字</span></h1></div>
<div class="panel"><div class="top2"><div class="stat"><p class="n">${toInt(weeks[0].followers)}<small>人</small></p><p data-w>${esc(weeks[0].date)}のフォロワー数です。4月4日に1人から始めました。週を押すと、試したことと結果が見られます。</p></div>${followerChart(weeks)}</div></div>
<h2 class="h">週ごとに見比べる</h2>
<div class="sw" role="group" aria-label="棒で比べる数字" hidden><button type="button" data-k="net" aria-pressed="true">フォロワー</button><button type="button" data-k="rep" aria-pressed="false">リプライ数</button><button type="button" data-k="exp" aria-pressed="false">リプライの表示</button></div>
<p class="s key">濃い棒が最新の週、白抜きの棒はフォロワーが減った週です。</p>
<ul class="wk">
${items}
</ul>
<p class="s note">1つのアカウントの記録です。リプライや投稿が、フォロワーの増減の原因だったとは言えません。</p>
${nextLinks([['/sns-weekly-review', '週1回のシートを見る'], ['/x-impressions-drop', '先に直す所を選ぶ表を見る'], ['/ai-x-operation', 'AIに投稿を任せる前に読む']])}`;
}

/** 週報の本文。1手そのものは最初の画面に出ているので、本文では理由だけを残す（同じ文を2回出さない） */
function weekProse(html: string): string {
  return html.replace(/(<h2[^>]*>来週の1手を選んだ理由<\/h2>)\s*<p><strong>[\s\S]*?<\/strong><\/p>/, '$1');
}

function weekHead(id: string, title: string, markdown: string, weeks: WeekRow[]): PageHead | undefined {
  const index = weeks.findIndex((w) => w.id === id);
  // 一覧の表にまだ足していない週は、原稿の題名だけで出す
  if (index < 0) return undefined;
  const week = weeks[index];
  const older = weeks[index + 1];
  const newer = weeks[index - 1];
  // 上は今どの週にいるかと戻り先だけ。下は読み終えた人が次を選べるよう、日付とその週に起きたことを出す
  const step = (w: WeekRow | undefined, name: string, rel: string): string =>
    w?.id ? `<a rel="${rel}" href="/weekly/${w.id}" aria-label="${name}（${esc(w.date)}）" title="${name}（${esc(w.date)}）"></a>` : `<span role="img" aria-label="${name}はありません"></span>`;
  const topNav = `<nav class="wnav" aria-label="前後の週"><a href="/weekly">毎週の記録</a><div>${step(older, '前の週', 'prev')}${step(newer, '次の週', 'next')}</div></nav>`;
  const card = (w: WeekRow | undefined, name: string, rel: string): string =>
    w?.id ? `<a rel="${rel}" href="/weekly/${w.id}"><span class="s">${name}</span><strong>${esc(w.date)}</strong><span class="w">${esc(w.label)}</span></a>` : '';
  const endNav = `<nav class="wend" aria-label="ほかの週を読む"><h2 class="h">ほかの週を読む</h2><div>${card(older, '前の週', 'prev')}${card(newer, '次の週', 'next')}</div><p><a class="solo" href="/weekly">毎週の記録の一覧を見る</a></p></nav>`;
  // 題名は「Xの週次振り返り実例：◯◯な週（2026年…）」の形。前置きと期間は小さい字へ分ける
  const period = title.match(/（(\d{4}年[^）]*)）\s*$/)?.[1] ?? week.date;
  const headline = title.replace(/^Xの週次振り返り実例：/, '').replace(/（\d{4}年[^）]*）\s*$/, '');
  const plan = markdown.match(/^## 来週の1手を選んだ理由\n[\s\S]*?\*\*([\s\S]+?)\*\*/m)?.[1];
  const row = (label: string, pick: (w: WeekRow) => string): string =>
    `<tr><th scope="row">${label}</th><td>${older ? esc(pick(older)) : '—'}</td><td>${esc(pick(week))}</td></tr>`;
  return {
    html: `<div class="stage s-vine">${topNav}
<p class="s period">Xの週次振り返り実例・${esc(period)}</p>
<h1>${esc(headline)}</h1></div>
<div class="panel"><table class="vs"><thead><tr><td></td><th scope="col">前の週</th><th scope="col">この週</th></tr></thead><tbody>${row('フォロワー', (w) => w.followers)}${row('新規 / 離脱', (w) => w.flow)}${row('リプライ数', (w) => w.replies)}${row('リプライの表示', (w) => `${w.exposure}回`)}${row('100回以上表示', (w) => w.hits)}</tbody></table></div>
${plan ? `<h2 class="h">次の週に、1つだけ試すこと</h2>\n<p class="one">${esc(plan)}</p>` : ''}`,
    articleTitle: '',
    prose: weekProse,
    tail: endNav,
    bodyClass: 'p-week',
  };
}

/** 正規 URL から最初の画面を引く。無いページ（技術の記録・about・404）は undefined */
export function buildPageHead(path: string, title: string, markdown: string, weeks: WeekRow[]): PageHead | undefined {
  switch (path) {
    case '/ai-x-operation':
      return { html: BEFORE_HTML, articleTitle: title, prose: beforeProse };
    case '/x-impressions-drop':
      return { html: CHECK_HTML, articleTitle: title, prose: checkProse };
    case '/sns-weekly-review':
      return {
        html: sheetHtml(markdown.match(/```text\n([\s\S]*?)\n```/)?.[1] ?? ''),
        articleTitle: title,
        prose: sheetProse,
        script: COPY_JS,
      };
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
