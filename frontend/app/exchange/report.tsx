"use client";

import { use } from "react";
import type { ExchangeData } from "../../src/data/exchange";
import { ExchangeBreadcrumb, ExchangePanels } from "../(overview)/exchange-markup";
import { OverviewShell } from "../(overview)/overview";

function useExchange(exchange: Promise<ExchangeData>) {
  return use(exchange);
}

export function ExchangeReport({ exchange }: { exchange: Promise<ExchangeData> }) {
  const data = useExchange(exchange);
  return <OverviewShell page="exchange" breadcrumb={<ExchangeBreadcrumb data={data} />} panels={<ExchangePanels data={data} />} />;
}
