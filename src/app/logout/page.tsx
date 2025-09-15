"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/global/AuthContext";

export default function LogoutPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  useEffect(() => {
    const logout = async () => {
      await fetch("/api/auth/logout", { method: "POST" });
      await refreshUser();
      router.push("/login");
    };
    logout();
  }, [refreshUser, router]);

  return <div className="flex items-center justify-center h-screen">Logging out...</div>;
} 