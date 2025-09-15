import type { Metadata } from "next";
import { Shell } from "../components/shell";
import { EnhancedAdminDashboard } from "../components/enhanced-admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "College Alumni platform Admin Dashboard",
};

export default function DashboardPage() {
  return (
    <Shell>
      <EnhancedAdminDashboard />
    </Shell>
  );
}
