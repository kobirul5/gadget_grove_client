import type { Metadata } from "next";
import AdminCustomersPage from "@/components/admin/AdminCustomersPage";
import AdminDashboardShell from "@/components/admin/AdminDashboardShell";

export const metadata: Metadata = {
  title: "Customers | Gadget Grove",
  description: "View customer profiles from locally saved Gadget Grove orders.",
};

export default function AdminCustomersRoute() {
  return (
    <AdminDashboardShell>
      <AdminCustomersPage />
    </AdminDashboardShell>
  );
}
