import { analyticsRunId, getAnalyticsSource } from "../../src/data/analytics";
import { AnalyticsReport } from "./report";

export default function AnalyticsPage() {
  const report = getAnalyticsSource().getAnalytics(analyticsRunId);
  return <AnalyticsReport report={report} />;
}
