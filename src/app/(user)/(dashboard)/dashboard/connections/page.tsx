"use client";

import { useAuth } from "@/components/global/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ConnectionManager from "@/components/connections/ConnectionManager";

export default function ConnectionsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">My Connections</h1>
            <p className="text-gray-600 mt-2">
              Manage your professional network and connection requests
            </p>
          </div>

          {/* Connection Manager */}
          <ConnectionManager />
        </div>
      </div>
    </div>
  );
}
