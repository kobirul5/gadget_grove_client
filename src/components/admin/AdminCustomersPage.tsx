"use client";

import Link from "next/link";
import {
  MapPin,
  Repeat,
  Search,
  ShoppingBag,
  UsersRound,
} from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import DashboardStatCard from "@/components/admin/DashboardStatCard";
import {
  formatPrice,
  getEmptyOrdersSnapshot,
  getOrdersSnapshot,
  subscribeToOrders,
} from "@/components/orders/orders";

type CustomerSummary = {
  key: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  orderCount: number;
  totalSpent: number;
  lastOrderId: string;
  lastOrderAt: string;
};

export default function AdminCustomersPage() {
  const orders = useSyncExternalStore(
    subscribeToOrders,
    getOrdersSnapshot,
    getEmptyOrdersSnapshot,
  );
  const [search, setSearch] = useState("");

  const customers = useMemo(() => {
    const byCustomer = new Map<string, CustomerSummary>();

    orders.forEach((order) => {
      const key = (
        order.customer.phone ||
        order.customer.email ||
        order.customer.fullName
      )
        .trim()
        .toLowerCase();

      const existing = byCustomer.get(key);
      if (!existing) {
        byCustomer.set(key, {
          key,
          fullName: order.customer.fullName,
          phone: order.customer.phone,
          email: order.customer.email,
          city: order.customer.city,
          address: order.customer.address,
          orderCount: 1,
          totalSpent: order.subtotal,
          lastOrderId: order.id,
          lastOrderAt: order.createdAt,
        });
        return;
      }

      existing.orderCount += 1;
      existing.totalSpent += order.subtotal;
      if (
        new Date(order.createdAt).getTime() >
        new Date(existing.lastOrderAt).getTime()
      ) {
        existing.lastOrderId = order.id;
        existing.lastOrderAt = order.createdAt;
        existing.fullName = order.customer.fullName;
        existing.city = order.customer.city;
        existing.address = order.customer.address;
      }
    });

    return Array.from(byCustomer.values()).sort(
      (first, second) => second.totalSpent - first.totalSpent,
    );
  }, [orders]);

  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return customers;

    return customers.filter((customer) =>
      [
        customer.fullName,
        customer.phone,
        customer.email,
        customer.city,
        customer.address,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [customers, search]);

  const repeatCustomers = customers.filter(
    (customer) => customer.orderCount > 1,
  ).length;
  const uniqueCities = new Set(
    customers.map((customer) => customer.city.trim().toLowerCase()).filter(Boolean),
  ).size;
  const totalOrdersCount = orders.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">
          Customers
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Customer delivery profiles derived from checkout orders saved in this
          browser.
        </p>
      </div>

      <section
        aria-label="Customer summary"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <DashboardStatCard
          hint="Unique phone numbers or emails"
          icon={UsersRound}
          label="Customers"
          value={customers.length.toLocaleString("en-BD")}
        />
        <DashboardStatCard
          hint="Customers with 2+ saved orders"
          icon={Repeat}
          label="Repeat buyers"
          value={repeatCustomers.toLocaleString("en-BD")}
        />
        <DashboardStatCard
          hint="Distinct delivery cities or areas"
          icon={MapPin}
          label="Cities reached"
          value={uniqueCities.toLocaleString("en-BD")}
        />
        <DashboardStatCard
          hint="Total checkout orders placed"
          icon={ShoppingBag}
          label="Total orders"
          value={totalOrdersCount.toLocaleString("en-BD")}
        />
      </section>

      <section
        aria-label="Customer directory"
        className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm shadow-primary/5"
      >
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-text-primary">
              Customer directory
            </h2>
            <p className="mt-1 text-xs text-text-secondary">
              {filteredCustomers.length}{" "}
              {filteredCustomers.length === 1 ? "customer" : "customers"}
            </p>
          </div>
          <label className="relative w-full sm:max-w-xs">
            <span className="sr-only">Search customers</span>
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-secondary"
            />
            <input
              className="min-h-10 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm text-text-primary outline-none placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, phone, email or city"
              type="search"
              value={search}
            />
          </label>
        </div>

        {customers.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="font-medium text-text-primary">No customers yet</p>
            <p className="mt-2 text-sm text-text-secondary">
              Customers will appear here after an order is placed at checkout.
            </p>
            <Link
              className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              href="/products"
            >
              Browse the product catalog
            </Link>
          </div>
        ) : filteredCustomers.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-text-secondary">
            No customers match “{search}”.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="bg-surface-secondary text-[11px] uppercase tracking-wide text-text-secondary">
                <tr>
                  {[
                    "Customer",
                    "Contact",
                    "City / Area",
                    "Orders",
                    "Total spent",
                    "Last order",
                    "Action",
                  ].map((header) => (
                    <th className="px-5 py-3 font-medium" key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredCustomers.map((customer) => (
                  <tr
                    className="transition-colors hover:bg-surface-secondary/70"
                    key={customer.key}
                  >
                    <td className="px-5 py-4">
                      <span className="block font-medium text-text-primary">
                        {customer.fullName}
                      </span>
                      <span className="mt-0.5 block max-w-56 truncate text-xs text-text-secondary">
                        {customer.address}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="block text-text-primary">
                        {customer.phone}
                      </span>
                      {customer.email ? (
                        <span className="mt-0.5 block text-xs text-text-secondary">
                          {customer.email}
                        </span>
                      ) : null}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-text-secondary">
                      {customer.city}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-text-primary">
                      {customer.orderCount}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-text-primary">
                      {formatPrice(customer.totalSpent)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-text-secondary">
                      {new Date(customer.lastOrderAt).toLocaleDateString(
                        "en-BD",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <Link
                        className="font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        href={`/order-confirmation?orderId=${encodeURIComponent(customer.lastOrderId)}`}
                      >
                        Latest order
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
