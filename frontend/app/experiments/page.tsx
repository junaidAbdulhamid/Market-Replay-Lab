import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Experiments · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Experiments"><WorkspaceApp initialWorkspace="Experiments" /></AppShell>;
}
