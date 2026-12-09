export default {
  "id": "ergonomics",
  "title": "人間工学（エルゴノミクス）",
  "href": "/guides/engineer/ergonomics",
  "category": "csr",
  "domainId": "csr",
  "registeredOn": "2026-12-09",
  "number": 450,
  "summary": "「人間が気合で機械に合わせる」のではなく、「機械や作業台の方を人間の体と脳に合わせる」設計の科学。",
  "unified_group": "労働安全衛生・人・働き方",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk",
      "sustainability"
    ],
    "processTags": [
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Ergonomics / Human Factors"
    ]
  },
  "related": [
    {
      "id": "human-error-swiss-cheese",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "work-environment-management",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-068",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "人間工学（エルゴノミクス）",
    "english": "Ergonomics / Human Factors",
    "formalDefinition": "人間の身体寸法・筋力・疲労特性や、視覚・聴覚・記憶・判断といった認知特性を科学的に捉え、人間に無理やり機械や作業を合わせるのではなく、人間の側へ機械・道具・作業環境・情報表示を適合させることで、安全性・快適性・生産性を同時に高める学問および設計技術。",
    "definitionSource": "日本人間工学会・ISO 26800・ビジネス・キャリア検定（生産管理）・技術士（経営工学部門）に基づく。",
    "plainSummary": "「人間が気合で機械に合わせる」のではなく、「機械や作業台の方を人間の体と脳に合わせる」設計の科学。無理な前かがみ姿勢をなくしたり、押し間違いにくいボタン配置にしたりすることで、ケガもミスも疲労もまとめて減らせます。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "pe-ie" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "ergonomics-concept",
      "lead": "人間工学（エルゴノミクス）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "動作経済の原則",
            "termId": "principles-of-motion-economy"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "ヒューマンエラーとスイスチーズモデル",
            "termId": "human-error-swiss-cheese"
          },
          {
            "label": "作業環境管理（温熱・照明・騒音・化学物質）",
            "termId": "work-environment-management"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "Industry 5.0",
            "termId": "term-068"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「体のラクさ（椅子や姿勢）」だけが人間工学だという誤解",
        "cueQuestion": "人間工学って、疲れにくいオフィスチェアとか握りやすいマウスを作る『体のラクさ』だけの研究でしょ？工場の誤操作やソフトの画面とは関係ないよね？",
        "aiAnswer": "人間工学には大きく分けて『身体人間工学（姿勢・筋負担・寸法）』と『認知人間工学（見やすさ・分かりやすさ・記憶負荷）』の2本柱があるんだ！計器の見やすさ、スイッチの動かす向きと機械の動きの一致（両立性）、エラーに気づきやすい警報設計まで、人の脳のクセに合わせることも人間工学のど真ん中なんだよ。",
        "questionConclusion": "身体面だけでは誤操作は防げない",
        "points": [
          "人間工学は姿勢・筋骨格負担を扱う「身体面」だけでなく、視覚識別・記憶・判断ミスを防ぐ「認知面（ヒューマンファクター）」も含む総合技術。",
          "スイッチを右に回すと針も右へ動くといった「操作と表示の両立性」や、直感的なグルーピングが誤操作を劇的に減らす。"
        ],
        "questionFigure": {
          "asset": "ergonomics-q1",
          "alt": "椅子はラクなのに画面で押し間違えた…"
        },
        "answerFigure": {
          "asset": "ergonomics-a1",
          "alt": "体と脳の両方にフィットさせる！　身体と認知の両面設計が本質"
        }
      },
      {
        "perspective": "視点2：「平均身長の人」に合わせて設計すると実は誰にも合わない罠",
        "cueQuestion": "工場の作業台や非常停止ボタンの位置は、日本人の『平均身長の人』にぴったり合わせて設計すれば、みんな一番使いやすいよね？",
        "aiAnswer": "人間工学の超有名な鉄則は『平均値で設計するな』だよ！手の届く範囲は『小柄な人（小さい側）』に合わせ、通路の高さや足元空間は『大柄な人（大きい側）』に合わせる。さらに作業台の高さみたいに個人差が大きいものは『調整可能（昇降式）』にすることで、多様な人みんなが安全・快適に働けるんだ。",
        "questionConclusion": "平均値設計は多くの人に不適合",
        "points": [
          "身体寸法の設計では「平均値」に合わせるのではなく、到達距離は小柄な人基準、空間・クリアランスは大柄な人基準、姿勢調整が必要な箇所は可変機構にするのが原則。",
          "高齢者・女性・外国人など多様な働き手が増える現場ほど、人間工学に基づく負荷軽減とユニバーサル設計が労働安全と生産性の両立に直結する。"
        ],
        "questionFigure": {
          "asset": "ergonomics-q2",
          "alt": "平均に合わせたのに小柄な人も大柄な人も困ってる…"
        },
        "answerFigure": {
          "asset": "ergonomics-a2",
          "alt": "届く範囲は小柄基準、空間は大柄基準、台は調整式！　多様性を前提に基準を使い分ける"
        }
      }
    ],
    "quizzes": [
      {
        "question": "人間工学（エルゴノミクス）の基本的な考え方として、最も適切な説明はどれか。",
        "choices": [
          "機械や設備の都合を最優先し、厳しい訓練によって作業者の体を無理やり機械へ順応させること",
          "人間の身体的・認知的特性に合わせて機械・作業環境・操作画面を設計し、安全性と快適性、生産性を高めること",
          "オフィス家具のデザイン色だけを流行に合わせて毎年塗り替えること"
        ],
        "answerIndex": 1,
        "explanation": "人間工学は「人に機械・環境を合わせる」アプローチであり、筋骨格の負担軽減（身体面）と誤認・誤操作防止（認知面）の両方を扱います。"
      },
      {
        "question": "多様な体格の作業者が使う設備や作業場を人間工学に基づいて設計する際、適切な基準の選び方はどれか。",
        "choices": [
          "手を伸ばして操作する距離は小柄な人を基準にし、頭上や足元の空間は大柄な人を基準にし、作業台などは調整可能にする",
          "すべての寸法を必ず全体の平均身長に固定して設計する",
          "最も背の高い作業者1人だけの寸法に合わせて、すべてのボタンや棚を高い位置に固定する"
        ],
        "answerIndex": 0,
        "explanation": "平均値に固定すると小柄な人にも大柄な人にも不適合が生じます。到達性は小柄基準、空間は大柄基準、個人差が大きい箇所は調整機構にするのが鉄則です。"
      }
    ],
    "related": {
      "prerequisites": [],
      "extensions": [
        "human-error-swiss-cheese",
        "work-environment-management",
        "term-068"
      ]
    }
  }
};
