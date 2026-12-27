export default {
  "id": "orthogonal-array",
  "title": "直交表（L8・L16等）と交互作用",
  "href": "/guides/engineer/orthogonal-array",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 413,
  "summary": "直交表（L8・L16等）は、多数の因子を組み合わせた実験を最小限の回数で偏りなく割り付け、各因子の主効果や交互作用を効率よく評価するための実験計画法の道具です。",
  "unified_group": "推定・検定・実験計画法",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Orthogonal Array & Interaction"
    ]
  },
  "related": [
    {
      "id": "term-055",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "robust-design",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-076",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "全組み合わせ（総当たり）では膨大になる実験回数を大幅に削減しつつ、各因子の効果を独立に解析できる。",
      "2つの因子の組み合わせで効き方が変わる「交互作用」を調べたい場合は、線点図を使って適切な列へ割り付ける。",
      "割り付けを誤ると別因子の効果と交絡（混ざり合い）が起きるため、事前知識と線点図による設計が要になる。"
    ],
    "dialogue": {
      "kyu": "温度・圧力・時間・材料の4つを調べるなら、全部の組み合わせを試すしかないんだキュ？",
      "ai": "全部試すと時間もお金もパンクするピヨ！直交表を使えば、バランスのとれた少ない実験回数で『どの条件が一番効くか』や『組み合わせの相性（交互作用）』をスマートに見抜けるピヨ。"
    },
    "birdEyeTakeaway": "直交表は少ない実験回数で多因子の主効果と交互作用を偏りなく評価し、開発・工程改善の試行コストを激減させる。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "実験計画法で直交表（L8やL16など）を活用する主なメリットとして、最も適切なものはどれか？",
    "choices": [
      "すべての組み合わせを試さずに少ない実験回数で複数因子の効果や交互作用をバランスよく評価できる",
      "実験の順序や環境ばらつきを無視しても、必ず測定誤差をゼロにできる",
      "因子の数がいくつ増えても、交互作用の交絡を一切気にせず空いている列へ自由に割り付けられる"
    ],
    "explanation": "直交表は直交性を保ちながら実験回数を大幅に削減でき、線点図で交互作用の割り付けも設計できます。",
    "answerIndex": 0
  }
};
