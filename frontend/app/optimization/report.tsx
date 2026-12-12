"use client";

import { use, useEffect, useState } from "react";
import { getOptimizationSource, type SearchData, type SearchProgress } from "../../src/data/optimization";
import { OptimizationBreadcrumb, OptimizationPanels } from "../(overview)/optimization-markup";
import { OverviewShell } from "../(overview)/overview";

function useOptimization(searchId: string, search: Promise<SearchData>): SearchData {
  const data = use(search);
  const [progress, setProgress] = useState<SearchProgress>(data.searchProgress);
  useEffect(() => getOptimizationSource().subscribe(searchId, setProgress), [searchId]);
  return { ...data, searchProgress: progress };
}

export function OptimizationReport({ searchId, search }: { searchId: string; search: Promise<SearchData> }) {
  const data = useOptimization(searchId, search);
  return (
    <OverviewShell
      page="optimization"
      breadcrumb={<OptimizationBreadcrumb data={data} />}
      panels={<OptimizationPanels data={data} />}
    />
  );
}
