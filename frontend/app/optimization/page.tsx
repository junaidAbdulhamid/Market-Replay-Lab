import { getOptimizationSource, optimizationSearchId } from "../../src/data/optimization";
import { OptimizationReport } from "./report";

export default function OptimizationPage() {
  const search = getOptimizationSource().getSearch(optimizationSearchId);
  return <OptimizationReport searchId={optimizationSearchId} search={search} />;
}
