import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Portfolio · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Portfolio"><WorkspaceApp initialWorkspace="Portfolio" /></AppShell>;
}
