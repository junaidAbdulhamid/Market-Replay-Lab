import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Optimization · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Optimization"><WorkspaceApp initialWorkspace="Optimization" /></AppShell>;
}
