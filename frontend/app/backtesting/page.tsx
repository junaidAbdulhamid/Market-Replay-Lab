import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Backtesting · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Backtesting"><WorkspaceApp initialWorkspace="Backtesting" /></AppShell>;
}
