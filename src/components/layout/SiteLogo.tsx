import Image from "next/image";
import { siteIdentity } from "@/data/n-ie-lab";

export function SiteLogo({ priority = false }: { priority?: boolean }) {
  return <Image src="/images/brand/torinome-sns-dot-light.webp" alt={siteIdentity.name + "（トリノメ）経営工学を俯瞰する図解ラボ"}
    width={1706} height={326} priority={priority} unoptimized className="block h-auto w-full" />;
}
