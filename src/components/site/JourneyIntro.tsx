import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./JourneyIntro.module.css";

const story = [
  "この世界は、設計・工場・物流・経営・データ……無数の「しくみ」が歯車のように噛み合って動いている。",
  "むずかしそうに見える専門用語も、ひとつずつ紐解いて「鳥の目」でつなげると、現場と経営が一枚の地図になって見えてくる。",
  "さあ、見習いのキューと、案内役のアイと一緒に、ものづくりの世界を旅してみよう。",
];

const attributes = ["げんば力", "ぶんせき力", "ふかん力", "こうきしん"];
const members = [
  {
    id: "kyu", name: "キュー", job: "見習い品質管理メンバー", level: 1,
    stats: [15, 12, 10, 99],
    skills: [
      ["そぼくなギモン", "現場の「なんで？」をまっすぐ問いかける"],
      ["まずやってみる", "専門用語に戸惑いながらも一歩踏み出す"],
      ["コツコツきろく", "覚えた言葉を少しずつ自分のものにする"],
    ],
    quote: "「専門用語ばっかりで迷子になりそうだけど、仕組みがわかると楽しいキュ！一緒に地図を歩くキュ！」",
  },
  {
    id: "ai", name: "アイ", job: "トリノメの案内役", level: 99,
    stats: [92, 95, 99, 99],
    skills: [
      ["とりのめ", "現場と経営を高い視点から一気につなぐ"],
      ["うごく図解", "複雑な数式や理屈を直感的なイメージに変える"],
      ["2視点かいせつ", "現場目線・経営目線の両方から本質を解きほぐす"],
    ],
    quote: "「品質管理って、つながりが見えた瞬間にぐっと面白くなるピヨ。気になる場所から覗いてみよう！」",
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
        {story.map((sentence, i) => <i key={sentence} data-current={line === i} />)}
      </div>
      <div className={styles.lines}>
        {story.map((sentence, i) => (
          <p key={sentence} data-current={line === i}>
            {sentence}<span aria-hidden="true" className={styles.cursor}>▼</span>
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

function Party() {
  const [member, setMember] = useState<(typeof members)[number]>(members[0]);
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
            <span aria-hidden="true">▶</span> {m.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="party-status" aria-labelledby={`member-${member.id}`} className={styles.status} tabIndex={0}>
        <div className={styles.portrait}>
          <Image key={member.id} src={`/images/portraits/${member.id}.webp`} alt={member.name}
            width={member.id === "kyu" ? 502 : 505} height={580} unoptimized loading="eager" />
        </div>
        <div className={styles.name}>
          <div key={member.id} className={styles.sprite} aria-hidden="true">
            {["normal", "happy"].map(pose => (
              <Image key={pose} src={`/images/mascots/v4/${member.id}_${pose}.png`}
                alt="" width={72} height={72} unoptimized loading="eager" />
            ))}
          </div>
          <div>
            <p><strong>{member.name}</strong> <span>LV {member.level}</span></p>
            <p>{member.job}</p>
          </div>
        </div>
        <dl className={styles.stats}>
          {member.stats.map((value, i) => (
            <div key={attributes[i]}>
              <dt>{attributes[i]}</dt>
              <dd>{value}<span aria-hidden="true"><i style={{ width: value === 99 ? "100%" : value + "%" }} /></span></dd>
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
        <p className={styles.quote}><span>ひとこと</span>{member.quote}</p>
      </div>
    </section>
  );
}

export function JourneyIntro() {
  return (
    <header className={styles.intro}>
      <div className={styles.heading}>
        <h1 id="workshop-title">品質管理って面白い。</h1>
        <Link href="/about">▶ TORINOMEについて詳しく</Link>
      </div>
      <OpeningStory />
      <Party />
      <a href="#process-board" className={styles.depart}>▶ それでは、経営工学の世界を見に行こう。</a>
    </header>
  );
}
