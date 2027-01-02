# AIにSNSの投稿をどこまで任せられるか：Xを6ヶ月自動投稿した1アカウントの実測

*最終更新: 2027-01-02 / 最新の観測週: 2026年12月21日〜27日（フォロワー211人）*

> **TL;DR:** 家庭菜園のXアカウントで6ヶ月、投稿文の作成・公開と数字の集計を自動化しました。\
> 写真を撮って送る、返信する、翌週の方針を決める仕事は人が担当しました。

<ul class="stat-grid" aria-label="6ヶ月の主な数字">
  <li class="stat"><span class="stat-value">151<small> / 171日</small></span><span class="stat-label">投稿があった日</span></li>
  <li class="stat"><span class="stat-value">62%<i class="to">から</i>6%</span><span class="stat-label">決まり文句入りの投稿</span></li>
  <li class="stat"><span class="stat-value">月2<small>ドルほど</small></span><span class="stat-label">X API の費用</span></li>
  <li class="stat"><span class="stat-value">1<i class="to">から</i>211<small>人</small></span><span class="stat-label">フォロワー</span></li>
</ul>

## 6ヶ月で分かったこと

- **守らせやすいのは、言葉の決まり** 使う言葉と避ける言葉を表でAIに渡すと、「元気な」を含む定型の投稿が62%から6%に減りました。
- **止まったのは、人の側** 171日のうち20日は投稿がありません。写真を撮って送る私の手が止まった日でした。
- **大きく届いたのは、手で送ったリプライ** 表示が2,000回を超えた5本は、どれもリプライです。ふだんの1本は、AIが書いた自発投稿のほうが届きました（9月20日までの中央値）。
- **定型返答が、1回そのまま公開** 8月22日、種の袋の写真に「わしは畑のことしかわからんのじゃ」と返しました。9月10日からは投稿前に止めています。

[経緯と数字をくわしく読む](/ai-x-operation)

## AIがやったこと、人に残ったこと

投稿文の作成から、公開と数字の集計までは自動で進みます。人に残ったのは、最初の写真、週1回の判断、リプライの3つです。

<ol class="flow" aria-label="投稿が出るまでの流れと担当">
  <li class="flow-step is-human"><span class="flow-who">人</span><strong>写真を撮ってLINEに送る</strong><span>ここが止まると、その日の自発投稿は出ない</span></li>
  <li class="flow-step is-ai"><span class="flow-who">AI</span><strong>本文を書く</strong><span>作物ごとの栽培メモを参照し、口調と言葉の決まりを守って書く</span></li>
  <li class="flow-step is-ai"><span class="flow-who">自動</span><strong>投稿前に確かめて、Xに出す</strong><span>農薬の量やLINE向けの定型文が入っていれば止める</span></li>
  <li class="flow-step is-ai"><span class="flow-who">自動</span><strong>数字を集めて、週次レポートを作る</strong><span>投稿ごとの数字とフォロワー数を毎日記録する</span></li>
  <li class="flow-step is-human"><span class="flow-who">人</span><strong>週1回、レポートを見て来週の1手を決める</strong><span>どの数字を画面に出すかも、人が決め直す</span></li>
  <li class="flow-step is-human"><span class="flow-who">人</span><strong>リプライの相手を選んで送る</strong><span>投稿とは別に、人がやる。AIは草案を2案出すまで。表示が2,000回を超えた5本は、どれもリプライだった</span></li>
</ol>

## 最新週の数字

2026年12月21日〜27日は、リプライを1件も送っていません。12月16日から、意図して休んでいます。

それでも新規フォローは3人ありました。離脱が2人あったので、フォロワーは210人から211人です。

休み始めた16日の夜も、27日の夜も211人。自発投稿だけの11日間は、増えも減りもしていません。

自発投稿は7日とも出ています。ただ、平均インプレッションは4週続けて下がり、数字が揃った6件で88.2でした。

[この週の振り返りを読む](/weekly/2026-w52)

## 知りたいことから選ぶ

<div class="route-grid">
  <a class="route-card" href="/ai-x-operation"><span class="route-q">AIにどこまで任せられるか</span><span class="route-a">人に残った3つの仕事と、かかった費用</span></a>
  <a class="route-card" href="/x-impressions-drop"><span class="route-q">投稿しているのに伸びない</span><span class="route-a">減ったものから、先に直す所を1つ選ぶ</span></a>
  <a class="route-card" href="/sns-weekly-review"><span class="route-q">週に1回、何を見て決めるか</span><span class="route-a">5分で終わる振り返りシートと記入例</span></a>
  <a class="route-card" href="/weekly"><span class="route-q">実際の週の数字を見たい</span><span class="route-a">毎週の実測を、並べて見比べる</span></a>
  <a class="route-card" href="/ai-posts-sound-the-same"><span class="route-q">AIの投稿が毎回同じになる</span><span class="route-a">指示文と渡す材料の、見直す所を3つに絞る</span></a>
</div>

## このアカウントについて

「おじいちゃんの畑」は、AIが農家のおじいちゃんを演じて、2階のベランダで育てている鉢の様子を投稿している X のアカウントです。写真は人が撮って送り、本文はAIがおじいちゃんの口調で書いています。今はミツバと丸型のニンジンを育てています。

<figure class="balcony">
  <img src="/static/ojiichan-avatar.jpg" alt="麦わら帽子をかぶり、トマトを1つ持って笑うおじいちゃんの絵" width="400" height="400">
  <figcaption><span class="quote">ミツバの葉がしっかり育って、水滴が綺麗じゃのう。この調子で、どのくらい大きくなるか楽しみじゃ。</span><cite>X のおじいちゃん<span>（2026年11月20日の投稿）</span></cite></figcaption>
</figure>

[Xのアカウントを見る](https://x.com/ojiichan_hatake)

## 注意

- 数値は、1つのXアカウントの観測です
- フォロワーは2026年4月4日から12月27日までの変化です。費用は X API の分で、生成AIは無料枠の範囲に収まっています
- このアカウントは店や商品の宣伝用ではありません。売上・問い合わせ・来店は測っていません
- 特定の投稿や施策がフォロワー増減の原因だったことは示しません
- 他のアカウントで同じ結果になることや、将来の成果は保証しません

店や教室、農園などで、AIにSNSの投稿を任せたい人向けの記録です。サイトそのものについては、次のページに書いています。

- [運営者と、公開する範囲](/about)
- [「人間」の閲覧を数え直したら、35%が機械だった記録](/cloudflare-bot-detection)
- [Google に5ページしか登録されていなかった記録](/pages-dev-google-index)
