"use client";

import { use } from "react";
import type { ReplaySession } from "../../src/data/replay";
import { ReplayBreadcrumb, ReplayPanels } from "../(overview)/replay-markup";
import { OverviewShell } from "../(overview)/overview";

function useReplay(replay: Promise<ReplaySession>) {
  return use(replay);
}

export function ReplayReport({ replay }: { replay: Promise<ReplaySession> }) {
  const data = useReplay(replay);
  return <OverviewShell page="replay" breadcrumb={<ReplayBreadcrumb data={data} />} panels={<ReplayPanels data={data} />} />;
}
