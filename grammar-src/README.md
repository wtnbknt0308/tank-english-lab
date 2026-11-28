# 文法ワークシート（ソース）

`wh-question-master.html`（疑問詞＋疑問詞句マスター）と `preposition-master.html`（前置詞イメージマスター）は、このフォルダのファイルから生成した単体のHTMLファイルです。

| ファイル | 内容 |
|---|---|
| `svgkit.js` | イラスト部品（人・ネコ・机・家・矢印など。すべてSVGで描画） |
| `engine.js` / `engine.css` | 共通のしくみ：タブ、解説動画プレーヤー、練習ドリル（○△×の自己採点・苦手の記録）、A4プリント |
| `wh.js` | 疑問詞のデータ：項目、イラスト、練習モード、プリント、動画の場面 |
| `prep.js` | 前置詞のデータ：イメージ図、前置詞句のイラスト、練習モード、プリント、動画の場面 |
| `build.py` | 上のファイルをまとめて2つのHTMLを出力する |
| `record.js` | アプリ内の解説アニメーションを `videos/*.mp4` に録画する（Playwright と ffmpeg を使用） |

```bash
python3 grammar-src/build.py      # HTMLを作り直す
node grammar-src/record.js        # MP4を作り直す（再生と同じ時間がかかる。2本で約8分）
```

項目を追加・変更するときは `wh.js` または `prep.js` の配列を編集し、`build.py` を実行してください。
動画の字幕・場面は、同じファイルの `scenes` 配列にあります。
