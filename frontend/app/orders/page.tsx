import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Orders · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Orders"><WorkspaceApp initialWorkspace="Orders" /></AppShell>;
}
