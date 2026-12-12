import { getOrdersSource, ordersCopy, ordersRunId } from "../../src/data/orders";
import { OrdersReport } from "./report";

export default function OrdersPage() {
  return <OrdersReport orders={getOrdersSource().getOrders(ordersRunId)} copy={ordersCopy} />;
}
