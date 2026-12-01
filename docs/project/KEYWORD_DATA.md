# 用語の登録と検証

登録元は `src/data/guides/<id>.ts`。既存102語のIDはブラウザの学習記録と対応するため変更しない。実例は `term-013.ts`。ビルドで実行するコードではなく、`export default` と JSON オブジェクト、末尾のセミコロンだけを書く。

- **新規ガイド**：1ファイルに固有の id、title、category、domainId、summary、registeredOn（YYYY-MM-DD）、href、index、related、body（Markdown）を記す。正式URLは `/guides/engineer/<id>`。同じURLのMDXを作らない。SSGとサイトマップに自動登録される。
- **既存ガイド**：本文・図解は現在のMDXに残し、hrefをその公開URLまたは定義を読める見出しにする。bodyは付けない。既存語の登録日不明はnull。関連リンクは相手のidと理由を記し、URLを転記しない。
- **分類と任意項目**：categoryは索引の4分野、domainIdは仕事マップの7拠点。例：アベイラビリティは品質分野だが、包装機の稼働を扱うためマップでは工場・生産。extendedのクイズ・外部リンクは任意。既存語とcore100は3択必須。
- **トップ**：全語を送らず、分野の集計と代表例だけをSSGする。固定の7拠点に掲載する代表語だけをfeaturedOnMapで軽量投影し、拠点設定がIDを参照する。新語の登録だけでは既存の代表語を入れ替えない。
- **資格**：過去問を用語本文に複製しない。資格入口と既存問題データの参照は `src/data/exams.ts`。QCのロードマップは学習範囲の案内であり、未収録の過去問を収録済み扱いしない。

`npm run validate:data` で軽量な要約・索引用行・新規SSGパスを再生成する。生成先 `src/data/.catalog/` は編集しない。サーバー側の入口は `keywords-summary.ts`、個別ページの詳細読込は `keyword-detail.ts`。旧Phase 1の分割ファイルは新しい登録先ではない。

`npm run check:ci` は500語の隔離フィクスチャ、入力不備、公開ビルド、HTTP応答・canonical・アンカーも確認する。存在しないURLを別記事に機械置換しない。失敗した語の意味に合う本文を確認して正式URLを直す。
