import { AppShell } from "../components/app-shell";
import { AiResearch } from "../components/ai-research";

export const metadata = { title: "AI Research · Market Replay Lab" };

export default function Page() {
  return <AppShell title="AI Research"><AiResearch /></AppShell>;
}
