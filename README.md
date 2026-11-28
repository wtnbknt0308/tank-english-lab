# Tank's English Lab

英語教育サイト（授業ログ・指導案・活動・自作アプリ・AI活用・生徒指導・学活ロードマップ）。
ビルド不要の静的サイトなので、GitHub Pages でそのまま公開できます。

## 公開方法（GitHub Pages）
リポジトリの Settings → Pages → Branch を選んで `/ (root)` を指定 → 保存。

## 記事の書き方（おすすめ）
`editor.html`（例：`https://<ユーザー名>.github.io/tank-english-lab/editor.html`）を開き、フォームに入力 →「コードをコピー」→ `assets/js/data.js` の `const POSTS = [` のすぐ下に貼り付け → Commit。
本文は `## 見出し` `- 箇条書き` `1. 番号` `**太字**` `> プロンプト枠` で書けます。下書きはブラウザに自動保存されます。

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
