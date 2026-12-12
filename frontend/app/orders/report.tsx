"use client";

import { use } from "react";
import type { Order, OrdersCopy } from "../../src/data/orders";
import { OrdersBreadcrumb, OrdersPanels } from "../(overview)/orders-markup";
import { OverviewShell } from "../(overview)/overview";

function useOrders(orders: Promise<Order[]>) {
  return use(orders);
}

export function OrdersReport({ orders, copy }: { orders: Promise<Order[]>; copy: OrdersCopy }) {
  const data = useOrders(orders);
  return <OverviewShell page="orders" breadcrumb={<OrdersBreadcrumb copy={copy} />} panels={<OrdersPanels orders={data} copy={copy} />} />;
}
