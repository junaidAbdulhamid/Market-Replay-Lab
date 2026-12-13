import { notFound, permanentRedirect } from "next/navigation";

/** Earlier URLs kept working as redirects to the canonical pages. */
const aliases: Record<string, string> = {
  home: "/", workbench: "/market-data", marketdata: "/market-data", strategystudio: "/strategy-studio",
  "backtesting-workbench": "/backtesting", "analytics-workbench": "/analytics", "experiments-workbench": "/experiments",
  "optimization-workbench": "/optimization", "replay-workbench": "/replay", "exchange-workbench": "/exchange",
  "orders-workbench": "/orders", "portfolio-workbench": "/portfolio", "risk-workbench": "/risk",
  papertrading: "/replay", "paper-trading": "/replay", mlresearch: "/ml-research", airesearch: "/ai-research",
  systemhealth: "/system-health", fixture: "/experiments",
};

export default async function LegacyPage({ params, searchParams }: {
  params: Promise<{ workspace: string; detail?: string[] }>; searchParams: Promise<Record<string, string | string[]>>;
}) {
  const [{ workspace, detail }, query] = await Promise.all([params, searchParams]);
  const forward = new URLSearchParams(Object.entries(query).flatMap(([key, value]) =>
    (Array.isArray(value) ? value : [value]).map(item => [key, item] as [string, string])));
  if (workspace === "experiments" && detail?.length === 1) {
    forward.set("run", detail[0]);
    permanentRedirect("/backtesting?" + forward);
  }
  if (detail?.length || !Object.hasOwn(aliases, workspace)) notFound();
  permanentRedirect(aliases[workspace] + (forward.size ? "?" + forward : ""));
}
