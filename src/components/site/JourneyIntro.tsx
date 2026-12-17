import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { WorldMap } from "./WorldMap";
import styles from "./JourneyIntro.module.css";

const story = [
  ["この世界は、", "設計・工場・物流・", "経営・データ……", "無数の「しくみ」が", "歯車のように", "噛み合って動いている。"],
  ["むずかしそうに見える専門用語も、", "ひとつずつ紐解いて", "「鳥の目」でつなげると、", "現場と経営が", "一枚の地図になって見えてくる。"],
  ["さあ、見習いのキューと、", "案内役のアイと一緒に、", "ものづくりの世界を旅してみよう。"],
];

const attributes = ["げんば力", "ぶんせき力", "ふかん力", "こうきしん"];
const exams = [
  ["pe-ie", "技術士"],
  ["qc", "QC検定"],
  ["production", "生産管理"],
  ["statistics", "統計検定"],
] as const;

const members = [
  {
    id: "kyu", name: "キュー", job: "見習い品質管理メンバー", level: 1,
    stats: [15, 12, 10, 99],
    skills: [
      ["そぼくなギモン", "現場の「なんで？」をまっすぐ問いかける"],
      ["まずやってみる", "専門用語に戸惑いながらも一歩踏み出す"],
      ["コツコツきろく", "覚えた言葉を少しずつ自分のものにする"],
    ],
    quote: ["むずかしい言葉も、地図で歩けば楽しいキュ！", "気になる場所から自由に覗いてみるキュ。"],
    guide: "気になる領域を、どこからでもタップして覗いてみるキュ！",
    bridge: "「技術士やQC検定など、合格したい試験が決まっているならここが近道だキュ！試験ごとの範囲や学ぶ順番がわかるキュ。」",
  },
  {
    id: "ai", name: "アイ", job: "トリノメの案内役", level: 99,
    stats: [92, 95, 99, 99],
    skills: [
      ["とりのめ", "現場と経営を高い視点から一気につなぐ"],
      ["うごく図解", "複雑な数式や理屈を直感的なイメージに変える"],
      ["2視点かいせつ", "現場目線・経営目線の両方から本質を解きほぐす"],
    ],
    quote: ["つながりが見えた瞬間、品質管理はぐっと面白くなるピヨ。", "気になる拠点から自由に開いてみよう。"],
    guide: "知りたいテーマの拠点から、どこからでも自由に学べるピヨ。",
    bridge: "「専門を深めたいときは資格マップで比べるピヨ。受ける試験が決まったら、合格ロードマップで学ぶ順番を確かめるピヨ。」",
  },
] as const;

function OpeningStory() {
  const [line, setLine] = useState(0);
  const last = story.length - 1;
  const complete = line >= last;

  useEffect(() => {
    if (complete) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!reduce.matches) timer = window.setTimeout(() => setLine(line + 1), 4800);
    };
    schedule();
    reduce.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      reduce.removeEventListener("change", schedule);
    };
  }, [line, complete]);

  return (
    <section className={styles.story} aria-label="はじまりの物語" data-expanded={line > last}>
      <div className={styles.steps} aria-hidden="true">
        {story.map(([start], i) => <i key={start} data-current={line === i} />)}
      </div>
      <div className={styles.lines}>
        {story.map((sentence, i) => (
          <p key={sentence[0]} data-current={line === i}>
            {sentence.map((phrase, j) => (
              <span key={phrase}>{phrase}{j === sentence.length - 1 && <span aria-hidden="true" className={styles.cursor}>▼</span>}</span>
            ))}
          </p>
        ))}
      </div>
      <button type="button" className={styles.advance}
        aria-label={complete ? (line === last ? "物語を全文表示" : "最後の文に戻る") : "次の文へ"}
        onClick={() => setLine(line > last ? last : line + 1)} />
      <button type="button" className={styles.replay} onClick={() => setLine(complete ? 0 : last)}>
        {complete ? "↺ もういちど" : "スキップ"}
      </button>
    </section>
  );
}

type Member = (typeof members)[number];

function Party({ member, setMember }: { member: Member; setMember: (next: Member) => void }) {
  const tabs = useRef<HTMLDivElement>(null);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % members.length,
      ArrowLeft: (index + members.length - 1) % members.length,
      Home: 0, End: members.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    const target = members[next];
    if (target) {
      event.preventDefault();
      setMember(target);
      tabs.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
    }
  }

  return (
    <section className={styles.party} aria-label="旅の仲間">
      <div ref={tabs} role="tablist" aria-label="キャラクター" className={styles.tabs}>
        {members.map((m, i) => (
          <button key={m.id} type="button" role="tab" id={`member-${m.id}`}
            aria-selected={m === member} aria-controls="party-status" tabIndex={m === member ? 0 : -1}
            onClick={() => setMember(m)} onKeyDown={e => move(e, i)}>
            <span className={styles.pointer} aria-hidden="true">▼</span>
            <span className={styles.sprite} aria-hidden="true">
              {["normal", "happy"].map(pose => (
                <Image key={pose} src={`/images/mascots/v4/${m.id}_${pose}.png`}
                  alt="" width={88} height={88} unoptimized loading="eager" />
              ))}
            </span>
            {m.name}
          </button>
        ))}
      </div>
      <div key={member.id} role="tabpanel" id="party-status" aria-labelledby={`member-${member.id}`} className={styles.status} tabIndex={0}>
        <div className={styles.name}>
          <strong>{member.name}</strong>
          <p>{member.job}</p>
          <span>LV {member.level}</span>
        </div>
        <dl className={styles.stats}>
          {member.stats.map((value, i) => (
            <div key={attributes[i]}>
              <dt>{attributes[i]}</dt>
              <dd>{value}<span aria-hidden="true"><i style={{ width: Math.round(value / 10) * 10 + "%" }} /></span></dd>
            </div>
          ))}
        </dl>
        <section className={styles.skills} aria-labelledby="party-skills">
          <h2 id="party-skills">とくぎ</h2>
          <dl>
            {member.skills.map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
        </section>
        <p className={styles.quote}>{member.quote[0]}<br />{member.quote[1]}</p>
      </div>
      <Image key={`portrait-${member.id}`} className={styles.portrait} src={`/images/portraits/${member.id}.webp`} alt={member.name}
        width={member.id === "kyu" ? 502 : 505} height={580} unoptimized loading="eager" />
    </section>
  );
}

function EntryGuide({ member, message }: { member: Member; message: "guide" | "bridge" }) {
  const map = message === "guide";
  return (
    <div className={styles.entryGuide}>
      <h2 id={map ? "process-board" : "exam-quest"}>
        {map ? "学びたいテーマから選ぶなら" : "資格・試験から選ぶなら"}
      </h2>
      <p key={member.id} className={styles.partnerLine}>
        <Image src={`/images/mascots/v4/${member.id}_normal.png`} alt={member.name} width={48} height={48} unoptimized />
        <span>{member[message]}</span>
      </p>
    </div>
  );
}

function ExamQuest({ member }: { member: Member }) {
  return (
    <section className={styles.bridge} aria-labelledby="exam-quest">
      <EntryGuide member={member} message="bridge" />
      <div className={styles.commands}>
        <div>
          <p>仕事や目的に合う資格を比べる</p>
          <Link href="/roadmaps" className={styles.command}>
            <span aria-hidden="true">▶</span> 資格マップを見る
          </Link>
        </div>
        <div>
          <p>試験範囲と学ぶ順番を確かめる</p>
          <details>
            <summary className={styles.command}>
              <span aria-hidden="true">▶</span> 合格ロードマップを見る
            </summary>
            <nav aria-label="資格ごとの合格ロードマップ">
              {exams.map(([slug, name]) => (
                <Link key={slug} href={`/roadmaps/${slug}`} prefetch={false}>{name}</Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
      <p className={styles.examList}>
        {exams.map(([slug, label]) => <span key={slug}>{label}</span>)}
        <span>DS検定（本編準備中）</span>
      </p>
    </section>
  );
}

export function JourneyIntro() {
  const [member, setMember] = useState<Member>(members[0]);

  return (
    <>
      <header className={styles.intro}>
        <div className={styles.heading}>
          <h1 id="workshop-title">品質管理って面白い。</h1>
        </div>
        <OpeningStory />
        <div className={styles.guidepost} aria-hidden="true">▼</div>
        <Party member={member} setMember={setMember} />
        <p className={styles.depart}><span aria-hidden="true">▼</span> それでは、経営工学の世界を見に行こう。</p>
      </header>
      <WorldMap guide={<EntryGuide member={member} message="guide" />} />
      <ExamQuest member={member} />
    </>
  );
}
