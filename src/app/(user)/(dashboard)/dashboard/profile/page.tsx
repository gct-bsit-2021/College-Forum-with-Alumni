"use client";

import { useAuth } from "@/components/global/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ProfileHeader from "@/components/profile/ProfileHeader";
import EducationSection from "@/components/profile/EducationSection";
import ExperienceSection from "@/components/profile/ExperienceSection";

export default function ProfilePage() {
  const { user, loading, refreshUser } = useAuth();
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-600 mt-2">
              Manage your personal information and career details
            </p>
          </div>

          {/* Profile Header */}
          <ProfileHeader user={user} onUpdate={refreshUser} />

          {/* Education and Experience */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EducationSection
              education={user.profile?.education || []}
              onUpdate={refreshUser}
            />
            <ExperienceSection
              experience={user.profile?.experience || []}
              onUpdate={refreshUser}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
