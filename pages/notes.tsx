import { FieldUpdates } from "@/components/site/FieldUpdates";
import { SiteMeta } from "@/components/site/SiteMeta";
import updates from "@/data/.catalog/updates.json";

export function getStaticProps() {
  const notes = updates.notes.map(({ id, title, publishDate, tags }) => ({ id, title, publishDate, tags }));
  return { props: { news: updates.news, notes } };
}

export default function NotesPage(props: ReturnType<typeof getStaticProps>["props"]) {
  return <>
    <SiteMeta title="トリノメ日記" path="/notes"
      description="経営工学を中心に仕事やプライベートの話題を綴るトリノメ日記と、経営工学・品質ニュースの一覧です。" />
    <main id="main-content">
      <FieldUpdates {...props} archive />
    </main>
  </>;
}
