/**
 * Cloudflare Pages Middleware
 *
 * 役割:
 * 1. 全リクエストを D1 に記録（user-agent から AI bot を検出）
 * 2. `/` を `/index.md` の content で HTML 配信（2026-05-21 変更: 302 redirect を廃止）
 * 3. 人向け URL（/weekly/2026-w48 など）を、対応する .md から HTML にして返す
 * 4. `?view` 付きのアクセスを人向け URL へ恒久転送する（2026-11-29 に HTML 表示をやめた）
 * 5. 人向け URL の末尾スラッシュを外して恒久転送する（2026-12-07: `/about/` などが 404 だった）
 *
 * デフォルト挙動: AI 向け raw markdown を text/markdown で返す（/index.md 等への直接アクセス）
 * `/` と人向け URL: marked で HTML 化した human-readable ビュー + 構造化データを返す
 *
 * 詳細: https://developers.cloudflare.com/pages/platform/functions/middleware/
 */

import { marked } from 'marked';
import { buildPageHead, followerChart, topHero, parseWeekRows, type WeekRow } from '../lib/page-heads';
import { COMMON_JS } from '../lib/page-scripts';
import { dressTables } from '../lib/tables';
import { VIEW_CSS } from '../lib/view-css';
import { markPhrases } from '../lib/phrase';

// 画面に出す屋号。2026-11-22 に「AI農業先生方式」から X・note と同じ名前にそろえた（検索語として keywords には旧名を残す）
const SITE_NAME = 'おじいちゃんの畑';

const PRODUCTION_PAGES_HOSTNAME = 'ai-ojiichan-system.pages.dev';

/**
 * `_headers` は Pages Functions が生成したレスポンスには適用されないため、
 * 本番 pages.dev ホストでは Functions 側でも index 許可を明示する。
 * ハッシュ・ブランチ付きのプレビューホストには付与しない。
 */
function setProductionRobotsHeader(headers: Headers, url: URL): void {
  if (url.hostname === PRODUCTION_PAGES_HOSTNAME) {
    headers.set('X-Robots-Tag', 'index, follow');
  }
}

interface Env {
  LOGS_DB: D1Database;
  ADMIN_TOKEN?: string;
  /** Cloudflare Web Analytics の JS snippet に表示される site token */
  CF_WEB_ANALYTICS_TOKEN?: string;
  ASSETS: Fetcher;
}

// AI bot user-agent パターン（小文字で比較）
// 学習用クローラー + 検索質問時のリアルタイム参照 bot 両方を含む
const AI_BOT_PATTERNS: Array<{ pattern: string; name: string }> = [
  // OpenAI（3経路: 学習・検索・ユーザー指示型）
  { pattern: 'gptbot', name: 'GPTBot' },                    // OpenAI 学習
  { pattern: 'oai-searchbot', name: 'OAI-SearchBot' },      // OpenAI 検索インデックス
  { pattern: 'chatgpt-user', name: 'ChatGPT-User' },        // OpenAI ユーザー指示型 URL 取得
  // Anthropic（3経路: 学習・検索・ユーザー指示型）
  { pattern: 'claudebot', name: 'ClaudeBot' },              // Anthropic 学習
  { pattern: 'claude-searchbot', name: 'Claude-SearchBot' },// Anthropic 検索インデックス
  { pattern: 'claude-user', name: 'Claude-User' },          // Anthropic ユーザー指示型 URL 取得
  // Google（4経路: AI 学習・検索 index Desktop/Smartphone・GSC 検査）
  // 順序: google-extended と google-inspectiontool を googlebot より先に置いて誤判定を防ぐ
  { pattern: 'google-extended', name: 'Google-Extended' },  // Gemini 学習
  { pattern: 'google-inspectiontool', name: 'Google-InspectionTool' }, // GSC URL 検査ツール
  { pattern: 'googlebot', name: 'Googlebot' },              // Google 検索 index（Desktop/Smartphone 両方マッチ・AI Overview の参照源）
  // Microsoft/Bing（検索 index + Copilot の参照源）
  // 2026-07-07 追加: IndexNow 送信後、7/6 に Bingbot 訪問を確認したが is_ai_bot=0 で記録されていた
  { pattern: 'bingbot', name: 'Bingbot' },                  // Bing 検索 index + Microsoft Copilot 参照源
  // その他主要 AI bot
  { pattern: 'perplexitybot', name: 'PerplexityBot' },      // Perplexity
  { pattern: 'ccbot', name: 'CCBot' },                      // CommonCrawl
  { pattern: 'bytespider', name: 'Bytespider' },            // ByteDance
  { pattern: 'youbot', name: 'YouBot' },                    // You.com
  { pattern: 'diffbot', name: 'Diffbot' },                  // Diffbot
  { pattern: 'cohere-ai', name: 'cohere-ai' },              // Cohere
  { pattern: 'meta-externalagent', name: 'Meta-ExternalAgent' }, // Meta
  { pattern: 'applebot-extended', name: 'Applebot-Extended' },   // Apple
  { pattern: 'amazonbot', name: 'Amazonbot' },              // Amazon
];

// 2026-08-13: サイトを「SNSの週次振り返り」へ絞り込んだ際に削除した記事の移転先。
// 検索結果・外部リンクの評価を引き継ぎ、閲覧者を最も近い現行コンテンツへ案内する。
const LEGACY_REDIRECTS: Record<string, string> = {
  '/docs/craft-axes.md': '/x-impressions-drop',
  '/docs/failed-experiments.md': '/x-impressions-drop',
  '/docs/reply-activity-drives-growth.md': '/x-impressions-drop',
  '/docs/x-algorithm-reverse-engineered.md': '/x-impressions-drop',
  // 2026-10-02: 同じ問いに答える記事が並んでいたため、投稿分析の記事を
  // インプレッション低下の記事へ統合した。note や X に貼ったリンクの受け皿
  '/sns-post-analysis': '/x-impressions-drop',
  '/docs/growth-to-100.md': '/x-impressions-drop',
  '/docs/learning-loop.md': '/sns-weekly-review',
  '/docs/principles.md': '/sns-weekly-review',
  '/docs/comparison.md': '/sns-weekly-review',
  '/docs/system-overview.md': '/about',
  '/docs/geo-learnings.md': '/about',
  '/docs/geo-learnings-2.md': '/about',
  '/llms-full.txt': '/llms.txt',
  // 2026-09-22: 下書きを drafts/ に置いた間だけ公開されていた URL の受け皿
  '/drafts/bot-detection-on-cloudflare-pages.md': '/cloudflare-bot-detection',
};

// 人が共有・検索から読むための固定URL。Markdown の直URLは AI / ツール連携用に維持し、
// サイト内の導線と sitemap はこちらに統一する。
const READER_ROUTES: Record<string, string> = {
  '/ai-x-operation': '/docs/ai-x-account-6-months.md',
  '/ai-posts-sound-the-same': '/docs/ai-posts-sound-the-same.md',
  '/sns-weekly-review': '/docs/weekly-review-template.md',
  '/weekly': '/docs/weekly-reports.md',
  '/x-impressions-drop': '/docs/x-impressions-drop.md',
  '/cloudflare-bot-detection': '/docs/bot-detection-on-cloudflare-pages.md',
  '/cloudflare-web-analytics-beacon': '/docs/web-analytics-beacon-on-pages-functions.md',
  '/cloudflare-traffic-recheck': '/docs/cloudflare-traffic-recheck.md',
  '/pages-dev-google-index': '/docs/pages-dev-google-index.md',
  '/about': '/about.md',
};

// 週報は毎週1本増えるので、固定表ではなく URL の形から原稿を引く。
// /weekly/2026-w39 → /docs/weekly-report-2026-w39.md
function resolveReaderSource(pathname: string): string | undefined {
  const fixed = READER_ROUTES[pathname];
  if (fixed) return fixed;
  const weekly = pathname.match(/^\/weekly\/(\d{4}-w\d{2})$/);
  return weekly ? `/docs/weekly-report-${weekly[1]}.md` : undefined;
}

// 原文の .md から、人向けの固定URLを引く（resolveReaderSource の逆引き）。
// 同じ記事が HTML と .md の2つの URL で index 可能になっていて、Google が /index.md を
// 「クロール済み・インデックス未登録」にしていた。.md の応答に canonical を付けて、
// 検索の評価は人向け URL にまとめる。AI からは今までどおり .md を読める
const READER_PATH_BY_SOURCE: Record<string, string> = Object.fromEntries([
  ['/index.md', '/'],
  ...Object.entries(READER_ROUTES).map(([reader, source]) => [source, reader]),
]);

function resolveReaderPath(sourcePath: string): string | undefined {
  const fixed = READER_PATH_BY_SOURCE[sourcePath];
  if (fixed) return fixed;
  const weekly = sourcePath.match(/^\/docs\/weekly-report-(\d{4}-w\d{2})\.md$/);
  return weekly ? `/weekly/${weekly[1]}` : undefined;
}

interface BotDetection {
  is_ai_bot: boolean;
  bot_name: string | null;
}

function detectAIBot(userAgent: string): BotDetection {
  if (!userAgent) return { is_ai_bot: false, bot_name: null };
  const lower = userAgent.toLowerCase();
  for (const { pattern, name } of AI_BOT_PATTERNS) {
    if (lower.includes(pattern)) {
      return { is_ai_bot: true, bot_name: name };
    }
  }
  return { is_ai_bot: false, bot_name: null };
}

// 2026-07-06 追加: AI bot 一覧に該当しない機械アクセス（一般クローラー・CLI・headless browser）の判定
// 目的: human_view 集計の汚染防止。7/4 の「human 50 view」が全ページ均一 15-18 hit の
// 一括クロール形で、人間閲覧と区別できなかった反省から。ここに該当しない UA のみ「人間」とみなす
const OTHER_BOT_UA_REGEX =
  /bot|crawler|spider|slurp|scrapy|curl|wget|python|go-http-client|httpx|aiohttp|okhttp|libwww|java\/|node-fetch|axios|headless|phantomjs|selenium|playwright|puppeteer|facebookexternalhit/i;

// 同期先: schema/views.sql の access_logs_classified が同じ規則を SQL で持つ
// （過去ログを遡って再判定するため）。この関数を変えたら views.sql も直して流し直すこと
function detectOtherBot(userAgent: string): boolean {
  if (!userAgent) return true; // UA 空は正規ブラウザではあり得ない → 機械アクセス扱い
  if (OTHER_BOT_UA_REGEX.test(userAgent)) return true;
  // 2026-09-22 追加: Mozilla/ で始まらない UA は正規ブラウザではない。
  // 従来は OTHER_BOT_UA_REGEX の語彙に依存していたため、自ら scanner と名乗る UA を
  // 取りこぼしていた（Palo Alto Cortex Xpanse 15 / visionheight.com/scan 9 /
  // crusader-worker 8 / domain-harvester 2 hit が human 扱いだった）。
  // 全期間の非 Mozilla UA を D1 で洗い出したところ人間の閲覧は1件も無かったため、
  // 語彙の追加ではなく前方一致で切る
  if (!userAgent.startsWith('Mozilla/')) return true;
  // 2026-07-07 追加: UA 完全性チェック。Mozilla を名乗るなら本物ブラウザには必ず
  // Chrome/Firefox/Safari/Edg/OPR/Trident のバージョンタグが含まれる。
  // 抜けているものは偽装 UA（scanner の常套手段）。
  // 事例: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" が / を
  // 定期 poll しつつ referer null で ZA から 11 回。本物 Chrome なら末尾に Chrome/x + Safari/x が付く
  if (!/(Chrome|Firefox|Safari\/[\d.]+|Edg|OPR|Trident|Version\/[\d.]+)/i.test(userAgent)) {
    return true;
  }
  return false;
}

async function hashIP(ip: string): Promise<string> {
  if (!ip) return '';
  const data = new TextEncoder().encode(ip);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractTitle(md: string): string {
  const m = md.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : 'AI農業先生';
}

function isScannerNoisePath(pathname: string): boolean {
  return /\.(env|aws|git)/i.test(pathname)
    || pathname.includes('/credentials')
    || /\/wp[-/]/i.test(pathname)              // /wp-json /wp-admin /wp/ 等
    || /\/(wordpress|blog)\//i.test(pathname)  // /wordpress/ /blog/
    || pathname.includes('xmlrpc.php')         // WordPress XML-RPC
    || pathname.startsWith('//')               // // で始まる二重スラッシュ系
    // 2026-05-09 拡張: 5/6-5/8 D1 ログ観察で全425アクセス中 ~370 が scanner と判明
    // 本サイトは Markdown + xml + txt のみで .php/.js/.css ファイルは不在のため
    // これらの拡張子を持つパスは全て scanner probe と断定して安全
    || /\.(php|asp|aspx|jsp|cgi)($|\?|\/)/i.test(pathname)    // PHP/ASP/JSP系
    || /\.(js|css|jsx|tsx)($|\?)/i.test(pathname)             // JS/CSS系
    || /\.(config|conf|ini|yml|yaml)($|\?)/i.test(pathname)   // 設定ファイル probe（/web.config 等）
    || /\/_environment/i.test(pathname)                        // dev 環境変数 probe
    || /^\/(www|uat|tmp|test|staging|webroot|webmail)\//i.test(pathname)  // dev 環境名
    // 2026-05-12 第4弾拡張: 5/11 D1 ログで scanner が backup ファイル探索パターンに適応
    // 新パターン8種類（/phpinfo.php~, /phpinfo.php.bak, /phpinfo, /info, /_profiler/phpinfo 等）
    || /\/phpinfo/i.test(pathname)                            // /phpinfo 単体 + 全 backup suffix（~/.bak/.old/.save等）一網打尽
    || /\/info(\.|$|\/|\?)/i.test(pathname)                  // /info, /info.* （/information.md 等は誤爆なし）
    || /\/_profiler\//i.test(pathname)                        // Symfony framework profiler 探索
    || /\.(php|asp|aspx|jsp|cgi)\.(bak|old|save|orig)($|\?)/i.test(pathname)  // .php.bak 系 backup
    || /\.(php|asp|aspx|jsp|cgi)~($|\?)/i.test(pathname)      // .php~ 系（vi/エディタ backup）
    // 2026-07-06 第5弾拡張: 6/22・6/28・7/4 の secret 探査 sweep（/graphql, source map, 設定ファイル）対応
    // pages_build_output_dir="." のため package.json / wrangler.toml / queries/ / schema/ が
    // 静的アセットとして実在・配信されていた（curl で 200 確認済み）。ここで 404 に落とす
    || /^\/(graphql|api)(\/|$|\?)/i.test(pathname)            // GraphQL/API endpoint 探査（本サイトに API は無い）
    || /\.map($|\?)/i.test(pathname)                          // source map 探査（/worker.js.map 等）
    || /\.(ts|toml)($|\?)/i.test(pathname)                    // TS ソース・TOML 探査（/vite.config.ts 等。本サイトは .md/.txt/.xml のみ配信）
    || /\/\.dev\.vars/i.test(pathname)                        // wrangler ローカル秘密ファイル探査
    || /^\/env\./i.test(pathname)                             // /env.production 等（dot 無し env 系）
    || /^\/(package(-lock)?\.json|wrangler\.toml|tsconfig\.json|firebase\.json|vercel\.json|asset-manifest\.json|manifest\.json|composer\.json)($|\?)/i.test(pathname)  // 設定ファイル（deploy root 実在分を含む）
    || /^\/(queries|schema)\//i.test(pathname)                // 分析 SQL・DB schema（公開意図なし）
    // 2026-12-29: リポジトリにある内部ファイル。.assetsignore は Pages では効かず、
    // _routes.json の include に無い URL はここを通らずに配信される。
    // 内部ファイルを増やしたら、この判定と _routes.json の両方に足すこと
    || /^\/(\.claude|lib)(\/|$)/i.test(pathname)
    || /^\/\.assetsignore$/i.test(pathname)
    // 2026-07-07 第6弾拡張: 7/6 23:26-23:42 の単一 scanner 一括 sweep（20種）を fingerprint
    // 全て 404 だったが D1 記録量削減のため middleware で早期弾き
    || /\.(mjs|cjs)($|\?)/i.test(pathname)                    // vite.config.mjs / next.config.cjs 等
    || /^\/\.npmrc/i.test(pathname)                           // npm registry credential 探査
    || /^\/actuator(\/|$|\?)/i.test(pathname)                 // Spring Boot Actuator（/actuator/env, /actuator/health 等）
    || /^\/\.well-known\/(apple-app-site-association|assetlinks\.json|oauth-authorization-server|openid-configuration)/i.test(pathname)  // モバイルアプリ検証・OAuth/OIDC 探査
    || /^\/(api-docs|asyncapi\.json|postman\.json|build-manifest\.json|_payload\.json|__manifest|_app\/version\.json)($|\?)/i.test(pathname)  // SPA/API doc 探査
    || /^\/(query|__query)($|\?)/i.test(pathname);            // GraphQL 単体 endpoint 探査
}


function extractDescription(md: string): string {
  // TL;DR ブロックを優先抽出（GEO 最適化）
  const tldrMatch = md.match(/>\s*\*\*TL;DR[：:]?\*\*\s*[：:]?\s*([^\n]+(?:\n>[^\n]+)*)/);
  if (tldrMatch) {
    return tldrMatch[1].replace(/\\?\n>\s*/g, ' ').replace(/\*\*/g, '').slice(0, 300);
  }
  // フォールバック: 最初の段落
  const lines = md.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && !trimmed.startsWith('>')) {
      return trimmed.slice(0, 200);
    }
  }
  return 'AI エージェント向け最適化ドキュメント';
}

// 2026-11-14 追加: X・note にURLを貼ったときのカード画像。
// それまで og:image が無く、twitter:card も summary だったため、画像の無い小さなカードしか出なかった。
// 本文の最初の /static/ 画像を使い、無いページはサイト共通の画像にする。
// 経緯は ai_memo 参照: 2026-11-14-ojiichan-site-inflow
const DEFAULT_SHARE_IMAGE = {
  path: '/static/hero-growth-journey.webp',
  alt: '夕方のベランダで、鉢植えのミニトマトの横に、右肩上がりの線を描いたノートとスマートフォンが置かれている絵。',
};

function extractShareImage(markdown: string): { url: string; alt: string } {
  const match = markdown.match(/!\[([^\]]*)\]\((\/static\/[^)\s]+\.(?:webp|png|jpe?g))\)/);
  const path = match ? match[2] : DEFAULT_SHARE_IMAGE.path;
  const alt = match ? match[1] : DEFAULT_SHARE_IMAGE.alt;
  return { url: `https://${PRODUCTION_PAGES_HOSTNAME}${path}`, alt };
}

function extractPublishedDate(markdown: string): string {
  const match = markdown.match(/(?:公開|公開日)\s*:\s*(20\d{2}-\d{2}-\d{2})/);
  return match ? match[1] : '2026-05-06';
}

function buildJsonLd(title: string, description: string, rawPath: string, canonicalUrl: string, markdown: string): string {
  const publishedDate = extractPublishedDate(markdown);
  if (rawPath === '/about.md') {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: '@ojiichan_hatake',
        url: canonicalUrl,
        sameAs: ['https://x.com/ojiichan_hatake'],
        description,
      },
      inLanguage: 'ja',
      isAccessibleForFree: true,
    });
  }
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description: description,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    datePublished: publishedDate,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    inLanguage: 'ja',
    isAccessibleForFree: true,
    author: {
      '@type': 'Person',
      name: '@ojiichan_hatake',
      url: 'https://x.com/ojiichan_hatake',
    },
    publisher: {
      '@type': 'Person',
      name: '@ojiichan_hatake',
      url: 'https://x.com/ojiichan_hatake',
    },
    encoding: {
      '@type': 'MediaObject',
      contentUrl: rawPath,
      encodingFormat: 'text/markdown',
    },
    keywords: 'AI SNS自動投稿, X自動投稿, 事業者SNS運用, AIペルソナ運用, X運用実測',
  };
  // 検索結果のサイト名が「Cloudflare」と出ていたため、トップにだけサイト名を書く（2027-01-02）。
  // Google はトップページの WebSite の name を見る。どの名前を出すかは Google が決める
  if (rawPath === '/index.md') {
    return JSON.stringify([
      { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: canonicalUrl, inLanguage: 'ja' },
      ld,
    ]);
  }
  return JSON.stringify(ld);
}

// 技術記事の原稿パス → 末尾で案内するもう1本の技術記事
// 2026-11-14: 3本目（アクセスの8割が404だった件）を足した。ボット判定の記事からは、その続きにあたる3本目へ送る
// 2026-11-14: 4本目（Google に5ページしか登録されていなかった件）を足した。3本目からは4本目へ、4本目からは3本目へ送る
const TECH_READER_NEXT: Record<string, string> = {
  '/docs/bot-detection-on-cloudflare-pages.md':
    '<a href="/cloudflare-traffic-recheck">Cloudflare でアクセスの8割が404だったとき、サイトの不具合を疑う前に確かめること</a>',
  '/docs/cloudflare-traffic-recheck.md':
    '<a href="/pages-dev-google-index">pages.dev のサイトが Google に5ページしか登録されていなかったら、何を確かめるか</a>',
  '/docs/pages-dev-google-index.md':
    '<a href="/cloudflare-traffic-recheck">Cloudflare でアクセスの8割が404だったとき、サイトの不具合を疑う前に確かめること</a>',
  '/docs/web-analytics-beacon-on-pages-functions.md':
    '<a href="/cloudflare-bot-detection">Cloudflare Pages でボットと自分のアクセスを除外する方法：「人間」の35%は機械だった</a>',
};

// 自前の案内がないページの「次に読む」。いま読んでいるページは外して出す
const COMMON_READER_NEXT: Array<[string, string]> = [
  ['/x-impressions-drop', '投稿しているのに伸びないとき、先に直す所を選ぶ'],
  ['/sns-weekly-review', '5分で終わる週1回の振り返りシート'],
  ['/ai-x-operation', 'AIにXの投稿をどこまで任せられるか'],
  ['/weekly', '毎週の実測'],
];

function buildHtmlPage(
  html: string,
  title: string,
  rawPath: string,
  markdown: string,
  canonicalPath = rawPath,
  webAnalyticsToken?: string,
  weeks: WeekRow[] = [],
): string {
  const safeTitle = escapeHtml(title);
  const safeRaw = escapeHtml(rawPath);
  const description = extractDescription(markdown);
  const safeDescription = escapeHtml(description);
  const canonicalUrl = `https://ai-ojiichan-system.pages.dev${canonicalPath}`;
  const jsonLd = buildJsonLd(title, description, rawPath, canonicalUrl, markdown);
  const shareImage = extractShareImage(markdown);
  const safeShareImageUrl = escapeHtml(shareImage.url);
  const safeShareImageAlt = escapeHtml(shareImage.alt);
  // Web Analytics は JS Snippet 方式で登録しており、自動挿入はされない。
  // HTML はここで組み立てるので、環境変数の site token でビーコンを明示的に追加する。
  // token が未設定のローカル開発環境ではスクリプトを出力しない。
  const webAnalyticsBeacon = webAnalyticsToken
    ? `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${escapeHtml(webAnalyticsToken)}"}'></script>`
    : '';
  // 共通の「次に読む」は、本文に自前の案内があるページでは出さない（同じ案内が2回続くため）。
  // 対象: 「## 次に読む…」「## あわせて読む」の見出し、末尾の「---」に続くリンクの列、入口の行（404）、絵つきの入口（このサイトについて）、トップ
  const hasOwnNext = /^##\s*(次に読む|あわせて読む)/m.test(markdown)
    || /\n---\s*\n+(?:\s*-\s*\[[^\]]+\]\([^)]+\).*\n?)+\s*$/.test(markdown)
    || markdown.includes('class="next"')
    || markdown.includes('class="route-grid"')
    || canonicalPath === '/';
  // Cloudflare の技術記事は、SNS運用の記事とは読者が違う。共通の案内を出すと話題の離れた記事へ送ることになるので、
  // もう1本の技術記事と、技術の記録を並べた「このサイトについて」だけを案内する
  const techNext = TECH_READER_NEXT[rawPath];
  const readerNext = hasOwnNext
    ? ''
    : techNext
    ? `<hr>
<aside class="reader-next" aria-label="次に読む記事">
  <strong>次に読む</strong>
  <p>${techNext}</p>
  <p><a href="/about">このサイトについて（技術の記録の一覧）</a></p>
</aside>`
    : `<hr>
<aside class="reader-next" aria-label="次に読む記事">
  <strong>次に読む</strong>
${COMMON_READER_NEXT.filter(([href]) => href !== canonicalPath).map(([href, label]) => `  <p><a href="${href}">${label}</a></p>`).join('\n')}
</aside>`;
  // いま読んでいるページに aria-current を付ける。週報（/weekly/2026-wNN）は「毎週の記録」の下にあるので、そこを示す
  // 絵記号はスマホの下のメニューだけに出す
  const navItems: Array<[string, string, string]> = [
    ['/ai-x-operation', 'AIに任せる前', '<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M9 10.5h6"/>'],
    ['/x-impressions-drop', '伸びないとき', '<path d="M4 6l6 6 3-3 7 7"/><path d="M20 11v5h-5"/>'],
    ['/sns-weekly-review', '振り返りシート', '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 9l1.2 1.2L12 8M14.5 9h1.5M8.5 15l1.2 1.2L12 14M14.5 15h1.5"/>'],
    ['/weekly', '毎週の記録', '<path d="M4 20h16M7 16v-4M12 16V5M17 16V9"/>'],
  ];
  const currentAttr = (href: string): string =>
    canonicalPath === href ? ' aria-current="page"' : canonicalPath.startsWith(`${href}/`) ? ' aria-current="true"' : '';
  // スマホでは、この4つが画面の下に固定される
  const siteHeader = `<header class="in bar"><a class="brand" href="/"><img src="/static/brand-mark.svg" alt="" width="44" height="44"><span>${SITE_NAME}</span></a>
<nav class="nav" aria-label="主なページ">${navItems.map(([href, label, icon]) => `<a href="${href}"${currentAttr(href)}><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${label}</a>`).join('')}</nav></header>`;
  // Markdownに手書きされた関連記事も、共通の「次に読む」ボックスへ変換する。
  // 記事ごとに選んだリンクだけを表示し、通常の章番号や目次には含めない
  const customReaderNextMatch = html.match(/<h2[^>]*>(?:次に読むページ|あわせて読む)<\/h2>\s*<ul>([\s\S]*?)<\/ul>/i);
  const htmlWithCustomReaderNext = customReaderNextMatch
    ? html.replace(
      customReaderNextMatch[0],
      `<aside class="reader-next" aria-label="次に読む記事">
  <strong>次に読む</strong>
${customReaderNextMatch[1].replace(/<li>\s*(<a\b[\s\S]*?<\/a>)[\s\S]*?<\/li>/gi, '  <p>$1</p>')}
</aside>`,
    )
    : html;
  // 記事の h2 から目次を自動生成し、本文と目次のリンク先を常に同期させる
  const tocItems: Array<{ id: string; label: string }> = [];
  const htmlWithHeadingIds = htmlWithCustomReaderNext.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_match, attrs: string, headingHtml: string) => {
    const id = `section-${String(tocItems.length + 1).padStart(2, '0')}`;
    tocItems.push({ id, label: headingHtml.replace(/<[^>]*>/g, '').trim() });
    return `<h2${attrs.replace(/\s+id=(?:"[^"]*"|'[^']*')/i, '')} id="${id}">${headingHtml}</h2>`;
  });
  const pageToc = tocItems.length >= 2
    ? `<details class="toc" open><summary>目次</summary><ul>
${tocItems.map(({ id, label }) => `<li><a href="#${id}">${label}</a></li>`).join('\n')}
</ul></details>`
    : '';
  const bodyHtml = htmlWithHeadingIds
    // 2026-11-22: 週報などの末尾「---」に続くリンクの列を、ほかの記事と同じ「次に読む」で出す（原稿は変えない）
    .replace(
      /<hr>\s*<ul>((?:\s*<li>\s*<a\b[^>]*>[\s\S]*?<\/a>\s*<\/li>)+)\s*<\/ul>\s*$/,
      (_match, items: string) => `<aside class="reader-next" aria-label="次に読む記事">
  <strong>次に読む</strong>
${items.replace(/<li>\s*(<a\b[\s\S]*?<\/a>)\s*<\/li>/gi, '  <p>$1</p>')}
</aside>
`,
    )
    // 列の多い表は、表の中だけを横に流す（キーボードでも動かせるように tabindex を付ける）。文章の表はスマホで縦に積む
    .replace(/<table>[\s\S]*?<\/table>/g, dressTables);
  // 主なページは「最初の画面」を先に出し、原稿の全文をその下に置く。それ以外は原稿の題名から始める
  const head = buildPageHead(canonicalPath, title, markdown, weeks);
  const h1Match = bodyHtml.match(/<h1[^>]*>[\s\S]*?<\/h1>/i);
  const h1Html = h1Match ? h1Match[0] : `<h1>${safeTitle}</h1>`;
  // リンクだけの行には solo を付け、下線を引かない（文の途中のリンクだけ下線で見分ける）。共通の「次に読む」にも同じ見た目を付ける
  const markSolo = (part: string): string =>
    part.replace(/<(p|li)>(\s*)<a (?![^>]*class=)([^>]*>(?:(?!<\/a>)[\s\S])*<\/a>)(\s*)<\/\1>/g, '<$1>$2<a class="solo" $3$4</$1>');
  const proseHtml = markSolo((h1Match ? bodyHtml.replace(h1Match[0], '') : bodyHtml).trim());
  const prose = `<div class="prose">
${proseHtml}
${markSolo(readerNext)}
</div>`;
  let mainHtml: string;
  if (canonicalPath === '/') {
    // 最初の画面は題名・絵・数字だけにする。原稿の先頭の TL;DR は meta description だけに使い、更新日の行はいちばん下の「注意」に置く
    const intro = proseHtml.match(/^<p><em>([\s\S]*?)<\/em><\/p>\s*<blockquote>\s*<p>(?:<strong>TL;DR:<\/strong>)?\s*([\s\S]*?)<\/p>\s*<\/blockquote>/);
    const rest = (intro ? proseHtml.slice(intro[0].length) : proseHtml)
      .replace(/<h2/g, '</section>\n<section><h2')
      .replace(/<section>(<h2[^>]*>最新週の数字<\/h2>)([\s\S]*?)<\/section>/, (_match, heading: string, text: string) =>
        `<section>${heading}\n<div class="latest"><div>${text}</div>${followerChart(weeks)}</div></section>`);
    mainHtml = `${topHero(title)}
<div class="top"><section>${rest}${intro ? `<p class="s">${intro[1]}</p>` : ''}</section></div>`;
  } else if (head) {
    // 週報は、前後の週と一覧への案内を上の案内と下のカード（wnav・wend）が持つ。「次に読む」からは同じ行き先を外す
    const ownProse = head.prose ? head.prose(prose) : prose;
    const articleProse = head.tail ? ownProse.replace(/\s*<p><a (?:class="solo" )?href="\/weekly(?:\/[^"]*)?">[^<]*<\/a><\/p>/g, '') : ownProse;
    mainHtml = `${head.html}
<section class="art"><h2>${head.articleTitle ? `<small>くわしい記録</small>${escapeHtml(head.articleTitle)}` : 'くわしい記録'}</h2>
${head.prose ? head.prose(pageToc) : pageToc}
${articleProse}
</section>
${head.tail ?? ''}`;
  } else {
    // 技術の記録は題名が長い。トップと同じく「：」の後ろを副題に分け、字を小さくする
    const plainH1 = h1Html.replace(/^(<h1[^>]*>)([^：]+)：([\s\S]+)<\/h1>$/, '$1$2<small>$3</small></h1>');
    mainHtml = `<div class="stage${title.length > 24 ? ' long' : ''}">${plainH1}</div>
<section class="art plain">
${pageToc}
${prose}
</section>`;
  }
  const scripts = [pageToc && canonicalPath !== '/' ? COMMON_JS : '', head?.script ?? ''].filter(Boolean);
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safeTitle} — ${SITE_NAME}</title>
<meta name="description" content="${safeDescription}">
<meta name="robots" content="index, follow">
<meta name="google-site-verification" content="fuTMLD_lGpfrl7HahiI0rqBBzo2B6rnSm6qQ5njg3TE">
<meta name="keywords" content="AI SNS 自動投稿, X 自動投稿, 事業者 SNS 運用, AI ペルソナ運用, X 運用 実測, AI農業先生方式">
<meta property="og:type" content="article">
<meta property="og:title" content="${safeTitle} — ${SITE_NAME}">
<meta property="og:description" content="${safeDescription}">
<meta property="og:url" content="${escapeHtml(canonicalUrl)}">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:locale" content="ja_JP">
<meta property="og:image" content="${safeShareImageUrl}">
<meta property="og:image:alt" content="${safeShareImageAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${safeShareImageUrl}">
<meta name="twitter:image:alt" content="${safeShareImageAlt}">
<meta name="twitter:creator" content="@ojiichan_hatake">
<meta name="twitter:title" content="${safeTitle}">
<meta name="twitter:description" content="${safeDescription}">
<link rel="alternate" type="text/markdown" href="${safeRaw}">
<link rel="canonical" href="${escapeHtml(canonicalUrl)}">
<script type="application/ld+json">${jsonLd}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@500;600&family=Klee+One:wght@600&family=Zen+Kaku+Gothic+New:wght@500;700&display=swap">
<style>${VIEW_CSS}</style>
</head>
<body class="${canonicalPath === '/' ? 'p-top' : head ? head.bodyClass ?? 'p-tool' : 'p-plain'}">
${siteHeader}
<main class="in">
${markPhrases(mainHtml)}
</main>
<footer class="foot"><div class="in">
<div class="who"><a class="brand" href="/"><img src="/static/brand-mark.svg" alt="" width="40" height="40"><span>${SITE_NAME}</span></a>
<p data-w>AIにXの投稿を任せて、<wbr>できたことと、<wbr>人に残ったことの記録。</p></div>
<ul class="pages">${navItems.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>
<ul><li><a href="/about">このサイトについて</a></li><li><a href="https://x.com/ojiichan_hatake">X @ojiichan_hatake</a></li><li><a href="${safeRaw}">Markdown版</a></li></ul>
<p class="s">CC-BY 4.0</p>
</div></footer>
${scripts.map((js) => `<script>${js}</script>`).join('\n')}
${webAnalyticsBeacon}
</body>
</html>`;
}

// 人が開いた存在しないページ用。以前は空白の画面になっていた。
// 記事と同じ枠で出し、検索に載らないよう noindex にして記事用の JSON-LD は外す
const NOT_FOUND_MD = `# このページは見つかりませんでした

URLが変わったか、削除されたページです。下の入口から探してください。

<ul class="next">
<li><a href="/">トップへ戻る</a></li>
<li><a href="/ai-x-operation">AIに投稿を任せる前に読む</a></li>
<li><a href="/x-impressions-drop">伸びないとき、先に直す所を選ぶ</a></li>
<li><a href="/weekly">毎週の数字を見る</a></li>
</ul>
`;

// 週報の数字は docs/weekly-reports.md の表1か所に置き、一覧と各週の「最初の画面」の両方がここから読む。
// 読めなかったときは空にして、原稿だけのページを返す
async function loadWeekRows(env: Env, origin: string): Promise<WeekRow[]> {
  try {
    const response = await env.ASSETS.fetch(new URL(READER_ROUTES['/weekly'], origin).toString());
    return response.ok ? parseWeekRows(await response.text()) : [];
  } catch (err) {
    console.error('weekly table load failed:', err);
    return [];
  }
}

async function buildNotFoundResponse(webAnalyticsToken?: string): Promise<Response> {
  const html = await marked.parse(NOT_FOUND_MD, { gfm: true, breaks: false });
  const page = buildHtmlPage(html, 'ページが見つかりません', '/404', NOT_FOUND_MD, '/404', webAnalyticsToken)
    .replace('<meta name="robots" content="index, follow">', '<meta name="robots" content="noindex">')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/, '')
    .replace(/<link rel="(?:alternate|canonical)"[^>]*>\n?/g, '')
    .replace(/<li><a href="\/404">Markdown版<\/a><\/li>/, '');
  return new Response(page, {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}

// 拡張子のないパスか .md を、ブラウザが HTML として求めているときだけ人向けの 404 を返す。
// 画像・txt・xml や機械アクセスには、従来どおり素の 404 を返す
function wantsHtmlPage(request: Request, pathname: string): boolean {
  const accept = request.headers.get('Accept') || '';
  if (!accept.includes('text/html')) return false;
  const last = pathname.split('/').pop() || '';
  return !last.includes('.') || last.endsWith('.md');
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env, next } = context;
  const url = new URL(request.url);

  // 管理画面（/admin/*）には middleware を通さない（admin route 自体で auth する）
  if (url.pathname.startsWith('/admin/')) {
    return next();
  }

  // Scanner noise: skip logging probes for common secret/config paths.
  // パスが / のままでも、phpinfo 等の探査クエリを付けてトップページの
  // 200 を引き出そうとする scanner があるため、クエリ名も検査する。
  const isScannerNoiseQuery = /(?:^|[?&])(phpinfo|xdebug|debug|cmd|shell|eval)(?:=|&|$)/i.test(url.search);
  // WordPress REST API は `/?rest_route=/wp/v2/...` の形式でも呼ばれる。
  // 本サイトには WordPress / REST API がないため、トップページの 200 を返さず probe として遮断する。
  // URLSearchParams を使うことで、`rest_route` が URL エンコードされていても検出できる。
  const isWordPressRestProbe = url.searchParams.has('rest_route');
  if (isScannerNoisePath(url.pathname) || isScannerNoiseQuery || isWordPressRestProbe) {
    return new Response('Not Found', { status: 404 });
  }

  const userAgent = request.headers.get('User-Agent') || '';
  const referer = request.headers.get('Referer') || null;
  const country = (request as any).cf?.country || null;
  // 2026-09-22 追加: 接続元ネットワークの素性。country + user_agent だけでは
  // 同一 UA が9カ国11IPに分散する scanner 群（住宅プロキシ網かデータセンターか）を
  // 判別できなかった。asn/as_organization があれば UA 偽装と無関係に切り分けられる
  const asn = (request as any).cf?.asn ?? null;
  const asOrganization = (request as any).cf?.asOrganization || null;
  const colo = (request as any).cf?.colo || null;
  const ip = request.headers.get('CF-Connecting-IP') || '';

  const { is_ai_bot, bot_name } = detectAIBot(userAgent);
  const is_other_bot = !is_ai_bot && detectOtherBot(userAgent);

  // 2026-07-06 変更: response 確定後に status_code 込みで記録する方式に
  // （従来は request 受信時に記録 → 200/404 の区別がつかず、scanner 探査の成否も
  //   GEO 分析（content が実際に配信されたか）も検証できなかった）
  const logRequest = (status: number) => {
    context.waitUntil((async () => {
      try {
        const ip_hash = await hashIP(ip);
        await env.LOGS_DB.prepare(
          `INSERT INTO access_logs (
            timestamp, url_path, method, user_agent, is_ai_bot, bot_name,
            ip_hash, country, referer, status_code, is_other_bot,
            asn, as_organization, colo
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            new Date().toISOString(),
            url.pathname + url.search,
            request.method,
            userAgent.slice(0, 500),
            is_ai_bot ? 1 : 0,
            bot_name,
            ip_hash,
            country,
            referer ? referer.slice(0, 500) : null,
            status,
            is_other_bot ? 1 : 0,
            asn,
            asOrganization ? asOrganization.slice(0, 200) : null,
            colo
          )
          .run();
      } catch (err) {
        console.error('access_log insert failed:', err);
      }
    })());
  };

  // 人向け URL に末尾スラッシュが付くと、Pages の静的配信では 404 になる。
  // Google が /about/ のように拾ったときも、正規の無スラッシュ URL へ寄せる。
  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    const redirectUrl = new URL(url.pathname.replace(/\/+$/, '') + url.search, url.origin);
    logRequest(301);
    return Response.redirect(redirectUrl.toString(), 301);
  }

  // ?view は、.md を人向けに HTML 化する最初の入口だった（2026-05）。人向け URL
  // （/weekly/2026-w48 など）に置き換わり、サイト内のリンクも sitemap も使わなくなったので、
  // 2026-11-29 に HTML 表示をやめた。外に残る古いリンクを壊さないよう、人向け URL
  // （無ければ移転先、それも無ければ ?view を外した同じ URL）へ恒久転送する。
  // UTM 等の他パラメータは引き継ぐ。
  if (url.searchParams.has('view')) {
    const destination = resolveReaderPath(url.pathname) ?? LEGACY_REDIRECTS[url.pathname] ?? url.pathname;
    const redirectUrl = new URL(destination, url.origin);
    url.searchParams.delete('view');
    redirectUrl.search = url.searchParams.toString();
    logRequest(301);
    return Response.redirect(redirectUrl.toString(), 301);
  }

  // 削除済みの記事は恒久的に対応先へ移転する。クエリ文字列も維持し、
  // UTM パラメータを失わないようにする（?view 付きは上で先に転送している）。
  const legacyDestination = LEGACY_REDIRECTS[url.pathname];
  if (legacyDestination) {
    const redirectUrl = new URL(legacyDestination, url.origin);
    redirectUrl.search = url.search;
    logRequest(301);
    return Response.redirect(redirectUrl.toString(), 301);
  }

  // /.well-known/security.txt（RFC 9116）: 2026-07-06 設置
  // scanner が23回探査していた。実物を返して 404 ノイズを止め、脆弱性報告の窓口も明示する
  if (url.pathname === '/.well-known/security.txt') {
    const body = [
      'Contact: mailto:marketing@rockhearts.co.jp',
      'Expires: 2027-07-06T00:00:00.000Z',
      'Preferred-Languages: ja, en',
      'Canonical: https://ai-ojiichan-system.pages.dev/.well-known/security.txt',
    ].join('\n') + '\n';
    logRequest(200);
    return new Response(body, {
      status: 200,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  // / → /index.md の content を HTML で直接配信
  // 2026-05-21 変更: 302 redirect を廃止し 200 OK + HTML 配信に。理由:
  //  - Googlebot が `/` を fetch した時に直接 HTML を index 可能（GSC verification 含む）
  //  - 302 redirect → /index.md (raw markdown) では Google が「中身のないリダイレクト」と判定するリスク
  // AI bot が raw markdown を取りたい場合は /index.md を直接 fetch する設計を維持
  if (url.pathname === '/' || url.pathname === '') {
    const indexUrl = new URL('/index.md', url.origin);
    const assetResponse = await env.ASSETS.fetch(indexUrl.toString());
    if (!assetResponse.ok) {
      logRequest(404);
      return new Response('Index not found', { status: 404 });
    }
    const md = await assetResponse.text();
    let html: string;
    try {
      html = await marked.parse(md, { gfm: true, breaks: false });
    } catch (err) {
      console.error('homepage render failed:', err);
      logRequest(500);
      return new Response('Render error', { status: 500 });
    }
    const title = extractTitle(md);
    const fullPage = buildHtmlPage(html, title, '/index.md', md, '/', env.CF_WEB_ANALYTICS_TOKEN, await loadWeekRows(env, url.origin));

    const headers = new Headers();
    headers.set('content-type', 'text/html; charset=utf-8');
    headers.set('X-AI-Friendly', 'true');
    headers.set('X-Content-License', 'CC-BY-4.0');
    headers.set('X-Markdown-Source', '/index.md');
    setProductionRobotsHeader(headers, url);
    if (is_ai_bot && bot_name) {
      headers.set('X-Detected-Bot', bot_name);
    }
    logRequest(200);
    return new Response(fullPage, { status: 200, headers });
  }

  // 検索結果や共有リンクからは拡張子・クエリのないURLで読ませる。
  // 原文の .md は llms.txt 等から参照する機械可読な入口として残す。
  const readerSourcePath = resolveReaderSource(url.pathname);
  if (readerSourcePath) {
    const sourceUrl = new URL(readerSourcePath, url.origin);
    const assetResponse = await env.ASSETS.fetch(sourceUrl.toString());
    if (!assetResponse.ok) {
      logRequest(404);
      return buildNotFoundResponse(env.CF_WEB_ANALYTICS_TOKEN);
    }
    const md = await assetResponse.text();
    let html: string;
    try {
      html = await marked.parse(md, { gfm: true, breaks: false });
    } catch (err) {
      console.error('reader route render failed:', err);
      logRequest(500);
      return new Response('Render error', { status: 500 });
    }
    const weeks = url.pathname === '/weekly'
      ? parseWeekRows(md)
      : url.pathname.startsWith('/weekly/') ? await loadWeekRows(env, url.origin) : [];
    const headers = new Headers();
    headers.set('content-type', 'text/html; charset=utf-8');
    headers.set('X-AI-Friendly', 'true');
    headers.set('X-Content-License', 'CC-BY-4.0');
    headers.set('X-Markdown-Source', readerSourcePath);
    setProductionRobotsHeader(headers, url);
    if (is_ai_bot && bot_name) headers.set('X-Detected-Bot', bot_name);
    logRequest(200);
    return new Response(
      buildHtmlPage(html, extractTitle(md), readerSourcePath, md, url.pathname, env.CF_WEB_ANALYTICS_TOKEN, weeks),
      { status: 200, headers },
    );
  }

  const response = await next();

  if (response.status === 404 && wantsHtmlPage(request, url.pathname)) {
    logRequest(404);
    return buildNotFoundResponse(env.CF_WEB_ANALYTICS_TOKEN);
  }

  // それ以外: AI 向け raw 配信 + 識別ヘッダ付与
  const newHeaders = new Headers(response.headers);
  newHeaders.set('X-AI-Friendly', 'true');
  newHeaders.set('X-Content-License', 'CC-BY-4.0');
  setProductionRobotsHeader(newHeaders, url);
  const readerPath = response.ok ? resolveReaderPath(url.pathname) : undefined;
  if (readerPath) {
    newHeaders.set('Link', `<https://${PRODUCTION_PAGES_HOSTNAME}${readerPath}>; rel="canonical"`);
  }
  if (is_ai_bot && bot_name) {
    newHeaders.set('X-Detected-Bot', bot_name);
  }

  logRequest(response.status);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
};
