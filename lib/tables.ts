// 記事の表を、画面の幅に合わせて出すための下ごしらえ（2026-12-30）。原稿の表は変えない。
// 文章の入った表は、スマホでは1行を1つのまとまりとして縦に読む（class="stack"）。
// 数字を見比べる表は、表のまま横に流す。見た目は view-css.ts の「記事の表」
import { isLong, mark, markHeader } from './phrase';

interface Cell {
  open: string;
  html: string;
  length: number;
}

const readCells = (row: string): Cell[] =>
  [...row.matchAll(/<t[hd]([^>]*)>([\s\S]*?)<\/t[hd]>/g)].map((m) => ({
    open: m[1],
    html: m[2],
    length: m[2].replace(/<[^>]*>/g, '').trim().length,
  }));

const escAttr = (html: string): string => html.replace(/<[^>]*>/g, '').trim().replace(/"/g, '&quot;');

/** これ以上の字数の列が2列目より後ろにあれば、文章の入った表とみなす */
const SENTENCE = 15;
/** 1列目だけが長い表（User-Agent の一覧など）を縦にする字数 */
const LONG_FIRST = 30;
/** 列がこれ以上あり、1列目に文が入る表（週報の「気になった投稿」）も、横に流すと右の列が隠れるので縦にする */
const MANY_COLUMNS = 5;
/** 縦に積むと長くなりすぎる行数 */
const MAX_ROWS = 10;
/** 見出しと値を1行に並べる列：数字だけならこの字数まで */
const SHORT = 10;
/** 言葉の列でも、この字数までなら1行に並べる（「リプライ」「自発投稿」など） */
const SHORT_WORD = 7;
/** 値が無いことを示すだけのマス。縦に積むときは出さない */
const isBlank = (html: string | undefined): boolean => /^\s*—\s*$/.test(html ?? '');

const phrase = (html: string): string => (isLong(html) ? html : mark(html));

export function dressTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (_match, inner: string) => {
    const [head, ...body] = [...inner.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => readCells(m[1]));
    if (!head) return `<table>${inner}</table>`;
    const widest = head.map((_, i) => Math.max(0, ...body.map((row) => row[i]?.length ?? 0)));
    const stack = body.length <= MAX_ROWS && (widest[0] >= LONG_FIRST || (head.length >= MANY_COLUMNS && widest[0] >= SENTENCE) || widest.slice(1).some((n) => n >= SENTENCE));
    const numeric = head.map((_, i) => widest[i] <= SHORT && body.every((row) => isBlank(row[i]?.html) || /^(?:<[^>]*>|[\s約+−±-])*\d/.test(row[i]?.html ?? '')));
    // display を変えると表として読み上げられなくなるので、縦に積む表には role を書いておく
    const role = (name: string): string => (stack ? ` role="${name}"` : '');
    const th = head.map((c) => `<th${c.open}${role('columnheader')} data-w>${markHeader(c.html)}</th>`).join('');
    const rows = body.map((row) => `<tr${role('row')}>${row.map((c, i) => {
      const label = stack && (i > 0 || widest[0] <= 3) ? ` data-l="${escAttr(head[i]?.html ?? '')}"` : '';
      const oneLine = numeric[i] || widest[i] <= SHORT_WORD;
      const short = stack && i > 0 && (oneLine || isBlank(c.html)) ? ` class="k${isBlank(c.html) ? ' none' : ''}"` : '';
      return `<td${c.open}${role('cell')}${short}${label} ${isLong(c.html) ? 'data-fill' : 'data-w'}>${label ? `<div>${phrase(c.html)}</div>` : phrase(c.html)}</td>`;
    }).join('')}</tr>`).join('\n');
    return `<div class="tw${stack ? ' stack' : ''}" tabindex="0" role="group" aria-label="表"><table${role('table')}><thead${role('rowgroup')}><tr${role('row')}>${th}</tr></thead><tbody${role('rowgroup')}>${rows}</tbody></table></div>`;
  });
}
