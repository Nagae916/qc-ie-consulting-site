import LessonFormula from "../keyword/LessonFormula";
import { DialogueBubble } from "./DialogueSheet";
import s from "./DialogueSheet.module.css";

export default function ReliabilityDialogue() {
  return <section className={s.sheet} id="l02">
    <h2>L02｜指数分布とワイブル分布</h2>
    <p className={s.reader}>割り算はできるけど、なぜ368で割るの？</p>
    <DialogueBubble speaker="kyu"><strong>ぼくも最初、新品の1,000個で割って13.5%にしちゃったキュ！</strong><br />なんで1,000個じゃダメなんだキュ？</DialogueBubble>
    <DialogueBubble speaker="ai"><strong>いいところに気づいたピヨ！</strong><br />じゃあ、100時間たった時点で工場を見に行ったと想像してみてほしいピヨ。このとき、最初の1,000個のうち<strong>すでに壊れてゴミ箱に入っている632個</strong>は、『次の100時間も動くかどうか』のテストに参加できるピヨ？</DialogueBubble>
    <p className={s.reader}>……あ、壊れた632個はもう動かないから、テストに参加できない。</p>
    <DialogueBubble speaker="kyu"><strong>なるほどキュ！</strong><br />100時間時点でまだ動いている368個だけがスタートラインに立ってるんだキュ！</DialogueBubble>
    <DialogueBubble speaker="ai"><strong>そのとおりピヨ！</strong><br />だから『100時間後に生き残っていた368個』だけを新しい全体（100%）として分母に置くピヨ。じゃあ最後に、もし100時間後に動いていたのが368個じゃなくて<strong>500個</strong>、200時間後に残っていたのが<strong>200個</strong>だったら、分母と分子はいくつになるピヨ？</DialogueBubble>
    <details>
      <summary>条件付き確率と故障率</summary>
      <p>一般には「100時間を超えた前提で200時間も超える確率」として <LessonFormula value={"P(T>200 \\mid T>100) = R(200) \\div R(100)"} /> と書きます。分母の <LessonFormula value={"R(100)"} /> が新しい100%です。この例は整数の仮想記録のため、次の画面では丸める前のモデル値から計算します。</p>
      <p>2母数ワイブル分布で <LessonFormula value={"m=1"} /> なら指数分布となり、瞬間的な故障率 <LessonFormula value={"h(t)"} /> は一定（次の100時間動く確率も一定）です。<LessonFormula value={"m>1"} /> なら時間とともに故障率 <LessonFormula value={"h(t)"} /> が増えるため、次の100時間動く確率は下がります（<LessonFormula value={"0<m<1"} /> は逆）。</p>
    </details>
    <details>
      <summary>80%から75%への変化</summary>
      <p>75%という計算は合っています。ただ、2時点の集計値だけでは、80%から下がったのが標本のばらつきか、他の寿命分布でも説明できるかまでは判断できません。分布を選ぶには個別の故障時刻や未故障の観測時間が必要です。</p>
    </details>
  </section>;
}
