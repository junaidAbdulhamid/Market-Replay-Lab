import { AppShell } from "../components/app-shell";
import { ProviderConsole } from "../components/provider-console";
import { LearningPreferences } from "../components/onboarding/learning";

export const metadata = { title: "Settings · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Settings"><ProviderConsole settings={true}><LearningPreferences /></ProviderConsole></AppShell>;
}
