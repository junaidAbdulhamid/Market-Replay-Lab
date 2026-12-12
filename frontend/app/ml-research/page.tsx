import { OverviewShell } from "../(overview)/overview";
import { ResearchEvidence } from "../components/research-evidence";

export default function Page() {
  return <OverviewShell page="ml-research" operationalTitle="ML Research" panels={<ResearchEvidence mode="ml-research" />} />;
}
