import React from "react";
import { siteIdentity } from "@/data/n-ie-lab";

export default function Hero() {
  return (
    <section className="rounded-2xl bg-green-50 p-6 md:p-8 shadow-sm">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
        {siteIdentity.name}
      </h1>
      <p className="mt-3 text-gray-600">
        見やすさと親しみやすさを大切に、淡いグリーン基調で設計しました。
      </p>
    </section>
  );
}
