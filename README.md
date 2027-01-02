# AI農業先生方式（AI Ojiichan Method）公開サイト

AIにSNSの投稿を任せたい小さな事業者に向けて、家庭菜園のXアカウント [@ojiichan_hatake](https://x.com/ojiichan_hatake) を2026年4月4日から運用している実測を公開しているサイトのリポジトリです。

公開URL: https://ai-ojiichan-system.pages.dev

写真をLINEに送ると、AIが本文を書いてXに投稿します。このサイトでは、その仕組みでどこまでを自動にでき、何が人の仕事として残ったかを、毎週の数字と一緒に記録しています。本文は Markdown で書き、Cloudflare Pages から配信しています。

## 読めるもの

| URL | 原稿 | 内容 |
|---|---|---|
| `/` | `index.md` | サイトの入口。6ヶ月の実績、知りたいこと別の入口、最新週の数字 |
| `/ai-x-operation` | `docs/ai-x-account-6-months.md` | AIに任せたことと人に残った仕事、費用 |
| `/x-impressions-drop` | `docs/x-impressions-drop.md` | 先に直す所を選ぶ表、減ったときに見る4項目 |
| `/ai-posts-sound-the-same` | `docs/ai-posts-sound-the-same.md` | AIの投稿が毎回同じになる原因と、見直した3つ |
| `/sns-weekly-review` | `docs/weekly-review-template.md` | 週1回の振り返りシートと記入例 |
| `/weekly` | `docs/weekly-reports.md` | 週報の一覧 |
| `/weekly/2026-w48` など | `docs/weekly-report-2026-w48.md` など | 週ごとの振り返り |
| `/about` | `about.md` | 運営者・観測対象・公開範囲 |

Cloudflare Pages の運用記録（`/cloudflare-bot-detection` など）は `about.md` から辿れます。

表の左の URL は、人が読むための HTML を返します。原稿の `.md`（`/docs/weekly-report-2026-w48.md` など）を直接開くと Markdown をそのまま返すので、AI やツールからはこちらを読めます。以前は `.md` の URL に `?view` を付けて HTML を表示していましたが、2026-11-29 にやめました。いまは `?view` 付きで来たアクセスを人向けの URL へ恒久転送（301）しています。AI 向けの案内は `llms.txt` にあります。

## 仕組み

```
Markdown（index.md / about.md / docs/*.md）
  ↓ git push
Cloudflare Pages（main ブランチから自動デプロイ）
  ↓ functions/_middleware.ts
  ├─ / と人向けURL（/weekly/2026-w48 など）は、原稿の .md を marked で HTML にして返す
  ├─ .md の URL は Markdown のまま返す
  ├─ ?view 付きのアクセスは人向けURLへ 301 で転送する
  ├─ 人向けURLの末尾スラッシュは外して 301 で転送する
  ├─ HTML にはタイトル・説明文・JSON-LD・canonical を付ける
  └─ アクセスを D1（ai-ojiichan-logs）に記録する。ボットと人を分けて数える
```

| 場所 | 中身 |
|---|---|
| `functions/_middleware.ts` | URL の対応づけ、HTML 化、ボットの判定、D1 への記録 |
| `functions/admin/` | 管理用のエンドポイント |
| `lib/view-css.ts` | HTML ページの見た目 |
| `schema/` | D1 のテーブル定義とビュー |
| `queries/` | アクセスログの集計クエリ |
| `static/` | 画像 |
| `sitemap.xml` / `robots.txt` / `llms.txt` | 検索エンジンと AI 向けの案内 |

週報の URL は `/weekly/YYYY-wNN` の形から `docs/weekly-report-YYYY-wNN.md` を引くので、週報を足すときに対応表を書き換える必要はありません。

## 手元で動かす

```bash
npm install
npm run dev
```

D1 を使うので、初回は `npm run d1:create` と `npm run d1:init` でデータベースを作ってください。手順の詳細は [DEPLOYMENT.md](DEPLOYMENT.md) にあります。

## 更新のしかた

`main` に push すると Cloudflare Pages が自動でデプロイします。

週報を1本足すときは、次の6か所をまとめて直します。

1. `docs/weekly-report-YYYY-wNN.md` を足す
2. `docs/weekly-reports.md` の最新週と表（一覧の棒と、各週の「前の週との比較」は、この表から自動で出る）
3. `index.md` の「最新の観測週」、フォロワー数、「最新週の数字」（棒グラフは表から自動で出る）
4. `about.md` と `docs/x-impressions-drop.md` の最新週の記述
5. `llms.txt` の一覧
6. `sitemap.xml` に URL を足し、直したページの `<lastmod>` を更新する

日曜に出した投稿の数字は翌日に揃うので、前週の週報の数字を翌週に直すことがあります。直したときは、そのページと一覧の「訂正の記録」に残します。

書き方の決まり（結論を先に置く、見出しを問いの形にする、数字は確かめたものだけ書く、など）は [.claude/CLAUDE.md](.claude/CLAUDE.md) にあります。

## アクセスログの集計

```bash
npm run d1:weekly        # 週次の集計
npm run d1:bot-summary   # 直近7日の AI ボット別アクセス
npm run d1:legit-human   # 直近7日の人と見られるアクセス
```

ほかのクエリは `package.json` の `scripts` にあります。

## ライセンス

- 文章と図: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja)
- ソースコード（Functions・SQL・設定）: MIT License

AI の学習や取り込みにも使えます。詳しくは [LICENSE](LICENSE) を見てください。

## 注意

- 数字は1つのXアカウントの観測で、他のアカウントで同じ結果になることや、因果関係は示していません
- このアカウントは店や商品の宣伝用ではなく、売上・問い合わせ・来店は測っていません
- 個別の投稿の本文や、相手のアカウント名は公開していません
