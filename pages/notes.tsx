import { FieldUpdates } from "@/components/site/FieldUpdates";
import { SiteMeta } from "@/components/site/SiteMeta";
import updates from "@/data/.catalog/updates.json";

export function getStaticProps() {
  return { props: updates };
}

export default function NotesPage(props: typeof updates) {
  return <>
    <SiteMeta title="サイト運営者の気づきメモ" path="/notes"
      description="品質管理・生産管理の現場で役立つ気づきメモと経営工学・品質ニュースを、関連する用語の図解とともに紹介します。" />
    <main id="main-content">
      <FieldUpdates {...props} archive />
    </main>
  </>;
}
