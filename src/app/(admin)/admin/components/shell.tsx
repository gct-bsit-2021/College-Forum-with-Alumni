"use client";

import type * as React from "react";
import { useRouter } from "next/navigation";
import { Users, LogOut, BarChart3 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import Link from "next/link";
import { adminLogoutWithoutRedirect } from "@/actions/admin";

interface ShellProps {
  children: React.ReactNode;
}

export function Shell({ children }: ShellProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      // Use the server action to properly clear the admin session cookie
      const result = await adminLogoutWithoutRedirect();

      if (result.success) {
        toast.success("Logged out successfully");
        // Redirect to home page after successful logout
        router.push("/");
      } else {
        toast.error(result.message || "Failed to logout");
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Error during logout");
      // Fallback redirect if server action fails
      router.push("/");
    }
  };

  const handleMenuClick = (action: string) => {
    switch (action) {
      case "users":
        router.push("/admin/dashboard/users");
        break;
      case "pending":
        toast.info("Pending requests feature coming soon");
        break;
      case "blocked":
        toast.info("Blocked accounts feature coming soon");
        break;
      case "forum":
        toast.info("Forum management feature coming soon");
        break;
      case "reports":
        toast.info("Reported content feature coming soon");
        break;
      case "settings":
        toast.info("Settings feature coming soon");
        break;
      case "logout":
        handleLogout();
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-[#24285c] to-[#1a1d4a] rounded-lg shadow-sm">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <Link
                    href="/admin/dashboard"
                    className="text-xl font-bold text-slate-900"
                  >
                    Admin Dashboard
                    <p className="text-xs font-normal text-slate-500 hidden sm:block">
                      College Alumni Platform
                    </p>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side - Status and Admin Menu */}
            <div className="flex items-center space-x-4">
              {/* System Status */}
              <div className="hidden md:flex items-center space-x-2 text-sm text-slate-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>System Online</span>
              </div>

              {/* Admin Dropdown Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-10 w-10 rounded-full ring-2 ring-slate-100 hover:ring-[#24285c]/20 transition-all duration-200"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/admin-avatar.jpg" alt="Admin" />
                      <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1a1d4a] text-white text-sm font-medium">
                        AD
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-64 p-2"
                  align="end"
                  forceMount
                >
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/admin-avatar.jpg" alt="Admin" />
                          <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1a1d4a] text-white text-xs">
                            AD
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <p className="text-sm font-medium text-slate-900">
                            Administrator
                          </p>
                          <p className="text-xs text-slate-500">
                            admin@careersupport.com
                          </p>
                        </div>
                      </div>
                    </div>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator className="my-2" />

                  {/* Admin Navigation Items */}
                  <DropdownMenuItem
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-[#24285c]/5 transition-colors cursor-pointer"
                    onClick={() => handleMenuClick("users")}
                  >
                    <Users className="h-4 w-4 text-[#24285c]" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">All Users</span>
                      <span className="text-xs text-slate-500">
                        Manage user accounts
                      </span>
                    </div>
                  </DropdownMenuItem>

                  {/* <DropdownMenuItem
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-[#24285c]/5 transition-colors cursor-pointer"
                    onClick={() => handleMenuClick("pending")}
                  >
                    <Activity className="h-4 w-4 text-blue-600" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        Pending Requests
                      </span>
                      <span className="text-xs text-slate-500">
                        Review pending items
                      </span>
                    </div>
                  </DropdownMenuItem> */}

                  {/* <DropdownMenuItem
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-[#24285c]/5 transition-colors cursor-pointer"
                    onClick={() => handleMenuClick("blocked")}
                  >
                    <Shield className="h-4 w-4 text-purple-600" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        Blocked Accounts
                      </span>
                      <span className="text-xs text-slate-500">
                        Manage restrictions
                      </span>
                    </div>
                  </DropdownMenuItem> */}

                  {/* <DropdownMenuItem
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-[#24285c]/5 transition-colors cursor-pointer"
                    onClick={() => handleMenuClick("forum")}
                  >
                    <MessageSquare className="h-4 w-4 text-green-600" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Forum Posts</span>
                      <span className="text-xs text-slate-500">
                        Monitor discussions
                      </span>
                    </div>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-[#24285c]/5 transition-colors cursor-pointer"
                    onClick={() => handleMenuClick("reports")}
                  >
                    <AlertCircle className="h-4 w-4 text-orange-600" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        Reported Content
                      </span>
                      <span className="text-xs text-slate-500">
                        Handle reports
                      </span>
                    </div>
                  </DropdownMenuItem> */}

                  {/* <DropdownMenuSeparator className="my-2" /> */}

                  {/* Settings and Logout */}
                  {/* <DropdownMenuItem
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-[#24285c]/5 transition-colors cursor-pointer"
                    onClick={() => handleMenuClick("settings")}
                  >
                    <Settings className="h-4 w-4 text-slate-600" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Settings</span>
                      <span className="text-xs text-slate-500">
                        Configure system
                      </span>
                    </div>
                  </DropdownMenuItem> */}

                  <DropdownMenuItem
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                    onClick={() => handleMenuClick("logout")}
                  >
                    <LogOut className="h-4 w-4" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Logout</span>
                      <span className="text-xs text-red-500">
                        Sign out of admin
                      </span>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  );
}
