import { AppShell } from "../components/app-shell";
import { ResearchEvidence } from "../components/research-evidence";

export const metadata = { title: "ML Research · Market Replay Lab" };

export default function Page() {
  return <AppShell title="ML Research"><ResearchEvidence mode="ml-research" /></AppShell>;
}
