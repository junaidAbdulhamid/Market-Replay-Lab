import { AppShell } from "../components/app-shell";
import { ProviderConsole } from "../components/provider-console";

export const metadata = { title: "System Health · Market Replay Lab" };

export default function Page() {
  return <AppShell title="System Health"><ProviderConsole settings={false} /></AppShell>;
}
