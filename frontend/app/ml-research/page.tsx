import { AppShell } from "../components/app-shell";
import { MlResearch } from "../components/ml-research";

export const metadata = { title: "ML Research · Market Replay Lab" };

export default function Page() {
  return <AppShell title="ML Research"><MlResearch /></AppShell>;
}
