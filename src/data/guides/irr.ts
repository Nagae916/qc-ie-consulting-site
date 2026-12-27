export default {
  "id": "irr",
  "title": "内部収益率（IRR）",
  "href": "/guides/engineer/irr",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 280,
  "summary": "内部収益率（IRR）は、ある投資案件から将来得られるキャッシュフローの現在価値合計と初期投資額がちょうど等しくなる（正味現在価値NPVがゼロになる）割引率を示す投資評価指標です。",
  "unified_group": "原価管理・管理会計・投資評価",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "economics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Internal Rate of Return"
    ]
  },
  "related": [
    {
      "id": "term-079",
      "role": "prerequisite",
      "reason": "前提・基礎"
    }
  ],
  "body": {
    "practicalPoints": [
      "算出されたIRRが自社のハードルレート（資本コスト・WACC等）を上回っていれば、投資価値があると判断する。",
      "利回り（年率パーセント）で直感的に比較しやすい一方、投資規模の大小が反映されないため、相互排他的な大型案と小型案の比較ではNPVを優先する。",
      "キャッシュフローの符号が途中で何度も反転する案件ではIRRが複数算出される場合があるため、NPVとの併用が実務の定石。"
    ],
    "dialogue": {
      "kyu": "IRRが高い案件さえ選んでおけば、会社の儲け（企業価値）は絶対に最大になるんだキュ？",
      "ai": "IRRは利回りとしては分かりやすいけど、規模の大きさが隠れちゃうピヨ！小さい投資で利回りが高い案より、大きな投資で総額の儲け（NPV）が大きい案のほうが会社にはプラスなこともあるから、NPVとセットで見るピヨ。"
    },
    "birdEyeTakeaway": "IRRは投資の利回りを資本コストと比較できる指標だが、投資規模の差を見落とさないよう正味現在価値（NPV）と併用する。",
    "certifications": [
      {
        "certId": "sme-consultant"
      },
      {
        "certId": "pe-ie"
      }
    ]
  },
  "quiz": {
    "question": "設備投資の評価で内部収益率（IRR）を活用する際の正しい判断基準と注意点はどれか？",
    "choices": [
      "資本コストを上回るかを基準にしつつ、投資規模の異なる排他案の比較では正味現在価値（NPV）も併用する",
      "資本コストより低いIRRであっても、回収期間が長ければ必ず投資を実行する",
      "IRRは金額の絶対額を表す指標なので、NPVを確認する必要はまったくない"
    ],
    "explanation": "IRRは資本コスト（ハードルレート）との比較に優れますが、規模の違いを評価できるNPVと併用するのが実務の鉄則です。",
    "answerIndex": 0
  }
};
