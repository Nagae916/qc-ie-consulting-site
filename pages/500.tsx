import Link from "next/link";
import { SiteMeta } from "@/components/site/SiteMeta";

export default function ServerErrorPage() {
  return (
    <>
      <SiteMeta title="サーバーエラー" path="/500" noIndex />
      <main className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="text-2xl font-bold">ページを表示できませんでした</h1>
        <p className="my-5">時間をおいて、もう一度お試しください。</p>
        <Link href="/" className="underline">トップへ戻る</Link>
      </main>
    </>
  );
}
