import type { Metadata } from "next";
import AdminCategoriesPage from "@/components/admin/AdminCategoriesPage";
import AdminDashboardShell from "@/components/admin/AdminDashboardShell";

export const metadata: Metadata = {
  title: "Categories | Gadget Grove",
  description: "View Gadget Grove storefront categories and catalog coverage.",
};

export default function AdminCategoriesRoute() {
  return (
    <AdminDashboardShell>
      <AdminCategoriesPage />
    </AdminDashboardShell>
  );
}
