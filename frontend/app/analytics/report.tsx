"use client";

import { use } from "react";
import type { AnalyticsData } from "../../src/data/analytics";
import { AnalyticsBreadcrumb, AnalyticsPanels } from "../(overview)/analytics-markup";
import { OverviewShell } from "../(overview)/overview";

function useAnalytics(report: Promise<AnalyticsData>) {
  return use(report);
}

export function AnalyticsReport({ report }: { report: Promise<AnalyticsData> }) {
  const data = useAnalytics(report);
  return (
    <OverviewShell
      page="analytics"
      breadcrumb={<AnalyticsBreadcrumb data={data} />}
      panels={<AnalyticsPanels data={data} />}
    />
  );
}
