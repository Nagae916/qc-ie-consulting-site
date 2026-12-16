export default {
  "id": "term-045",
  "title": "標準化",
  "category": "quality",
  "summary": "標準化を、属人化防止、品質安定、改善の基準、DX基盤の観点から整理します。",
  "domainId": "production",
  "secondaryDomains": ["design-qa"],
  "registeredOn": null,
  "href": "/guides/engineer/standardization",
  "relatedNotes": [{
    "title": "「品質は、ルールから生まれる」～品質管理のプロが解説する社内標準化のすべて～",
    "description": "なぜ社内ルールが必要なのかを現場目線で整理した解説記事（note）",
    "url": "/n/ncfb284e875c1"
  }],
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "planning"
    ],
    "processTags": [
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": [
      "標準化"
    ]
  },
  "related": [
    {
      "id": "term-009",
      "role": "companion",
      "reason": "同じ点検・作業条件を守ることで、故障の記録を条件の違いと区別できます。"
    },
    {
      "id": "term-014",
      "role": "companion",
      "reason": "点検箇所と異常時の対応を手順にすると、担当者間の判断差を抑えられます。"
    },
    {
      "id": "term-046",
      "role": "companion",
      "reason": "変更の承認から現場の標準手順の差し替えまでを一続きで考えられます。"
    },
    {
      "id": "term-042",
      "role": "companion",
      "reason": "前後の仕事の受け渡しを決め、異常時の対応まで共通の手順にできます。"
    }
  ],
  "quiz": {
    "question": "改善した作業を別の班でも再現したいとき、何を残しますか。",
    "choices": [
      "手順、条件、異常時の判断と教育方法",
      "作業名だけ",
      "個人の記憶だけ"
    ],
    "answerIndex": 0,
    "explanation": "標準は誰でも同じ条件で再現できる形にし、改善に合わせて更新します。"
  },
  "platform": {
    "format": "compact",
    "term": "標準化",
    "english": "Standardization",
    "plainSummary": "標準化を、属人化防止、品質安定、改善の基準、DX基盤の観点から整理します。",
    "formalDefinition": "組織の中で「最も安全・高品質・低コスト・高効率」と確認された作業手順、規格、部品、ルールを明文化（標準設定）し、誰が実施しても同じ結果が安定して再現できるようにすること（Standardization）。",
    "definitionComparisons": [
      [
        "押さえる原則",
        "**「標準なきところに改善なし」**。現在のベストを標準で維持（SDCAサイクル）し、それを土台にさらなる改善（PDCAサイクル）を回して新しい標準へ引き上げる。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "standardization",
      "lead": "品質の歯止め",
      "alt": "SDCA（標準の維持）→ PDCA（改善）→ 新標準（歯止め）。標準化でくさびを打つことで成果が積み上がる。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・作業手順の目線",
        "cueQuestion": "標準化って、ベテランのやり方を分厚いマニュアルに書いて、現場をガチガチに縛りつけることキュ？\n細かいルールが増えると逆に動きづらくなりそうキュ。",
        "aiAnswer": "ただ縛るためじゃなく、「新人もベテランも同じ品質を安全に出せる一番ラクなやり方」を共有することピヨ！\nやり方が人によってバラバラだと、何が原因で不良が出たかも分からないし、改善してもすぐ元に戻っちゃうピヨ。まずは今のベストを写真や短い手順で揃えるのがスタートピヨ。",
        "points": [
          "厚すぎて誰も読まないマニュアルは標準ではありません。「作業の急所（なぜそうするか・安全や品質のツボ）」を1枚で見える化したワンポイント標準が現場で活きます。"
        ]
      },
      {
        "perspective": "視点2：改善・DXの目線",
        "cueQuestion": "一度標準を作ったら、ずっと変えずに守り続ければいいってことキュ？",
        "aiAnswer": "標準は「固定して終わり」じゃなく、もっと良い方法が見つかったらすぐ書き換えてアップデートするものピヨ！\n維持（SDCA）と改善（PDCA）をセットで回すから組織が進化するし、標準化が整っている工程だからこそDXや自動化（RPA・AI）もスムーズに入るんだピヨ。",
        "points": [
          "部品や仕様の共通化（部品標準化）も重要な標準化です。種類を減らすことでBOM管理・購買ロット・段取時間が一気に改善します。"
        ]
      }
    ],
    "practice": [
      "作業標準書（SOP）と教育の基盤：ベテランの==暗黙知・コツ・急所を写真や動画付きで形式知化==し、新人立ち上げ期間の短縮と品質ばらつき低減を図る。",
      "改善の「歯止め（定着）」：QCストーリーやなぜなぜ分析で得た改善策を、必ず==標準書の改訂とチェックリスト反映==で締めくくり、元に戻らない仕組みにする。",
      "部品・設計・データ入力の共通化：ネジや材料の品種統合（モジュラー化）や==データ入力フォーマット統一==を進め、在庫削減とDXの前提を整える。"
    ],
    "quizzes": [
      {
        "question": "改善活動における「標準化」と「改善（PDCA）」の関係について、最も適切な説明はどれですか。",
        "choices": [
          "標準化によって現在の最良なやり方を維持し、改善でより良い方法が見つかったら新しい標準へ更新していく",
          "一度決めた標準作業は現場の知恵を活かして永遠に変更せず、改善活動とは切り離して運用する",
          "標準化は初心者だけを守るための仮ルールなので、ベテラン作業者は自分の勘で自由にやり方を変えてよい"
        ],
        "answerIndex": 0,
        "explanation": "「標準なきところに改善なし」と言われるように、標準化で成果を定着（歯止め）させ、改善によって標準そのものを継続的に更新し続けることが重要です。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          },
          {
            "label": "工程管理",
            "termId": "term-007"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "標準化",
            "termId": "term-045"
          },
          {
            "label": "変更管理",
            "termId": "term-046"
          },
          {
            "label": "なぜなぜ分析",
            "termId": "five-whys"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "SMED",
            "termId": "term-016"
          },
          {
            "label": "フールプルーフ",
            "termId": "fool-proof"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "TQM",
            "termId": "term-255"
          },
          {
            "label": "DX",
            "termId": "term-056"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-052",
        "term-007"
      ],
      "extensions": [
        "term-016",
        "fool-proof",
        "term-255",
        "term-056"
      ]
    }
  }
};
