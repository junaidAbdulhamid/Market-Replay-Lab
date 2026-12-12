import { getPortfolioSource } from "../../src/data/portfolio";
import { PortfolioReport } from "./report";
export default async function Page() {
  return <PortfolioReport data={await getPortfolioSource().getPortfolio("paper-main")} />;
}
