# Tank's English Lab

英語教育サイト（授業ログ・指導案・活動・自作アプリ・AI活用・生徒指導・学活ロードマップ）。
ビルド不要の静的サイトなので、GitHub Pages でそのまま公開できます。

## 公開方法（GitHub Pages）
リポジトリの Settings → Pages → Branch を選んで `/ (root)` を指定 → 保存。

## 記事の書き方（note連携・おすすめ）
1. Notionの授業ログで書く → 意見がほしいものを note で公開
2. `editor.html` を開き「📝 noteにリンク」を選択 → タイトル・要約・noteの記事URLを入力
3. 「コードをコピー」→ `assets/js/data.js` の `const POSTS = [` のすぐ下に貼り付け → Commit
→ サイトのカードを押すと note の記事が開きます（コメントは note で受け付け）。

note を使わずサイトに本文を書く場合は「✍️ サイトに本文を書く」を選びます。
本文は `## 見出し` `- 箇条書き` `1. 番号` `**太字**` `> プロンプト枠` で書けます。

noteのプロフィールURLを `SITE.noteUrl` に入れると、ヘッダー・トップ・About に note へのリンクが表示されます。

## 更新方法
中身はすべて `assets/js/data.js` にまとまっています。

| やりたいこと | 編集する場所 |
|---|---|
| LINEオープンチャットのURLを変更 | `SITE.lineUrl` |
| 記事（授業ログ・指導案・活動・AI活用・生徒指導）を追加 | `POSTS` 配列にオブジェクトを追加 |
| 自作アプリを追加 | HTMLファイルをルートに置き、`APPS` 配列に追加 |
| 学活36ヶ月ロードマップ / 季節 / 行事指導 | `ROADMAP` / `SEASONS` / `EVENTS` |

記事は `#post/記事ID` のURLで直接リンクできます（SNSでのシェア用）。
- デザインのルール（色・文字・線・影・部品）は `DESIGN_SYSTEM.md` を参照
