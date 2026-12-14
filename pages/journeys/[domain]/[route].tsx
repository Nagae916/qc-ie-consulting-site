import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import { SiteMeta } from "@/components/site/SiteMeta";
import { JourneyMap } from "@/components/keyword/QuestAtlas";
import { questPath } from "@/data/keyword-journey";
import { buildStageMap, journeys } from "@/lib/journeys";

export const getStaticPaths: GetStaticPaths = () => ({ paths: journeys.map(questPath), fallback: false });
export const getStaticProps: GetStaticProps<{map: ReturnType<typeof buildStageMap>}> = ({ params }) => {
  const journey = journeys.find(q => q.domain === params?.domain && q.id === params?.route);
  return journey ? { props: { map: buildStageMap(journey) } } : { notFound: true };
};

export default function Quest({ map }: InferGetStaticPropsType<typeof getStaticProps>) {
  return <><SiteMeta title={map.title} path={questPath(map)} description={map.goal}/><JourneyMap map={map}/></>;
}
