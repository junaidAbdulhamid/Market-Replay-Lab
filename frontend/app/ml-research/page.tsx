import { OverviewShell } from "../(overview)/overview";
import { MlResearchBreadcrumb, MlResearchPanels } from "../(overview)/ml-research-markup";
import { getMlResearchSource, useMlResearchData } from "../../src/data/mlResearch";

export default async function MlResearchPage() {
  const data = await useMlResearchData(getMlResearchSource(), "xgb_signal v7");
  return <OverviewShell page="ml-research" breadcrumb={<MlResearchBreadcrumb data={data} />} panels={<MlResearchPanels data={data} />} />;
}
