import { exchangeSelection, getExchangeSource } from "../../src/data/exchange";
import { ExchangeReport } from "./report";

export default function ExchangePage() {
  return <ExchangeReport exchange={getExchangeSource().getExchange(exchangeSelection.runId, exchangeSelection.instrument)} />;
}
