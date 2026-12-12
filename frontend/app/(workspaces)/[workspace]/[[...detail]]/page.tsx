import { notFound } from "next/navigation";
import WorkspaceApp from "../../../components/workspace-app";
import type { Workspace } from "../../../components/workspace-nav";
import { OverviewShell } from "../../../(overview)/overview";

const workspaces: Record<string, Workspace> = {
  workbench: "Market Data", marketdata: "Market Data", strategystudio: "Strategy Studio", "strategy-studio": "Strategy Studio",
  "backtesting-workbench": "Backtesting", "analytics-workbench": "Analytics", "experiments-workbench": "Experiments",
  "optimization-workbench": "Optimization", "replay-workbench": "Replay", "exchange-workbench": "Exchange",
  "orders-workbench": "Orders", "portfolio-workbench": "Portfolio", "risk-workbench": "Risk Center",
};

export default async function WorkspacePage({ params }: { params: Promise<{ workspace: string; detail?: string[] }> }) {
  const { workspace, detail } = await params;
  if (workspace === "experiments" && detail?.length === 1) return <OverviewShell page="backtesting" runId={detail[0]} />;
  if (detail?.length) notFound();
  if (["papertrading", "paper-trading", "mlresearch", "ml-research", "airesearch", "ai-research", "systemhealth", "system-health", "settings"].includes(workspace))
    return <OverviewShell placeholder />;
  if (!Object.hasOwn(workspaces, workspace)) notFound();
  return <WorkspaceApp initialWorkspace={workspaces[workspace]} />;
}
