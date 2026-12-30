# Cloudflare Pages でアクセスログを取り、ボットと自分のアクセスを除外する方法：「人間」の35%は機械だった

*最終更新: 2026-12-30 / 観測期間: 2026-05-06〜2026-09-22（約4か月半・7,313リクエスト）*

> **TL;DR:** 「人間」と数えていた4,165件のアクセスのうち、1,475件（35%）は機械で、404件は自分でした（うち47件は推定）。Pages Functions のミドルウェアで全リクエストを D1 に記録し、判定を SQL のビューでやり直して分かった数字です。手順とコード、つまずいた3か所を載せています。

Cloudflare Pages でサイトを運用していて、アクセス解析の数字が人間なのかボットなのか分からない人向けです。コードは Pages Functions と D1 だけで動きます。

## アクセスログを取り、ボットと自分を除く手順

1. `functions/_middleware.ts` を置き、全リクエストにフックする
2. `request.cf` から国・ASN・接続元の組織名・拠点を取る。ASN は接続元のネットワークに振られた番号。IP は生で保存せず、ハッシュにする
3. 応答が確定してから、ステータスコード込みで D1 に書く。書き込みは `waitUntil()` に逃がす
4. 判定結果は列に残し、集計は判定をやり直すビューで行う。ルールは必ず変わる
5. 自分の `ip_hash` を最初に登録して除く。IP が変わると登録は黙って効かなくなるので、ときどき確かめる。このサイトでは[約1か月切れていた](/cloudflare-traffic-recheck)
6. `_routes.json` の `include` に無いパスは記録されない。ダッシュボードの件数とは必ずズレる

## ダッシュボードだけでは、人かボットかを見分けられない

`*.pages.dev` のまま運用していると、国別の件数から先へ進めませんでした。ベルギーから3件来ていても、正体を調べられません。

- **Security Events**: 独自ドメインをゾーン登録しているサイトの機能で、`*.pages.dev` には出ない
- **Web Analytics**: 国やリファラーは出るが、ASN や生の User-Agent は出ない
- **Pages の Metrics**: リクエスト数と成功・失敗だけ

2026年11月に見直すと、Observability の Logs で、IP・国・User-Agent・応答コードまで1件ずつ見られるようになっていました。ASN は見当たらないので、データセンターからのアクセスを見分けるには D1 のログがまだ要ります。

## Pages Functions のミドルウェアで、全アクセスを D1 に記録する

`request.cf` から、Cloudflare が付けた接続元の情報を取り出します。

```ts
const userAgent = request.headers.get('User-Agent') || '';
const referer = request.headers.get('Referer') || null;
const country = (request as any).cf?.country || null;
const asn = (request as any).cf?.asn ?? null;
const asOrganization = (request as any).cf?.asOrganization || null;
const colo = (request as any).cf?.colo || null;
const ip = request.headers.get('CF-Connecting-IP') || '';
```

書き込みは `context.waitUntil()` に逃がし、応答を遅らせません。受信時に書くと 200 と 404 の区別がつかないので、応答が確定してから書きます。

```ts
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
      ).bind(/* ... */).run();
    } catch (err) {
      console.error('access_log insert failed:', err);
    }
  })());
};
```

IP は SHA-256 の先頭16字だけを保存します。同じ訪問者をまとめるには足ります。

```ts
async function hashIP(ip: string): Promise<string> {
  if (!ip) return '';
  const data = new TextEncoder().encode(ip);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}
```

## 落とし穴1：User-Agent の語彙リストでは、ボットが必ず漏れる

最初は、User-Agent（UA）に含まれる語で機械を弾いていました。

```ts
const OTHER_BOT_UA_REGEX =
  /bot|crawler|spider|slurp|scrapy|curl|wget|python|go-http-client|httpx|aiohttp|okhttp|libwww|java\/|node-fetch|axios|headless|phantomjs|selenium|playwright|puppeteer|facebookexternalhit/i;
```

これでは、`Hello from Palo Alto Networks, find out more about our scans in https://...`（15件）や `domain-harvester/dev`（2件）のように、自分から名乗っているスキャナも素通りします。語を足し続けても、いたちごっこです。

全期間の UA を調べると、`Mozilla/` で始まらないものに人間の閲覧は1件もありませんでした。そこで、前方一致で切る判定を足しました。

```ts
function detectOtherBot(userAgent: string): boolean {
  if (!userAgent) return true;
  if (OTHER_BOT_UA_REGEX.test(userAgent)) return true;
  // Mozilla/ で始まらない UA は正規ブラウザではない
  if (!userAgent.startsWith('Mozilla/')) return true;
  // Mozilla を名乗るのに browser token が無い UA は偽装
  if (!/(Chrome|Firefox|Safari\/[\d.]+|Edg|OPR|Trident|Version\/[\d.]+)/i.test(userAgent)) {
    return true;
  }
  return false;
}
```

最後の判定は、`Mozilla/` で始まるのにブラウザ名が無い UA を落とすものです。本物の Chrome なら、末尾に `Chrome/x` と `Safari/x` が付きます。

この判定で国別に見ると、ベルギーからの29件はすべて機械でした。22件は `Go-http-client/1.1` で、同じ IP から1分未満で連打されていました。

## 落とし穴2：保存したボット判定は、ルールを直しても過去のログに遡らない

判定結果を列に保存していると、ルールを直しても過去の行は古い判定のままです。「人間」4,165件に現行ルールを当て直すと、1,475件（35%）が機械に変わりました。

| 時期 | 人間扱い | うち実際は機械 | 割合 |
|---|---:|---:|---:|
| 判定列の導入前（〜7月5日） | 2,654 | 1,368 | 52% |
| 導入後（7月6日〜） | 1,511 | 107 | 7% |

過去の行は書き換えません。上書きすると、数字が動いたのがルールのせいか、アクセスの変化かを追えなくなるからです。代わりに、集計のたびに判定をやり直すビューを作りました。

```sql
CREATE VIEW access_logs_classified AS
SELECT
  *,
  CASE
    WHEN is_ai_bot = 1 THEN 'ai_bot'
    -- 書き込み時点で機械と判定済みの行は覆さない（判定は緩めない）
    WHEN COALESCE(is_other_bot, 0) = 1 THEN 'other_bot'
    WHEN COALESCE(user_agent, '') = '' THEN 'other_bot'
    WHEN LOWER(user_agent) LIKE '%bot%'
      OR LOWER(user_agent) LIKE '%crawler%'
      /* ... 語彙リストの残り ... */
      THEN 'other_bot'
    WHEN user_agent NOT GLOB 'Mozilla/*' THEN 'other_bot'
    WHEN LOWER(user_agent) NOT LIKE '%chrome%'
      AND LOWER(user_agent) NOT LIKE '%firefox%'
      /* ... browser token の残り ... */
      THEN 'other_bot'
    ELSE 'human_candidate'
  END AS kind
FROM access_logs;
```

同じ規則を TypeScript と SQL の2か所に持つので、大文字と小文字の扱いを合わせます。語彙とブラウザ名は区別しないので `LOWER()` と `LIKE`、`Mozilla/` の前方一致は区別するので `GLOB` です。実際の UA 25件で、両者の判定が一致することを確かめました。

ルールを直したら、ビューを `DROP` して `CREATE` するファイルを流し直すだけで済みます。

## 落とし穴3：自分のアクセスを除外しないと、最大の「読者」は自分になる

日本からの人間候補は415件ありましたが、来ていたのは11個の IP だけで、404件は自分でした。外部の読者は11件です。

| ip_hash | 件数 | ページ数 | 稼働日数 | 内部referer | 外部referer |
|---|---:|---:|---:|---:|---:|
| 上位1 | 311 | 42 | 18 | 228 | 7 |
| 上位2 | 46 | 18 | 9 | 16 | 2 |
| 上位3 | 27 | 8 | 3 | 6 | 0 |
| 上位4 | 20 | 11 | 5 | 5 | 0 |
| 残り7個 | 計11 | 1-4 | 1 | 0 | 9 |

上位4つは同じ Mac の Chrome を名乗り、何日もかけてサイト内を渡り歩いていました。残り7個は1日だけ来て、それきりです。上位3と上位4の47件は、UA と回り方から自分と推定しました。

ボット判定の精度を上げても、自分は落ちません。実際に人間だからです。先に「誰を数えるか」を決めておく必要がありました。

自分の `ip_hash` は、公開リポジトリに書きません。IPv4 は約43億通りしかなく、総当たりで元の IP を復元できるためです。値は D1 のテーブルにだけ置きます。

```sql
CREATE TABLE IF NOT EXISTS owner_ips (
  ip_hash TEXT PRIMARY KEY,
  note TEXT,
  added_at TEXT
);
```

ビューからは、判定の `kind` とは別の列として参照します。

```sql
CASE WHEN EXISTS (
  SELECT 1 FROM owner_ips o WHERE o.ip_hash = access_logs.ip_hash
) THEN 1 ELSE 0 END AS is_owner
```

## User-Agent では見抜けない相手には、ASN を足す

本物のブラウザと同じ UA を名乗る機械は、UA だけでは見分けられません。直近7日の人間候補158件のうち133件が、デスクトップの Chrome に集中していました。Mac の Chrome だけで、9カ国の11個の IP から89件です。

UA が揃っていること自体は、機械の証拠になりません。いまの Chrome は、OS やブラウザの細かい版を固定値にしているからです。そこで9月22日から、ASN と接続元の組織名も記録しています。

| 接続元 | 見込み | 例外 |
|---|---|---|
| Amazon や DigitalOcean などのデータセンター | 機械が多い | VPN や iCloud Private Relay を使う人間 |
| 住宅向けのプロバイダ | 人間が多い | 住宅プロキシ網を使う機械 |

ASN は判定の決め手ではなく、疑いの濃さを測る材料です。

## AI クローラーの93%は、robots.txt と sitemap.xml を読みに来ただけだった

9月2日〜18日の AI ボットのアクセスは454件でした。`/robots.txt` が229件、`/sitemap.xml` が193件で、記事やトップページなどは32件です。「AI に読まれている」と数えていたものの大半は、クロールの規則と URL 一覧の取得でした。

## まだ分からないこと

- 9カ国に散った Mac の Chrome が何者か。この観測の時点では、ASN を取り始めたばかりだった
- 日本以外の国の人間候補に、自分がどれだけ含まれるか
- JavaScript を実行する本物のブラウザかどうか。サーバーログだけでは判定できないので、[ビーコン計測](/cloudflare-web-analytics-beacon)も足した
- どこまで削れば、残りを読者と呼べるか。判定を直すたびに「人間」は減るので、35%も確定値ではない
