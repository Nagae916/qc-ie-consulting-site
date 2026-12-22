import type { KeywordBrief } from "@/data/keyword-platform";
import { LessonMascot } from "./LessonMascot";
import { LessonText } from "./LessonText";
import styles from "./BriefContent.module.css";

export default function BriefContent({ brief, summary }: { brief: KeywordBrief; summary: string }) {
  return <div className={styles.brief}>
    <p><LessonText text={summary} /></p>
    <h2>実務でのポイント</h2>
    <ol>
      {brief.practicalPoints.map(point => <li key={point}><LessonText text={point} /></li>)}
    </ol>
    <h2>ここが“トリノメ”！</h2>
    <dl>
      <div>
        <dt><LessonMascot name="kyu" expression="worry" />キュー</dt>
        <dd><LessonText text={brief.dialogue.kyu} /></dd>
      </div>
      <div>
        <dt><LessonMascot name="ai" expression="idea" />アイ</dt>
        <dd><LessonText text={brief.dialogue.ai} /></dd>
      </div>
    </dl>
    <p className={styles.takeaway}><strong>鳥瞰要点</strong><LessonText text={brief.birdEyeTakeaway} /></p>
  </div>;
}
