import type { Metadata } from "next";
import AdminDashboardShell from "@/components/admin/AdminDashboardShell";
import AdminOrdersPage from "@/components/admin/AdminOrdersPage";

export const metadata: Metadata = {
  title: "Orders | Gadget Grove",
  description: "Review and export locally saved Gadget Grove orders.",
};

export default function AdminOrdersRoute() {
  return (
    <AdminDashboardShell>
      <AdminOrdersPage />
    </AdminDashboardShell>
  );
}
