# Tank's English Lab — Design System v2 "Simple & Bold"

> **原則：色は少なく・線は太く・影は硬く・文字は大きく**
> トークン（`assets/css/style.css` の `:root`）以外の値は直書きしない。

## 1. デザイン原則

| 原則 | 具体的には |
|---|---|
| **シンプル** | 色は「紺・黄・白」が基本。グラデーション・ぼかし影・装飾的な背景は使わない |
| **力強い** | 2px の紺の線、ずれた硬い影、太い見出し書体で輪郭をはっきり |
| **一貫性** | カード・ボタン・アイコンは同じ線・同じ影・同じホバー挙動 |
| **役割で色を使う** | 緑＝LINE（交流）だけ、赤＝強調だけ、カテゴリ色＝小面積だけ |

## 2. トークン

### Color
| Token | 値 | 用途 |
|---|---|---|
| `--c-ink` | `#14213d` | 文字・線・影（すべての輪郭） |
| `--c-ink-sub` | `#4b5568` | 補足テキスト |
| `--c-bg` | `#f7f5ef` | ページ背景 |
| `--c-bg-alt` | `#ece8dc` | 交互セクション背景 |
| `--c-surface` | `#ffffff` | カード面 |
| `--c-accent` | `#ffcc00` | 主役の黄（ハイライト・バブル・選択中） |
| `--c-strong` | `#e63b2e` | 強調の赤（英字ラベル・矢印・「今月」） |
| `--c-line` / `--c-line-dark` | `#06c755` / `#04913e` | **LINE・交流導線専用** |
| `--c-log` `--c-plan` `--c-activity` `--c-ai` `--c-guidance` | — | カテゴリ（バッジ・カード上端の帯のみ） |
| `--c-phase1〜3` | 淡青・淡黄・淡緑 | 行事の事前・直前・事後 |

### Typography
| Token | 値 | 用途 |
|---|---|---|
| `--f-head` | Dela Gothic One | 見出し・ロゴ・数字 |
| `--f-body` | Zen Kaku Gothic New | 本文 |
| `--fs-xs` / `sm` / `md` | 12 / 14 / 16px | ラベル / 補足 / 本文 |
| `--fs-lg` / `xl` | 20 / 28px | 小見出し / 強調数字 |
| `--fs-2xl` | 28〜40px（可変） | セクション見出し |
| `--fs-3xl` | 32〜58px（可変） | ヒーロー見出し |
| `--lh-tight` / `--lh-body` | 1.3 / 1.8 | 見出し / 本文 |

見出しは `.nb`（inline-block）で文節ごとに囲み、単語の途中で改行させない。

### Spacing（4px ベース）
`--s-1` 4 ・ `--s-2` 8 ・ `--s-3` 12 ・ `--s-4` 16 ・ `--s-5` 24 ・ `--s-6` 32 ・ `--s-7` 48 ・ `--s-8` 64 ・ `--s-9` 96

### Border / Radius
| Token | 値 | 用途 |
|---|---|---|
| `--border` | `2px solid --c-ink` | すべての輪郭 |
| `--bw-strong` | 3px | モーダル・LINEカード・フォーカス |
| `--r-sm` | 8px | 月ボタン・タグ・フェーズ |
| `--r-md` | 16px | カード |
| `--r-lg` | 28px | 目的カード・LINEカード |
| `--r-pill` | 999px | ボタン・チップ・入力 |
| `--r-round` | 50% | バブルアイコン・ロゴ |

### Elevation（影は2段階だけ）
| Token | 値 | 用途 |
|---|---|---|
| `--shadow` | `4px 4px 0 ink` | 通常 |
| `--shadow-hover` | `7px 7px 0 ink` | ホバー時・最重要カード |

### Motion
`--dur` 150ms ／ `--ease` cubic-bezier(.2,.8,.2,1)。`prefers-reduced-motion` で無効化。

## 3. コンポーネント

### Button `.btn`
| Variant | 用途 |
|---|---|
| `.btn-line` | LINE参加・意見を送る（最優先の行動） |
| `.btn-ghost` | 2番目の行動（「セルフログを読む」など） |
| `.btn-white` | 緑背景の上に置くボタン |

| State | 見た目 |
|---|---|
| Default | 紺2px線＋硬い影 |
| Hover | 左上に3px浮く＋影が伸びる |
| Active | 影の位置まで沈む（押した感触） |
| Focus | 赤3pxのアウトライン |

✅ 1画面に `.btn-line` は1〜2個まで ／ ❌ 緑をLINE以外の行動に使わない

### Card（`.tile` `.post-card` `.app-card` `.cycle li`）
白面＋`--border`＋`--shadow`＋`--r-md`。クリックできるカードはボタンと同じホバー・アクティブ挙動。
`.post-card` はカテゴリ色の帯（6px）を上端に持つ。

### Bubble icon `.bubble-icon`
黄色の正円＋紺線＋白いツヤ（平面の楕円）。サイズは使う側で指定（56 / 60 / 72 / 160px）。
カード内では影なし、単独で置くときは影あり。

### Chip `.chip` ／ Year tab `.year-tab` ／ Month `.month`
選択状態は `aria-selected="true"`（Chip / Year tab）または `.on`（Month）。選択中は **紺地** または **黄地** で示す。

### Badge `.badge`
カテゴリ色地＋白文字。カテゴリ色を大面積で使ってよいのはここだけ。

### Disclosure `.event`（`<details>`）
開いているものだけ影を付ける。キーボードは `<summary>` の標準動作（Enter / Space）。

### Modal `.modal`（`<dialog>`）
3px線＋`--shadow-hover`。Esc・背景クリック・× で閉じる。

## 4. アクセシビリティ
- フォーカスは全要素 `:focus-visible` で赤3pxのアウトライン
- 本文 `--c-ink` は背景に対し十分なコントラスト。補足テキストは `--c-ink-sub` 以上の濃さを使う
- 色だけで状態を示さない（選択中は地色＋影、今月はラベル付き）
- 動きは `prefers-reduced-motion` に従う

## 5. 追加・変更するときのルール
1. 新しい色・サイズが必要なら、まず `:root` にトークンを追加してから使う
2. 新しいカードは既存のカードの組み合わせ（線・影・角丸）で作る
3. 緑は交流導線、赤は強調、黄は主役。この役割を崩さない
