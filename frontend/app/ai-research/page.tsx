import { AppShell } from "../components/app-shell";
import { ResearchEvidence } from "../components/research-evidence";

export const metadata = { title: "AI Research · Market Replay Lab" };

export default function Page() {
  return <AppShell title="AI Research"><ResearchEvidence mode="ai-research" /></AppShell>;
}
