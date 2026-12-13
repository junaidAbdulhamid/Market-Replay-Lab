import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Strategy Studio · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Strategy Studio"><WorkspaceApp initialWorkspace="Strategy Studio" /></AppShell>;
}
