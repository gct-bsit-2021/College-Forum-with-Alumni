"use client";

import { useAuth } from "@/components/global/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DashboardNavbar } from "./dashboard-navbar";

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, loading, router]);

  console.log(user);

  if (loading) {
    return (
      <div className="flex items-center justify-center bg-gray-50">
        <div className="text-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return <>{children}</>;
}

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <DashboardNavbar />
      <div className="min-h-screen bg-gray-50">
        <AuthGuard>{children}</AuthGuard>
      </div>
    </>
  );
};

export default DashboardLayout;
