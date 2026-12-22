import type { ReactNode } from "react";
import Link from "next/link";
import s from "./BasicPractice.module.css";

export type Exercise = {
  field: string;
  tags: string[];
  terms: {label: string; href: string | null}[];
};

export default function BasicPractice({title, exercise, children}: {
  title: string; exercise: Exercise; children: ReactNode;
}) {
  const [topic, detail] = title.split("｜");
  const index = "/guides/engineer/basic-practice";
  return <main id="main-content" className={s.page}>
    <nav aria-label="パンくず">
      <Link href="/roadmaps/pe-ie">資格ロードマップ</Link>
      {exercise.terms.length > 0 && <Link href={index + "#" + exercise.field}>{exercise.field}</Link>}
      <span aria-current="page">{topic}</span>
    </nav>
    <header>
      <div>{exercise.tags.map(t => <span key={t}>{t}</span>)}</div>
      <h1>{topic}<small>{detail}</small></h1>
    </header>
    {children}
    {exercise.terms.length > 0 && <footer>
      <h2>関連キーワード</h2>
      <ul>{exercise.terms.map(({label, href}) => <li key={label}>
        {href ? <Link href={href}>{label}</Link> : label}
      </li>)}</ul>
      <Link href={index}>基礎演習一覧へ戻る</Link>
    </footer>}
  </main>;
}
