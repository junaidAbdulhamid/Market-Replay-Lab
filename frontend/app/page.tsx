import { AppShell } from "./components/app-shell";
import { ResearchActivity } from "./components/research-session";

export const metadata = { title: "Home · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Home"><ResearchActivity /></AppShell>;
}
