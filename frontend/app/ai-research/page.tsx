import { OverviewShell } from "../(overview)/overview";
import { ResearchEvidence } from "../components/research-evidence";

export default function Page() {
  return <OverviewShell page="ai-research" operationalTitle="AI Research" panels={<ResearchEvidence mode="ai-research" />} />;
}
