import { AppShell } from "../components/app-shell";
import { LearningCenter } from "../components/onboarding/learning";

export const metadata = { title: "Learning Center · Market Replay Lab" };

export default function Page() {
  return <AppShell title="Learning Center"><LearningCenter /></AppShell>;
}
