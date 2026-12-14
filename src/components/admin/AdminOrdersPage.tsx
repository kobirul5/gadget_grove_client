"use client";

import {
  CircleDollarSign,
  Download,
  PackageCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useSyncExternalStore } from "react";
import DashboardStatCard from "@/components/admin/DashboardStatCard";
import RecentOrdersTable from "@/components/admin/RecentOrdersTable";
import {
  formatPrice,
  getEmptyOrdersSnapshot,
  getOrdersSnapshot,
  subscribeToOrders,
  type Order,
} from "@/components/orders/orders";

function downloadOrdersCsv(orders: Order[]) {
  const rows = [
    ["Order ID", "Customer", "Phone", "City", "Items", "Subtotal", "Payment", "Date"],
    ...orders.map((order) => [
      order.id.slice(0, 8).toUpperCase(),
      order.customer.fullName,
      order.customer.phone,
      order.customer.city,
      String(order.items.reduce((sum, item) => sum + item.quantity, 0)),
      formatPrice(order.subtotal),
      order.paymentMethod,
      new Date(order.createdAt).toISOString(),
    ]),
  ];
  const csv = rows
    .map((row) =>
      row.map((field) => `"${field.replaceAll('"', '""')}"`).join(","),
    )
    .join("\r\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "gadget-grove-orders.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function AdminOrdersPage() {
  const orders = useSyncExternalStore(
    subscribeToOrders,
    getOrdersSnapshot,
    getEmptyOrdersSnapshot,
  );

  const totalRevenue = orders.reduce((sum, order) => sum + order.subtotal, 0);
  const totalItems = orders.reduce(
    (sum, order) =>
      sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
    0,
  );
  const averageOrderValue =
    orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-primary">
            Orders
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Review checkout orders saved in this browser.
          </p>
        </div>
        <button
          className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-lg border border-border bg-surface px-3 text-sm font-medium text-text-primary hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
          disabled={orders.length === 0}
          onClick={() => downloadOrdersCsv(orders)}
          type="button"
        >
          <Download aria-hidden="true" className="size-4" />
          Export CSV
        </button>
      </div>

      <section
        aria-label="Order summary"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <DashboardStatCard
          hint="Orders saved in this browser"
          icon={ShoppingBag}
          label="Total orders"
          value={orders.length.toLocaleString("en-BD")}
        />
        <DashboardStatCard
          hint="Sum of saved order subtotals"
          icon={CircleDollarSign}
          label="Order revenue"
          value={formatPrice(totalRevenue)}
        />
        <DashboardStatCard
          hint="Units across all saved orders"
          icon={PackageCheck}
          label="Items ordered"
          value={totalItems.toLocaleString("en-BD")}
        />
        <DashboardStatCard
          hint="Mean subtotal per placed order"
          icon={Truck}
          label="Average order"
          value={formatPrice(averageOrderValue)}
        />
      </section>

      <RecentOrdersTable orders={orders} />
    </div>
  );
}
