"use client";

import { useEffect, useState } from "react";
import { verifyAdminSession } from "@/actions/admin";
import PasswordDialog from "./components/admin-password-validation";

function AuthGuard({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check admin session on mount
  useEffect(() => {
    const checkAdminSession = async () => {
      try {
        const session = await verifyAdminSession();
        if (session.isValid) {
          setIsLoggedIn(true);
          setDialogOpen(false);
        } else {
          setIsLoggedIn(false);
          setDialogOpen(true);
        }
      } catch (error) {
        console.error("Session check failed:", error);
        setIsLoggedIn(false);
        setDialogOpen(true);
      } finally {
        setLoading(false);
      }
    };

    checkAdminSession();
  }, []);

  const handleSuccess = () => {
    setIsLoggedIn(true);
    setDialogOpen(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <PasswordDialog
        open={dialogOpen}
        setOpen={setDialogOpen}
        onSuccess={handleSuccess}
      />
    );
  }

  return <>{children}</>;
}

const AdminDashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return <AuthGuard>{children}</AuthGuard>;
};

export default AdminDashboardLayout;
