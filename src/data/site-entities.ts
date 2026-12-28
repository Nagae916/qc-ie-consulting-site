import { siteIdentity } from "./n-ie-lab";
import { SOCIAL_PROFILES } from "./social";

const identity = {
  "@context": "https://schema.org",
  name: "トリノメ（TORINOME）経営工学図解ラボ",
  alternateName: ["トリノメ", "TORINOME", "トリノメ 経営工学"],
  url: siteIdentity.siteUrl,
  description: "品質管理・経営工学・統計・生産管理を図解と独自演習で学べる学習メディア。",
};

const organizationId = `${identity.url}/#organization`;

export const siteEntities = [
  {
    ...identity,
    "@type": "Organization",
    "@id": organizationId,
    sameAs: Object.values(SOCIAL_PROFILES),
    logo: `${identity.url}/images/brand/torinome_logo_master_sans_light.png`,
  },
  {
    ...identity,
    "@type": "WebSite",
    "@id": `${identity.url}/#website`,
    inLanguage: "ja",
    publisher: { "@id": organizationId },
  },
];
