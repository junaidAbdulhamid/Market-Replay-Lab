import { comparisonRunIds, getExperimentsSource } from "../../src/data/experiments";
import { ExperimentsReport } from "./report";

export default function ExperimentsPage() {
  const comparison = getExperimentsSource().getComparison(...comparisonRunIds);
  return <ExperimentsReport comparison={comparison} />;
}
