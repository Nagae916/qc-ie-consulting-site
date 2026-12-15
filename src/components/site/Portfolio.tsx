import { socialChannels } from "@/data/site";
import { AtlasCorners } from "./AtlasCorners";
import s from "./Portfolio.module.css";

export function PortfolioHeader({ label, title }: { label: string; title: string }) {
  return (
    <header className={s.hero}>
      <AtlasCorners kind="plate" />
      <span>{label}</span>
      <h1>{title}</h1>
    </header>
  );
}

export function ProfileLinks() {
  return (
    <nav id="external-media" aria-label="SNS・外部メディア" className={s.profiles}>
      {socialChannels.map(({ name, href, handle }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true" style={{ maskImage: "url(/images/home/social-pixel-" + name.toLowerCase() + ".svg)" }} />
          {name} <small>@{handle}</small>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}
