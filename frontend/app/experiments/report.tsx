"use client";

import { use } from "react";
import type { ComparisonData } from "../../src/data/experiments";
import { ExperimentsBreadcrumb, ExperimentsPanels } from "../(overview)/experiments-markup";
import { OverviewShell } from "../(overview)/overview";

function useComparison(comparison: Promise<ComparisonData>) {
  return use(comparison);
}

export function ExperimentsReport({ comparison }: { comparison: Promise<ComparisonData> }) {
  const data = useComparison(comparison);
  return (
    <OverviewShell
      page="experiments"
      breadcrumb={<ExperimentsBreadcrumb data={data} />}
      panels={<ExperimentsPanels data={data} />}
    />
  );
}
