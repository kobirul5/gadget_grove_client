"use client";

import Link from "next/link";
import { Boxes, FolderTree, Layers, Search, Tag } from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import DashboardStatCard from "@/components/admin/DashboardStatCard";
import {
  getAdminProductsSnapshot,
  getEmptyAdminProductsSnapshot,
  subscribeToAdminProducts,
} from "@/components/admin/adminProductsStore";
import { getProductBySlug } from "@/components/home/data";
import {
  formatPrice,
  getEmptyOrdersSnapshot,
  getOrdersSnapshot,
  subscribeToOrders,
} from "@/components/orders/orders";
import { productCategories } from "@/components/products/catalog";

function getPriceValue(price: string) {
  return Number(price.replace(/[^\d]/g, "")) || 0;
}

export default function AdminCategoriesPage() {
  const { products } = useSyncExternalStore(
    subscribeToAdminProducts,
    getAdminProductsSnapshot,
    getEmptyAdminProductsSnapshot,
  );
  const orders = useSyncExternalStore(
    subscribeToOrders,
    getOrdersSnapshot,
    getEmptyOrdersSnapshot,
  );
  const [search, setSearch] = useState("");

  const categoryRows = useMemo(() => {
    const orderStats = new Map<string, { itemsSold: number; revenue: number }>();

    orders.forEach((order) => {
      order.items.forEach((item) => {
        const categoryName =
          getProductBySlug(item.productSlug)?.category ?? "Other";
        const current = orderStats.get(categoryName) ?? {
          itemsSold: 0,
          revenue: 0,
        };
        current.itemsSold += item.quantity;
        current.revenue += item.lineTotal;
        orderStats.set(categoryName, current);
      });
    });

    const catalogNames = new Set<string>([
      ...productCategories.map((item) => item.label),
      ...products.map((item) => item.product.category),
    ]);

    return Array.from(catalogNames)
      .map((name) => {
        const family = productCategories.find((item) => item.label === name);
        const subcategories = family ? family.columns.flat() : [];
        const matchingProducts = products.filter((item) => {
          if (item.product.category.toLowerCase() === name.toLowerCase()) {
            return true;
          }
          if (!family) return false;
          const haystack = [
            item.product.name,
            item.product.category,
            ...Object.values(item.product.attributes ?? {}),
          ]
            .join(" ")
            .toLowerCase();
          return family.matchTerms.some((term) => haystack.includes(term));
        });

        const totalUnits = matchingProducts.reduce(
          (sum, item) => sum + item.stock,
          0,
        );
        const stockValue = matchingProducts.reduce(
          (sum, item) => sum + getPriceValue(item.product.price) * item.stock,
          0,
        );
        const sales = orderStats.get(name) ?? { itemsSold: 0, revenue: 0 };

        return {
          name,
          isFamily: Boolean(family),
          subcategoryCount: subcategories.length,
          filterCount: family?.filters.length ?? 0,
          productCount: matchingProducts.length,
          totalUnits,
          stockValue,
          itemsSold: sales.itemsSold,
          revenue: sales.revenue,
          href: family
            ? `/products?${new URLSearchParams({ category: family.label, parent: family.label }).toString()}`
            : `/products?${new URLSearchParams({ category: name }).toString()}`,
        };
      })
      .sort((first, second) => second.productCount - first.productCount);
  }, [orders, products]);

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return categoryRows;
    return categoryRows.filter((row) =>
      row.name.toLowerCase().includes(query),
    );
  }, [categoryRows, search]);

  const totalSubcategories = productCategories.reduce(
    (sum, category) => sum + category.columns.flat().length,
    0,
  );
  const categoriesWithProducts = categoryRows.filter(
    (row) => row.productCount > 0,
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">
          Categories
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Storefront category families and sample catalog coverage in this
          browser.
        </p>
      </div>

      <section
        aria-label="Category summary"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <DashboardStatCard
          hint="Navigation families and product groups"
          icon={FolderTree}
          label="Total categories"
          value={String(categoryRows.length)}
        />
        <DashboardStatCard
          hint="Subcategory entries in navigation"
          icon={Layers}
          label="Subcategories"
          value={String(totalSubcategories)}
        />
        <DashboardStatCard
          hint="Categories with at least one sample item"
          icon={Tag}
          label="Active categories"
          value={String(categoriesWithProducts)}
        />
        <DashboardStatCard
          hint="Total products in browser catalog"
          icon={Boxes}
          label="Catalog products"
          value={String(products.length)}
        />
      </section>

      <section
        aria-label="Category breakdown"
        className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm shadow-primary/5"
      >
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-text-primary">All categories</h2>
            <p className="mt-1 text-xs text-text-secondary">
              {filteredRows.length} categories · local catalog metadata
            </p>
          </div>
          <label className="relative w-full sm:max-w-xs">
            <span className="sr-only">Search categories</span>
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-secondary"
            />
            <input
              className="min-h-10 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm text-text-primary outline-none placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search category name"
              type="search"
              value={search}
            />
          </label>
        </div>

        {filteredRows.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="font-medium text-text-primary">No categories found</p>
            <p className="mt-1 text-sm text-text-secondary">
              Try a different category search.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="bg-surface-secondary text-[11px] uppercase tracking-wide text-text-secondary">
                <tr>
                  {[
                    "Category",
                    "Type",
                    "Subcategories",
                    "Products",
                    "On hand",
                    "Stock value",
                    "Order revenue",
                    "Storefront",
                  ].map((header) => (
                    <th className="px-5 py-3 font-medium" key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRows.map((row) => (
                  <tr
                    className="transition-colors hover:bg-surface-secondary/70"
                    key={row.name}
                  >
                    <td className="px-5 py-3.5 font-medium text-text-primary">
                      {row.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          row.isFamily
                            ? "bg-primary/10 text-primary"
                            : "bg-surface-secondary text-text-secondary"
                        }`}
                      >
                        {row.isFamily ? "Main family" : "Catalog tag"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-text-secondary">
                      {row.subcategoryCount}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-medium text-text-primary">
                      {row.productCount}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-text-secondary">
                      {row.totalUnits} units
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-text-primary">
                      {formatPrice(row.stockValue)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-text-secondary">
                      {formatPrice(row.revenue)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <Link
                        className="font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        href={row.href}
                      >
                        View listing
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
