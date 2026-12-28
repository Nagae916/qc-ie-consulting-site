# ヘッダー用語検索

`npm run validate:data`（dev / build の前処理）で `public/search-index.json` を再生成する。
`summary` は用語台帳からそのまま採用し、検索用の言い換えは
`data/search-aliases.json` に slug 単位で追加する。
同一ページの別見出しを区別するため、遷移には slug から合成せず href を使う。
ヘッダーはフォーカスまたは入力時に初めて取得する。入力内容は候補の計算のために外部送信しない。
通常のフォーム送信は従来どおり用語索引への GET。

## Gemini 用の言い換え一覧

辞書は JSON オブジェクト。キーは検索インデックスの `slug`（`#` 以降も含む）、値は文字列の配列。
例は既登録の1件。既存の別名・読み仮名は別途結合するため、ここへ転記しない。

```json
{"fishbone-diagram": ["4M", "魚の骨"]}
```

`node scripts/build-search-index.mjs --export-remaining` で、専用辞書に言い換えのない用語だけを
`tmp/remaining_terms_for_aliases.txt` に出力する（UTF-8・Git 管理外）。
1行は「連番 | slug | 用語名 | 領域 | 公式要約」。結果はキーを重複させず辞書に追加し、
`npm run validate:data` で反映する。生成物 `public/search-index.json` は直接編集しない。

## 任意の類似語更新（Google Colab）

旧 [NexteraBERTv2-JaEn-tiny-msmarco-ja](https://huggingface.co/RikkaBotan/NexteraBERTv2-JaEn-tiny-msmarco-ja)
の CC BY-NC 4.0 による非商用制限を避けるため、既定モデルを
[cl-nagoya/ruri-v3-30m](https://huggingface.co/cl-nagoya/ruri-v3-30m)（Apache 2.0）に変更。
各チャンクの先頭に `検索文書: ` を付ける。代替の
[intfloat/multilingual-e5-small](https://huggingface.co/intfloat/multilingual-e5-small)（MIT）
など multilingual-e5 系では `passage: ` を付ける。両モデルは固定リビジョンを使い、
外部のモデルコードは実行しない。その他のモデルはプレフィックスなし。変更時は配布条件も確認する。

1. ローカルのリポジトリ直下で `npm run validate:data` を実行する。
   次の2ファイルだけを新規 Colab のファイル欄（`/content`）にアップロードする。
   `scripts/generate_semantic_neighbors.py` と `src/data/.catalog/search-corpus.json`。
   未公開本文を含む場合はアップロード可否を事前に確認する。
2. Colab セルで以下を実行する。初回はモデルをダウンロードする。推論は Colab 内で完結する。

```python
%cd /content
%pip install -U "transformers>=4.48.0" sentence-transformers
from pathlib import Path
from zipfile import ZipFile
from google.colab import files

Path("scripts").mkdir(exist_ok=True)
Path("src/data/.catalog").mkdir(parents=True, exist_ok=True)
Path("generate_semantic_neighbors.py").replace("scripts/generate_semantic_neighbors.py")
Path("search-corpus.json").replace("src/data/.catalog/search-corpus.json")

import subprocess, sys
subprocess.run([sys.executable, "scripts/generate_semantic_neighbors.py", "--preserve-seo-pilot"], check=True)
with ZipFile("search-results.zip", "w") as archive:
    archive.write("data/semantic-neighbors.json")
    archive.write("reports/unlinked_similar_candidates.csv")
files.download("search-results.zip")
```

PR #32 の観測中は `--preserve-seo-pilot` で MTBF・MTTF・GT の先頭3件を維持する。残り3件はモデル順から重複を除いて採用し、差があれば元順位と適用後の順位をログに出力する。確認用CSVは補正しない。観測終了後はこの引数を外すと全件がモデル順に戻る。

代替モデルを使う場合は上記の実行引数リスト末尾に
`"--model", "intfloat/multilingual-e5-small"` を加える。
最短手順では台帳・記事の明示リンクを除外する。画面側で追加されるリンクも除外する場合は、
事前にローカルで `npm run build` を実行し、生成済みの `.next/server/pages/guides/` の HTML を
Colab の `/content/.next/server/pages/guides/` 以下へ同じ階層で配置する。

3. ZIP をダウンロードしたら、ローカルのリポジトリ直下で展開する。既存の同名ファイルは更新される。

```powershell
Expand-Archive -LiteralPath "$HOME/Downloads/search-results.zip" -DestinationPath . -Force
npm run validate:data
node scripts/test-search.mjs
```

`semantic neighbors enabled` を確認する。ローカルや Vercel への推論ライブラリの導入は不要。

- 本文は台帳のレッスン・本文フィールドまたは対応 MDX から抽出する。中間ファイル
  `src/data/.catalog/search-corpus.json` は公開しない。独立した13語は親記事ではなく個別の要約・実務ポイント・対話・鳥瞰要点を使う。
- 正規化済みチャンクの平均を再正規化してコサイン類似度を計算。
  `data/semantic-neighbors.json` をビルド環境に含めると各語上位6件を順位補正に使用する。
  未生成・本文や関連データのハッシュ不一致なら空配列で語彙検索を継続する。再生成後はブラウザを再読み込みする。
- `reports/unlinked_similar_candidates.csv` は全ペア中 0.72 以上から双方向のいずれにも登録のない組のみ。
  台帳・記事中の明示リンクに加え、直前のビルドの HTML があればレンダリングされたリンクも除外する。
  CSV は編集確認用で、本文へのリンク追加は自動化しない。

## 回帰確認

```powershell
npm run validate:data
node scripts/test-search.mjs
python -B scripts/test_semantic_neighbors.py
```

最後のテストは標準ライブラリと一時フォルダの固定スコアのみを使用し、実データの候補は作成しない。
