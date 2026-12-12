import { OverviewShell } from "../(overview)/overview";
import { getAiResearchSource } from "../../src/data/aiResearch";
import { Breadcrumb, Panels } from "./panels";

export default async function AiResearchPage() {
  const source = getAiResearchSource();
  const data = await source.getSession("latency");
  return <OverviewShell page="ai-research" breadcrumb={<Breadcrumb data={data}/>} panels={<Panels data={data}/>}/>;
}
