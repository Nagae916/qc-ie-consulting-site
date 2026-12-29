import type { KeywordSupplement } from "@/data/keyword-platform";
import { LessonMascot } from "./LessonMascot";
import { LessonText } from "./LessonText";
import styles from "./BriefContent.module.css";

function DialogueLine({ text }: { text: string }) {
  const lead = text.match(/^.+?[。！？!?](?![』」])/u)?.[0] ?? text;
  return <>
    <strong><LessonText text={lead} /></strong>
    {lead.length < text.length && <><br /><LessonText text={text.slice(lead.length)} /></>}
  </>;
}

export default function BriefContent({ brief, summary }: { brief: KeywordSupplement; summary?: string }) {
  return <div className={styles.brief}>
    {summary !== undefined && <p><LessonText text={summary} /></p>}
    <h2>実務でのポイント</h2>
    <ol>
      {brief.practicalPoints.map(point => <li key={point}><LessonText text={point} /></li>)}
    </ol>
    <h2>ここが“トリノメ”！</h2>
    <dl>
      <div>
        <dt><LessonMascot name="kyu" expression="worry" />キュー</dt>
        <dd><DialogueLine text={brief.dialogue.kyu} /></dd>
      </div>
      <div>
        <dt><LessonMascot name="ai" expression="idea" />アイ</dt>
        <dd><DialogueLine text={brief.dialogue.ai} /></dd>
      </div>
    </dl>
    <p className={styles.takeaway}><strong>鳥瞰要点</strong><LessonText text={brief.birdEyeTakeaway} /></p>
  </div>;
}
