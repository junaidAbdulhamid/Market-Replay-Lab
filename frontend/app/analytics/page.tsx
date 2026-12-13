import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Analytics · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Analytics"><WorkspaceApp initialWorkspace="Analytics" /></AppShell>;
}
