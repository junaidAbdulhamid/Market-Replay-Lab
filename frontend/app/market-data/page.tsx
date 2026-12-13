import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Market Data · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Market Data"><WorkspaceApp initialWorkspace="Market Data" /></AppShell>;
}
