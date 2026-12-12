import { getRiskSource } from "../../src/data/risk";
import { RiskReport } from "./report";
export default async function Page() {
  return <RiskReport data={await getRiskSource().getRisk("paper-main")} />;
}
