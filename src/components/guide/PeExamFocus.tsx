import Image from "next/image";
import Link from "next/link";
import { RoadmapDialogue } from "@/components/roadmaps/RoadmapGuide";
import styles from "./PeExamFocus.module.css";

const skills = {
  1: { name: "専門的学識", file: "kyu-comp-01-knowledge.png" },
  2: { name: "問題解決", file: "kyu-comp-02-problem-solving.png" },
  3: { name: "マネジメント", file: "kyu-comp-03-management.png" },
  4: { name: "評価", file: "kyu-comp-04-evaluation.png" },
  5: { name: "コミュニケーション", file: "kyu-comp-05-communication.png" },
  6: { name: "リーダーシップ", file: "kyu-comp-06-leadership.png" },
  7: { name: "技術者倫理", file: "kyu-comp-07-ethics.png" },
  8: { name: "継続研さん", file: "kyu-comp-08-cpd.png" },
} as const;

const subjects = [
  {
    title: "必須科目Ⅰ", scope: "（技術部門全般・600字×3枚）",
    skills: [1, 2, 4, 7, 5],
    assessment: "経営工学部門全般の視点から、複合的な課題を多面的に抽出し、解決策・新たなリスク対策・技術者としての倫理と社会持続可能性まで一貫して論述できるか。",
    points: [
      "・設問1（課題抽出）：データや情報技術の活用も含め、複数視点（QCDSE・人材・SCMなど）から本質課題を絞る。",
      "・設問2（解決策）：最重要課題に対し、具体的かつ実効性のある解決策を複数提示する。",
      "・設問3（リスクと対策）：解決策の実行によって新たに生じる副作用や波及リスクを先読みし、対応策を示す（＝「評価」の証明）。",
      "・設問4（要件・留意点）：公衆の安全・法令遵守・環境や社会の持続可能性を「技術者倫理」の観点で明記する。",
    ],
  },
  {
    title: "選択科目Ⅱ-1", scope: "（専門知識・600字×1枚）",
    skills: [1, 5],
    assessment: "選択科目の基礎知識・手法・関連規格を正確に理解し、限られた紙面で過不足なく説明できるか。",
    points: [
      "定義・特徴・適用場面・留意点を構造化して簡潔に書き切る。長文でぼかさず、箇条書きや見出しで論旨を明確にする。",
    ],
  },
  {
    title: "選択科目Ⅱ-2", scope: "（応用能力・600字×2枚）",
    skills: [1, 3, 6, 5],
    assessment: "業務責任者として、調査・検討事項の整理から、実行可能な業務手順の設計、関係者との合意形成までを現実的に組み立てられるか。",
    points: [
      "・設問1（調査・検討事項）：前提条件の把握に必要な現場データ・制約条件を漏れなく挙げる。",
      "・設問2（業務手順と留意点）：人・モノ・カネ・情報の配分や工程の前後関係、代替案の比較を意識した段取りを示す（＝「マネジメント」の証明）。",
      "・設問3（関係者調整）：部門間や取引先など利害が対立しやすい関係者を特定し、データや共通目標に基づく調整方策を書く（＝「リーダーシップ」の証明）。",
    ],
  },
  {
    title: "選択科目Ⅲ", scope: "（問題解決能力・課題遂行能力・600字×3枚）",
    skills: [1, 2, 4, 5],
    assessment: "選択科目の専門領域において、現場の複合課題を分析し、実務で機能する解決策とリスク対応を論理的に提示できるか。",
    points: [
      "必須Ⅰと構成は近いが、より自分の選択科目の専門手法（IE・QC・SCM・ORなど）を軸に具体化する。施策の実行後に想定される新たなリスクと対策まで書き切ることで、「評価」の視点が際立つ。",
    ],
  },
] as const;

const interview = [
  {
    domain: "Ⅰ 技術士としての実務能力", title: "① マネジメント、評価", score: "30点",
    skills: [3, 4],
    assessment: "限られた資源（人・モノ・カネ・情報）や制約条件の中で業務をどう計画・推進し、実施結果を客観的に検証して次の改善や水平展開へつなげたか。",
    points: [
      "・工程計画・負荷配分・リスク発生時の代替案判断（なぜその案を選んだか）。",
      "・成果の定量的な現時点評価（目標に対する達成度・妥当性の根拠）と、DXや環境変化を踏まえた今後の改善・水平展開。",
    ],
  },
  {
    domain: "Ⅰ 技術士としての実務能力", title: "② コミュニケーション、リーダーシップ", score: "30点",
    skills: [5, 6],
    assessment: "立場の異なる関係者から要求を正確に汲み取り、専門外にも伝わる形で合意形成と取りまとめを行ったか。",
    points: [
      "・専門家には正確に、専門外には図表やデジタル技術を用いてわかりやすく伝えた工夫と書面での確実な共有。",
      "・社内外・エンドユーザーを含む利害関係者の相反する要求（QCDSEなど）を、専門技術に基づく最適案で調整し合意へ導いた経緯。",
    ],
  },
  {
    domain: "Ⅱ 技術士としての取組姿勢", title: "③ 技術者倫理", score: "20点",
    skills: [7],
    assessment: "公衆の安全・公益を最優先し、法令遵守と社会・経済・環境への持続可能性を踏まえて判断・行動できるか。",
    points: [
      "・技術士法の3義務（信用失墜行為の禁止・秘密保持・名称表示）と2責務（公益確保・資質向上）、および技術士倫理綱領の理解。",
      "・納期・コスト・守秘義務と公衆の安全が衝突した場面で、どう公益を優先して行動するか（自分の実務に引き寄せた判断基準）。",
    ],
  },
  {
    domain: "Ⅱ 技術士としての取組姿勢", title: "④ 継続研さん", score: "20点",
    skills: [8],
    assessment: "技術士登録後もコンピテンシーを維持・向上させ、社会や業務の変化に適応し続ける具体的な計画があるか。",
    points: [
      "・CPD（継続研さん実績の客観的証明）の意識と、専門分野＋一般共通資質をバランスよく学ぶ計画。",
      "・講習参加や自己学習にとどまらず、社内勉強会・発表・後進指導といった「発信・還元」の取り組み。",
    ],
  },
] as const;

function Skills({ ids }: { ids: readonly (keyof typeof skills)[] }) {
  return (
    <ul className={styles.skills}>
      {ids.map(id => (
        <li key={id}>
          <Image unoptimized src={"/images/guides/pe-competencies/" + skills[id].file}
            width={44} height={44} alt="" />
          {skills[id].name}
        </li>
      ))}
    </ul>
  );
}

function DictionaryLink() {
  return <Link href="/guides/engineer/study-strategy#pe-competencies">技術士に求められる8つの力（コンピテンシー）辞典を見る</Link>;
}

export function WrittenFocus({ guide = false }: { guide?: boolean }) {
  const Heading = guide ? "h2" : "h3";
  const Subject = guide ? "h3" : "h4";
  return (
    <section id="written-focus" className={styles.focus} aria-labelledby="written-focus-title">
      <Heading id="written-focus-title">二次筆記試験で重視される7つの力<wbr />（科目別マッピング）</Heading>
      <p>第二次試験の筆記試験（総合技術監理部門を除く）では、継続研さんを除く7つのコンピテンシーが科目・設問ごとに確認されます。すべてを均等に書くのではなく、「この設問はどの力を採点しているか」を押さえて答案の配分を決めることが、60%以上の合格ラインを超える近道です。</p>
      {subjects.map(subject => (
        <section className={styles.subject} key={subject.title}>
          <Subject>{subject.title}<small>{subject.scope}</small></Subject>
          <Skills ids={subject.skills} />
          <strong>確認されること</strong>
          <p>{subject.assessment}</p>
          <strong>答案の書き分けポイント</strong>
          {subject.points.map(point => <p key={point} className={point.startsWith("・") ? styles.bullet : undefined}>{point}</p>)}
        </section>
      ))}
      <RoadmapDialogue
        kyu={["全科目で全部のコンピテンシーを書こうとすると、紙面が足りなくなるキュ……。", "どこに力を入れて書けばいいか迷うキュ。"]}
        ai={["科目と設問ごとに採点の主役は決まっているピヨ。", "Ⅱ-2ならマネジメントとリーダーシップ、Ⅰ・Ⅲの終盤なら評価と技術者倫理というように、設問の要求に合わせて見せ場を作るのがコツだピヨ。"]}
      />
      <DictionaryLink />
    </section>
  );
}

export function OralFocus() {
  return (
    <section className={styles.focus} aria-labelledby="oral-focus-title">
      <h3 id="oral-focus-title">口頭試験の4区分と重点コンピテンシー<wbr />（令和8年度基準）</h3>
      <p>口頭試験（試問時間20分・最大10分延長）では、「専門的学識」と「問題解決」は筆記試験で確認済みのため確認対象外となり、残る6項目を4つの試問区分で評価します。合格には<strong>4区分すべてで60%以上の得点</strong>が必要であり、1区分でも基準を下回ると不合格になるため、4区分をバランスよく準備することが不可欠です。</p>
      <p>令和8年度からは質問の流れと答えやすさを踏まえ、実務能力の区分順が「① マネジメント、評価」「② コミュニケーション、リーダーシップ」へと整理され、第二領域の名称も「技術士としての取組姿勢」に改められています（試験内容自体の変更はありません）。</p>
      <div className={styles.grid}>
        {interview.map(part => (
          <section key={part.title} className={styles.part}>
            <small>{part.domain}</small>
            <h4>{part.title}<span>（{part.score}）</span></h4>
            <small>合格基準：60%以上</small>
            <Skills ids={part.skills} />
            <strong>ここで見られること</strong>
            <p>{part.assessment}</p>
            <strong>語るべき具体ポイント</strong>
            {part.points.map(point => <p key={point} className={styles.bullet}>{point}</p>)}
          </section>
        ))}
      </div>
      <div className={styles.core}>
        <h4>口頭準備の核心：同じ1つの業務を4つの切り口で語る</h4>
        <p>口頭試験では、業務経歴票の詳細業務で挙げた<strong>同じ1つの技術的提案</strong>を軸に、「資源配分と検証（マネジメント、評価）」「関係者との合意形成（コミュニケーション、リーダーシップ）」「公益と安全の判断（技術者倫理）」「今後の学びと発信（継続研さん）」の4つの切り口から一貫して説明できるように棚卸ししておくと、深掘り質問にもぶれずに対応できます。</p>
      </div>
      <RoadmapDialogue
        kyu={["20分の面接で4区分ぜんぶ60%以上って、どこから手をつければいいか迷うキュ……。", "別々の体験談を4つも準備しないといけないキュ？"]}
        ai={["4つ別々のエピソードを用意する必要はないピヨ。", "業務経歴の詳細に書いた1つの実務を「段取りと検証」「関係者調整」「倫理判断」「今後の研さん」の4視点で整理しておけば、受け答えに一貫性が出るピヨ。"]}
      />
      <div className={styles.sources}>
        <strong>一次出典：</strong>
        <a href="https://www.mext.go.jp/b_menu/shingi/gijyutu/gijyutu7/toushin/1412635_00009.htm" target="_blank" rel="noopener noreferrer">文部科学省：令和8年度技術士試験合否決定基準</a>
        <a href="https://www.engineer.or.jp/c_topics/009/009327.html" target="_blank" rel="noopener noreferrer">公益社団法人 日本技術士会：口頭試験に関する質問（第二次試験）</a>
        <a href="https://www.engineer.or.jp/c_topics/011/attached/attach_11629_1.pdf#page=13" target="_blank" rel="noopener noreferrer">公益社団法人 日本技術士会：令和8年度技術士第二次試験 受験申込み案内（PDF）</a>
        <DictionaryLink />
        <Link href="/guides/engineer/study-strategy#oral-exam">口頭試験の振り返り</Link>
      </div>
    </section>
  );
}
