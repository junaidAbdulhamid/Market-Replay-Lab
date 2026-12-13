import { AppShell } from "../components/app-shell";
import WorkspaceApp from "../components/workspace-app";

export const metadata = { title: "Replay · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Replay"><WorkspaceApp initialWorkspace="Replay" /></AppShell>;
}
