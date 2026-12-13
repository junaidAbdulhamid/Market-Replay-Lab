import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Risk Center · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Risk Center"><WorkspaceApp initialWorkspace="Risk Center" /></AppShell>;
}
