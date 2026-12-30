// 見出しや案内の文が、語の途中で改行されないようにする。
// 折り返してよい所（文節の切れ目）にだけ <wbr> を入れ、CSS の word-break: keep-all でほかの所では折らない。
// ブラウザ任せの word-break: auto-phrase は Chrome 系でしか効かないため、HTML を作るときに決める

const AFTER_MARK = /[、。：？！・]/;
const OPEN = /[「（『【]/;
const KANA = /[ぁ-ん]/;
const HEAD = /[一-龠々ァ-ヴA-Za-z0-9]/;
const PARTICLE = /[はがをにでとものへてばずから]/;
const LOOSE = /[たるうくなついやすむ]/;
const KATAKANA = /[ァ-ヴー]/;
const KANJI = /[一-龠々]/;
const LONG = 10;

type Rule = (before: string, prev: string, next: string) => boolean;

const strict: Rule = (before, prev, next) => {
  if (AFTER_MARK.test(prev)) return !/[」）』】、。]/.test(next);
  if (prev === '\u2060') return false;
  if (/[」）』】]/.test(prev)) return HEAD.test(next) || OPEN.test(next);
  if (OPEN.test(next)) return !OPEN.test(prev);
  // 「〜しか わからん」。「しかし」「しかた」は切らない
  if (before === 'し' && prev === 'か') return /[ぁ-ん]/.test(next) && !/[したもけっ]/.test(next);
  if (!PARTICLE.test(prev) || !HEAD.test(next)) return false;
  // 「1か月」「残ったこと1」は切らない
  return !(prev === 'か' && /[0-9数何]/.test(before)) && !(before === 'こ' && prev === 'と' && /[0-9]/.test(next));
};
const loose: Rule = (_before, prev, next) => LOOSE.test(prev) && HEAD.test(next);
const script: Rule = (before, prev, next) =>
  before !== '' && !(before === 'ま' && prev === 'だ') && !(prev === 'り' && next === '返') && ((KATAKANA.test(prev) && KANJI.test(next)) || (KANJI.test(prev) && KATAKANA.test(next)) || (KANA.test(prev) && HEAD.test(next)));

function split(text: string, rule: Rule): string[] {
  const parts: string[] = [];
  let from = 0;
  for (let i = 1; i < text.length; i += 1) {
    if (rule(text[i - 2] ?? '', text[i - 1], text[i])) {
      parts.push(text.slice(from, i));
      from = i;
    }
  }
  parts.push(text.slice(from));
  return parts;
}

/** 文節に分ける。長いまま残ったかたまりだけ、ゆるい切れ目でもう一度分ける */
export function phrases(text: string): string[] {
  return split(text, strict)
    .flatMap((part) => (part.length > LONG ? split(part, loose) : [part]))
    .flatMap((part) => (part.length > LONG ? split(part, script) : [part]));
}

/** 表の見出し用。スマホの細い欄でも語の途中で折れないよう、短い言葉も切れ目ごとに分ける */
const headerBreak: Rule = (before, prev, next) =>
  (before === '以' && prev === '上' && HEAD.test(next)) || (KANJI.test(prev) && /[A-Za-z]/.test(next)) || (prev === '働' && next === '日');
export const markHeader = (html: string): string =>
  /</.test(html)
    ? mark(html)
    : [strict, loose, script, headerBreak].reduce((parts, rule) => parts.flatMap((part) => split(part, rule)), [html]).join('<wbr>');

// 切り分けの間だけ使う見えない印（U+2060）を、折り返さない <bdi> に替える。印のまま残すと、コピーや検索の邪魔になる
const unsplit = (html: string): string =>
  html
    .replace(/[A-Za-z]+(?:-\u2060[A-Za-z]+)+/g, (word) => `<bdi>${word.replace(/\u2060/g, '')}</bdi>`)
    .replace(/(.)\u2060(.)/g, '<bdi>$1$2</bdi>')
    .replace(/\u2060/g, '');

export const mark = (html: string): string =>
  html.replace(/(<[^>]*>)|([^<]+)/g, (_match, tag: string | undefined, text: string | undefined) =>
    tag ?? unsplit(phrases((text ?? '').replace(/([A-Za-z0-9.)]) (?=[ぁ-ん0-9])/g, '$1\u00a0').replace(/([」）』】%])(?=[ぁ-ん])/g, '$1\u2060').replace(/([A-Za-z]-)(?=[A-Za-z])/g, '$1\u2060')).join('<wbr>')));

const block = (open: string, inner: string, close: string): string =>
  // 画面の操作で文を差し替える見出しは、切れ目を入れてもすぐ消えるので触らない
  /tabindex=|id="ttl"/.test(open + inner) ? open + inner + close : `${open.slice(0, -1)} data-w>${mark(inner)}${close}`;

/** スマホで3行以上になる字数。ここから先は文章として読むので、文節でそろえず行末まで詰める */
const SENTENCE_LENGTH = 28;
export const isLong = (html: string): boolean => html.replace(/<[^>]*>/g, '').trim().length > SENTENCE_LENGTH;

/** 説明の文。短ければ文節で折り、長ければ行末まで詰める（文節で折ると右端がそろわない） */
const text = (open: string, inner: string, close: string): string => {
  const plain = open.replace(' data-w', '');
  return isLong(inner) ? `${plain.slice(0, -1)} data-fill>${inner.replace(/<wbr>/g, '')}${close}` : block(plain, inner, close);
};

/** 見出し・目次・入口・案内・短い説明だけに切れ目を入れる。本文の段落には入れない */
export function markPhrases(html: string): string {
  // トップだけは、カードの短い説明（見出しの後ろの文）にも入れる。記事の箇条書きは本文なので入れない
  const source = html.includes('class="flow"')
    ? html.replace(/(<li>)(<strong>[^<]*<\/strong>)([^<]+)(<\/li>)/g, (_m, o: string, title: string, i: string, c: string) => (isLong(i) ? `${o.slice(0, -1)} data-fill>${title}${i}${c}` : `${o.slice(0, -1)} data-w>${title}${mark(i)}${c}`))
    : html;
  return source
    .replace(/(<(h[1-3])\b[^>]*>)([\s\S]*?)(<\/\2>)/g, (_m, o: string, _t, i: string, c: string) => block(o, i, c))
    .replace(/(<(?:strong|summary)>)([^<]*)(<\/(?:strong|summary)>)/g, (_m, o: string, i: string, c: string) => block(o, i, c))
    // 原稿の外（page-heads.ts）で data-w を付けた段落
    .replace(/(<p data-w>)([^<]*)(<\/p>)/g, (_m, o: string, i: string, c: string) => text(o, i, c))
    // 分担の図の説明
    .replace(/(<\/strong>)(<span>)([^<]*)(<\/span>)/g, (_m, before: string, o: string, i: string, c: string) => before + text(o, i, c))
    .replace(/(<span class="route-[qa]">)([^<]*)(<\/span>)/g, (_m, o: string, i: string, c: string) => text(o, i, c))
    .replace(/(<p class="(?:lead|s)(?: [a-z]+)?">)([^<]*)(<\/p>)/g, (_m, o: string, i: string, c: string) => text(o, i, c))
    .replace(/(<ol class="three">)([\s\S]*?)(<\/ol>)/g, (_m, o: string, i: string, c: string) => block(o, i, c))
    .replace(/(<li>\s*|<p>\s*)(<a [^>]*>)([^<]*)(<\/a>\s*<\/(?:li|p)>)/g, (_m, before: string, o: string, i: string, c: string) => `${before}${o}${block('<span>', i, '</span>')}${c}`);
}
