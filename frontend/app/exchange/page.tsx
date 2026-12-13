import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Exchange · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Exchange"><WorkspaceApp initialWorkspace="Exchange" /></AppShell>;
}
