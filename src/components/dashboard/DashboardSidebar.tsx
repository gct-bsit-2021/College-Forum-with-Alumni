"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Home,
  User,
  Briefcase,
  Users,
  FileText,
  BarChart3,
  Calendar,
  MessageCircle,
  Settings,
  HelpCircle,
  BookOpen,
  Target,
  Bell,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface SidebarProps {
  className?: string;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  description?: string;
  badge?: string;
  disabled?: boolean;
}

const mainNavItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
    description: "Overview of your career progress",
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
    description: "Manage your professional profile",
  },
  {
    title: "Applications",
    href: "/applications",
    icon: Briefcase,
    description: "Track your job applications",
    badge: "3",
  },
  {
    title: "Connections",
    href: "/dashboard/connections",
    icon: Users,
    description: "Manage your professional network",
  },
  {
    title: "CV Builder",
    href: "/cv-builder",
    icon: FileText,
    description: "Create and manage your resume",
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    description: "View your career insights",
  },
];

const toolsNavItems: NavItem[] = [
  {
    title: "Events",
    href: "/events",
    icon: Calendar,
    description: "Career events and workshops",
  },
  {
    title: "Forums",
    href: "/forums",
    icon: MessageCircle,
    description: "Community discussions",
  },
  {
    title: "Learning",
    href: "/learning",
    icon: BookOpen,
    description: "Skill development courses",
  },
  {
    title: "Goals",
    href: "/goals",
    icon: Target,
    description: "Set and track career goals",
  },
];

const supportNavItems: NavItem[] = [
  {
    title: "Notifications",
    href: "/notifications",
    icon: Bell,
    description: "Your alerts and updates",
    badge: "5",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Account preferences",
  },
  {
    title: "Help",
    href: "/help",
    icon: HelpCircle,
    description: "Get support and documentation",
  },
];

export default function DashboardSidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={cn("pb-12 min-h-screen border-r bg-white", className)}>
      <div className="space-y-4 py-4">
        {/* Sidebar Header */}
        <div className="px-3 py-2">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">CS</span>
                </div>
                <span className="text-lg font-semibold">Career Hub</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="ml-auto"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        <div className="flex-1 px-3 overflow-y-auto">
          {/* Main Navigation */}
          <div className="space-y-2">
            <div className="px-3 py-2">
              {!isCollapsed && (
                <h2 className="mb-2 px-4 text-xs font-semibold tracking-tight text-gray-500 uppercase">
                  Main
                </h2>
              )}
              <div className="space-y-1">
                {mainNavItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={pathname === item.href ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start",
                        pathname === item.href &&
                          "bg-blue-100 text-blue-700 hover:bg-blue-200",
                        isCollapsed && "px-2"
                      )}
                      disabled={item.disabled}
                    >
                      <item.icon
                        className={cn("w-4 h-4", !isCollapsed && "mr-2")}
                      />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 text-left">{item.title}</span>
                          {item.badge && (
                            <span className="ml-auto bg-blue-600 text-white text-xs rounded-full px-2 py-1">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tools Section */}
            <div className="px-3 py-2">
              {!isCollapsed && (
                <h2 className="mb-2 px-4 text-xs font-semibold tracking-tight text-gray-500 uppercase">
                  Tools
                </h2>
              )}
              <div className="space-y-1">
                {toolsNavItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={pathname === item.href ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start",
                        pathname === item.href &&
                          "bg-blue-100 text-blue-700 hover:bg-blue-200",
                        isCollapsed && "px-2"
                      )}
                      disabled={item.disabled}
                    >
                      <item.icon
                        className={cn("w-4 h-4", !isCollapsed && "mr-2")}
                      />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 text-left">{item.title}</span>
                          {item.badge && (
                            <span className="ml-auto bg-green-600 text-white text-xs rounded-full px-2 py-1">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>

            {/* Support Section */}
            <div className="px-3 py-2">
              {!isCollapsed && (
                <h2 className="mb-2 px-4 text-xs font-semibold tracking-tight text-gray-500 uppercase">
                  Support
                </h2>
              )}
              <div className="space-y-1">
                {supportNavItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={pathname === item.href ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start",
                        pathname === item.href &&
                          "bg-blue-100 text-blue-700 hover:bg-blue-200",
                        isCollapsed && "px-2"
                      )}
                      disabled={item.disabled}
                    >
                      <item.icon
                        className={cn("w-4 h-4", !isCollapsed && "mr-2")}
                      />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 text-left">{item.title}</span>
                          {item.badge && (
                            <span className="ml-auto bg-red-600 text-white text-xs rounded-full px-2 py-1">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
