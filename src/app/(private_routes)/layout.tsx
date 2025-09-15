"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Footer from "@/components/global/Footer";
import { Navbar } from "@/components/global/navbar";
import { useAuth } from "@/components/global/AuthContext";

// Loading component
function AuthLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#24285c] mx-auto mb-4"></div>
        <p className="text-gray-600">Checking authentication...</p>
      </div>
    </div>
  );
}

export default function PrivateRoutesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Wait for auth context to finish loading
    if (!loading) {
      if (!user) {
        // User is not authenticated, redirect to login
        const currentPath = window.location.pathname;
        router.push(`/login?redirect=${encodeURIComponent(currentPath)}`);
      } else {
        // User is authenticated, allow access
        setIsChecking(false);
      }
    }
  }, [user, loading, router]);

  // Show loading while checking authentication
  if (loading || isChecking) {
    return <AuthLoading />;
  }

  // If user is not authenticated, return null (redirect is happening)
  if (!user) {
    return null;
  }

  // User is authenticated, render the layout
  return (
    <main className="flex flex-col min-h-screen bg-gray-100">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
