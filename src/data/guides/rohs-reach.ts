export default {
  "id": "rohs-reach",
  "title": "化学物質規制（RoHS指令・REACH規則）",
  "href": "/guides/engineer/rohs-reach",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-26",
  "number": 458,
  "summary": "化学物質規制（RoHS指令・REACH規則）は、電気電子機器への特定有害物質の使用制限や、化学物質の登録・評価・認可・制限を通じて人の健康と環境を守る欧州発の重要規制です。",
  "unified_group": "環境管理・脱炭素・循環型経済",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "sustainability"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "RoHS & REACH Regulations"
    ]
  },
  "related": [
    {
      "id": "term-085",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "eco-design",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-038",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "RoHS指令は鉛・水銀・カドミウム・六価クロムや特定フタル酸エステル類など10物質の含有を原則禁止する。",
      "REACH規則は幅広い製品を対象に、高懸念物質（SVHC）の含有情報伝達や登録義務をサプライチェーン全体へ求める。",
      "自社工程だけでなく調達部品・材料すべてが対象になるため、サプライヤーからの化学物質含有調査（chemSHERPA等）が不可欠。"
    ],
    "dialogue": {
      "kyu": "うちの工場では有害な薬品を使っていないから、RoHSやREACHは気にしなくて大丈夫だキュ？",
      "ai": "購入したネジのめっきや樹脂部品に規制物質が混ざっていることもあるピヨ！サプライヤーから含有情報を集めて管理し、変更点管理と連動させないと出荷停止やリコールにつながるピヨ。"
    },
    "birdEyeTakeaway": "RoHS指令とREACH規則は製品含有化学物質をサプライチェーン全体で管理することを求め、調達・変更点管理と一体で運用する。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "pe-ie"
      }
    ]
  },
  "quiz": {
    "question": "製造業がRoHS指令やREACH規則へ適切に対応するために不可欠な管理体制はどれか？",
    "choices": [
      "自社工程だけでなくサプライヤーの部品・材料まで含有化学物質を調査し、材料変更時にも必ず再確認する",
      "自社工場内で使用する洗浄剤だけを確認し、外部購入部品の含有物質は調査しない",
      "規制物質リストは一度確認すれば変わらないため、初期設計時の調査結果だけで永続運用する"
    ],
    "explanation": "RoHS・REACHは製品全体が対象であり、SVHCも定期更新されるため、サプライチェーン全体の継続調査と変更点管理が必要です。",
    "answerIndex": 0
  }
};
