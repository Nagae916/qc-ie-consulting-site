# 用語の登録と検証

登録元は `src/data/guides/<id>.ts`。既存102語のIDはブラウザの学習記録と対応するため変更しない。実例は `term-013.ts`。ビルドで実行するコードではなく、`export default` と JSON オブジェクト、末尾のセミコロンだけを書く。

- **新規ガイド**：1ファイルに固有の id、title、category、domainId、summary、registeredOn（YYYY-MM-DD）、href、index、related を記し、本文は body（Markdown）または platform で登録する。正式URLは `/guides/engineer/<id>`。同じURLのMDXを作らない。このURLは body がなくても platform があれば standalone 投影に含まれる。
- **既存ガイド**：本文・図解は現在のMDXに残し、hrefをその公開URLまたは定義を読める見出しにする。bodyは付けない。既存語の登録日不明はnull。関連リンクは相手のidと理由を記し、URLを転記しない。
- **分類と任意項目**：categoryは索引の4分野、domainIdは仕事マップの7拠点。例：アベイラビリティは品質分野だが、包装機の稼働を扱うためマップでは工場・生産。extendedのクイズ・外部リンクは任意。既存語とcore100は3択必須。
- **トップ**：全語を送らず、分野の集計と代表例だけをSSGする。固定の7拠点に掲載する代表語だけをfeaturedOnMapで軽量投影し、拠点設定がIDを参照する。新語の登録だけでは既存の代表語を入れ替えない。
- **資格**：過去問を用語本文に複製しない。資格入口と既存問題データの参照は `src/data/exams.ts`。QCのロードマップは学習範囲の案内であり、未収録の過去問を収録済み扱いしない。

`npm run validate:data` で軽量な要約・索引用行・新規SSGパスを再生成する。生成先 `src/data/.catalog/` は編集しない。サーバー側の入口は `keywords-summary.ts`、個別ページの詳細読込は `keyword-detail.ts`。旧Phase 1の分割ファイルは新しい登録先ではない。

## 五十音索引と副領域

- 日本語・数字で始まる見出しには `src/data/glossary-readings.json` に ID とひらがなの読みを登録する。英字始まりはタイトルから自動分類する。数字始まりは 0-9 に載せ、読みの行からも参照する。
- `secondaryDomains` は任意の領域ID配列（マスターの `secondary_domains` 順で最大2件）。主領域と重複する値、未定義の値、重複値は不可。領域ごとの一覧には主・副の両方から同じURLで掲載する。`unified_group` は主・副のいずれか1つの学習ステップにのみ対応させる。パンくずは元の学習経路を維持する。

## 構造化した用語ページ（platform）

`platform` は用語レコードの任意項目。型は `src/data/keyword-platform.ts` の `KeywordPlatform`。未指定なら旧形式のままでよく、不完全な platform や null を代わりに置かない。既存の独立した MDX には元の href のまま追加できるが、見出し（#付きURL）には追加しない。domainId は親レコードを引き継ぎ、platform に重ねて書かない。構造化本文は要約・索引に含めない。

- **用語と説明**：term、english、formalDefinition、plainSummary は必須。reading と alias は任意。文字列は空白のみ不可、各4,096文字以内。alias と certifications は各0〜16件で重複不可。資格は `certifications: [{ "certId": "qc-kentei" }]` の形で登録し、該当資格なしは空配列とする。表示名は `src/data/certifications.json` で管理する。`roadmapPlan` に登録された資格だけ、資格タグから `/roadmaps/<slug>` の本編へ直接リンクする。
- **図解**：diagram には kind、lead、segments を記す。flow と timeline は1〜24件。flow は label のみでもよく、timeline は各区間に数値の value が必須。mean-bars は同じ単位の測定値を2〜24件並べる形式で、空でない共通の unit が必須。各測定に固有の label（前後の空白を除いて判定）と数値の value を記す。meanLabel は平均棒の表示名（任意）。axisLabel に横軸の意味を記す。測定値が同じでもよい。どの形式でも、記入する value は正の有限数とする。要素の kind を指定する場合は run / repair のいずれか。flow・timeline の unit と、全形式の formula は任意。
- **導入問い**：dialogueLead に「ここが”トリノメ”！」に続く導入文を記す。要点は独立した項目にせず、続く2組の質問に含める。対話に指定された改行は文字列中の `\n` として保存する。
- **試算（任意）**：simulator の formulaId は availability。mtbf と mttr を各1個、同じ時間単位で用意する。各範囲は有限で `0 ≤ min < max`、step は正。両方の最小値を0にはしない。max・initial・各プリセット値は min 起点の刻みに合わせる。プリセットは1〜8件でラベルを重複させない。guide と note で比較方法と前提を示す。
- **定義の出典と対話図（任意）**：definitionSource は定義直下に表示する。各問答の questionFigure / answerFigure は、`public/images/keyword/<asset>.svg` を指す asset と、図が伝える内容を記した alt の組。索引には配信しない。
- **対話後のまとめ（任意）**：各問答の `points` に既存原稿の項目を1〜8件記す。図の有無にかかわらず、対話の後に「ここがポイント！」として本文全幅で表示する。項目がない視点では省略する。
- **問答と演習**：dialogue は異なる cueQuestion と対応する aiAnswer を2組。quizzes は異なる2問で、各問に question、異なる3択の choices、0〜2の整数 answerIndex、explanation を記す。platform がある場合は core100 でも旧 quiz の複製は不要。旧 quiz も残す場合はそれ自体が有効であること。
- **関連語**：親の related は従来通り役割・理由付き。platform.related は prerequisites（前提）と extensions（発展）に登録済みの安定 ID を各0〜4件置く。合計1件以上。自己参照・未登録 ID・両リストを通した重複は不可。

単独の回帰確認は `node scripts/test-keyword-data.cjs`。隔離したデータで、body のみ・platform のみ・既存ページへの追加の投影結果と、不正データの拒否を確認する。

`npm run check:ci` は500語の隔離フィクスチャ、入力不備、公開ビルド、HTTP応答・canonical・アンカーも確認する。存在しないURLを別記事に機械置換しない。失敗した語の意味に合う本文を確認して正式URLを直す。

### 個別ページの単元と関係図（任意）

領域の単元名・順番は `src/data/domain-chapters.json` に一度だけ登録し、個別教材は `platform.chapterId` で現在地を指定する。学習済みかどうかを表す値ではない。

道のりの32中分類・旧102語の割当・見本3本の階段は `src/data/journey-plan.json` に置く。以後の用語は `domainId` と `unified_group` で取り込み、用語IDから正規URL（フラグメントを含む）を生成する。未登録ノードはIDをnullにしてリンクしない。
領域一覧は `/journeys/[domain]`、道のりは `/journeys/[domain]/[route]`。個別ページへは現在地バー用のラベルとリンクだけを渡し、トップのPage Dataには道のりを含めない。番号は閲覧順の目安で解放条件ではなく、学習記録への読み書きはない。
`platform.skillTree.routes` の各行は `sources`（組み合わせる用語ID）、`relation`（関係ラベル）、`targets`（並列の行き先ID）。同じ用語IDは一つの駅に集約し、分岐・合流をSVGで描く。循環は入力エラーとする。表示名とURLはビルド時に索引から解決し、一覧用データに詳細を追加しない。MTTFは上部に単元バーを置かず、現在地はパンくずと路線図に示す。どちらも未指定の教材は従来どおり表示する。
