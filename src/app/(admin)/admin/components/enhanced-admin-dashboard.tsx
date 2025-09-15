"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { getAllUsers, updateUserRole } from "@/actions/admin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Search,
  Users,
  UserPlus,
  ChevronLeft,
  ChevronRight,
  Filter,
  RefreshCw,
  Shield,
  TrendingUp,
  Calendar,
  Mail,
  MapPin,
  Globe,
  Github,
  Linkedin,
  Phone,
  Edit3,
  Eye,
  UserCheck,
  Star,
  Award,
  Target,
  BarChart3,
} from "lucide-react";
import { toast } from "sonner";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "student" | "alumni" | "admin";
  isVerified?: boolean;
  createdAt: string | null;
  updatedAt: string | null;
  profile?: {
    bio?: string;
    skills?: string[];
    location?: string;
    phoneNumber?: string;
    linkedinUrl?: string;
    githubUrl?: string;
    portfolioUrl?: string;
  };
}

interface AdminStats {
  totalUsers: number;
  verifiedUsers: number;
  adminUsers: number;
  recentSignups: number;
}

export function EnhancedAdminDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const usersPerPage = 10;

  const filterUsers = useCallback(() => {
    let filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (roleFilter !== "all") {
      filtered = filtered.filter((user) => user.role === roleFilter);
    }

    setFilteredUsers(filtered);
  }, [users, searchTerm, roleFilter]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      filterUsers();
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm, roleFilter, users, filterUsers]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getAllUsers();
      setUsers(data.users || []);
    } catch (error) {
      console.error("Error loading users:", error);
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // Calculate stats
  const stats: AdminStats = useMemo(() => {
    const totalUsers = users.length;
    const verifiedUsers = users.filter((user) => user.isVerified).length;
    const adminUsers = users.filter((user) => user.role === "admin").length;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentSignups = users.filter(
      (user) => user.createdAt && new Date(user.createdAt) > thirtyDaysAgo
    ).length;

    return { totalUsers, verifiedUsers, adminUsers, recentSignups };
  }, [users]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const currentUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  const handleRoleUpdate = async (userId: string, newRole: string) => {
    try {
      await updateUserRole(userId, newRole as "student" | "alumni" | "admin");
      await loadUsers();
      toast.success("User role updated successfully");
    } catch (error) {
      console.error("Error updating role:", error);
      toast.error("Failed to update user role");
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "admin":
        return "destructive";
      case "alumni":
        return "default";
      case "student":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return Shield;
      case "alumni":
        return Award;
      case "student":
        return Target;
      default:
        return Users;
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex items-center space-x-2 text-slate-600">
          <RefreshCw className="h-5 w-5 animate-spin" />
          <span>Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200/50 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-[#24285c] to-[#1a1d4a] rounded-lg">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <span>Dashboard Overview</span>
            </h1>
            <p className="text-slate-600 mt-1">
              Monitor platform activity and manage user accounts
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={loadUsers}
              variant="outline"
              size="sm"
              className="border-slate-300 hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            {/* <Button
              variant="outline"
              size="sm"
              className="border-slate-300 hover:bg-slate-50"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button> */}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 border-0 text-white shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">
              Total Users
            </CardTitle>
            <Users className="h-4 w-4 opacity-80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs opacity-80 mt-1">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              Active platform members
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 border-0 text-white shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">
              Verified Users
            </CardTitle>
            <UserCheck className="h-4 w-4 opacity-80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.verifiedUsers}</div>
            <p className="text-xs opacity-80 mt-1">
              <Star className="h-3 w-3 inline mr-1" />
              Verified accounts
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 border-0 text-white shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">
              Admin Users
            </CardTitle>
            <Shield className="h-4 w-4 opacity-80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.adminUsers}</div>
            <p className="text-xs opacity-80 mt-1">
              <Award className="h-3 w-3 inline mr-1" />
              System administrators
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 border-0 text-white shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">
              Recent Signups
            </CardTitle>
            <UserPlus className="h-4 w-4 opacity-80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.recentSignups}</div>
            <p className="text-xs opacity-80 mt-1">
              <Calendar className="h-3 w-3 inline mr-1" />
              Last 30 days
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="bg-white shadow-lg border-0 rounded-xl">
        <CardHeader className="border-b border-slate-100 bg-slate-50/50 rounded-t-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <CardTitle className="text-xl font-semibold text-slate-900 flex items-center space-x-2">
              <Users className="h-5 w-5 text-[#24285c]" />
              <span>User Management</span>
            </CardTitle>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-64 border-slate-300 focus:border-[#24285c] focus:ring-[#24285c]/20"
                />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-32 border-slate-300">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="student">Students</SelectItem>
                  <SelectItem value="alumni">Alumni</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Users Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/50 hover:bg-slate-50/70">
                  <TableHead className="font-semibold text-slate-700">
                    User
                  </TableHead>
                  <TableHead className="font-semibold text-slate-700 hidden sm:table-cell">
                    Role
                  </TableHead>
                  {/* <TableHead className="font-semibold text-slate-700 hidden md:table-cell">
                    Status
                  </TableHead> */}
                  <TableHead className="font-semibold text-slate-700 hidden lg:table-cell">
                    Joined
                  </TableHead>
                  <TableHead className="font-semibold text-slate-700">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12">
                      <div className="flex flex-col items-center space-y-3">
                        <Users className="h-12 w-12 text-slate-300" />
                        <div>
                          <h3 className="text-lg font-medium text-slate-900">
                            No users found
                          </h3>
                          <p className="text-slate-500">
                            {searchTerm || roleFilter !== "all"
                              ? "Try adjusting your search or filter criteria"
                              : "There are no users to display"}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  currentUsers.map((user) => {
                    const RoleIcon = getRoleIcon(user.role);
                    return (
                      <TableRow
                        key={user._id}
                        className="hover:bg-slate-50/50 transition-colors duration-200 border-slate-100"
                      >
                        <TableCell className="py-4">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-10 w-10 ring-2 ring-slate-100 flex-shrink-0">
                              <AvatarImage
                                src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                              />
                              <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1a1d4a] text-white font-medium">
                                {getInitials(user.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0 flex-1">
                              <div className="font-medium text-slate-900 truncate">
                                {user.name}
                              </div>
                              <div className="text-sm text-slate-500 flex items-center space-x-1">
                                <Mail className="h-3 w-3 flex-shrink-0" />
                                <span className="truncate">{user.email}</span>
                              </div>
                              {/* Mobile role display */}
                              <div className="sm:hidden mt-1">
                                <Badge
                                  variant={getRoleBadgeVariant(user.role)}
                                  className="flex items-center space-x-1 w-fit text-xs"
                                >
                                  <RoleIcon className="h-3 w-3" />
                                  <span className="capitalize">
                                    {user.role}
                                  </span>
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge
                            variant={getRoleBadgeVariant(user.role)}
                            className="flex items-center space-x-1 w-fit"
                          >
                            <RoleIcon className="h-3 w-3" />
                            <span className="capitalize">{user.role}</span>
                          </Badge>
                        </TableCell>
                        {/* <TableCell className="hidden md:table-cell">
                          <Badge
                            variant={user.isVerified ? "default" : "secondary"}
                            className="flex items-center space-x-1 w-fit"
                          >
                            {user.isVerified ? (
                              <UserCheck className="h-3 w-3" />
                            ) : (
                              <AlertCircle className="h-3 w-3" />
                            )}
                            <span>
                              {user.isVerified ? "Verified" : "Unverified"}
                            </span>
                          </Badge>
                        </TableCell> */}
                        <TableCell className="text-slate-600 hidden lg:table-cell">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-3 w-3" />
                            <span>{formatDate(user.createdAt)}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600"
                                  onClick={() => setSelectedUser(user)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle className="flex items-center space-x-3">
                                    <Avatar className="h-10 w-10">
                                      <AvatarImage
                                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${selectedUser?.name}`}
                                      />
                                      <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1a1d4a] text-white">
                                        {selectedUser &&
                                          getInitials(selectedUser.name)}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <h3 className="text-lg font-semibold">
                                        {selectedUser?.name}
                                      </h3>
                                      <p className="text-sm text-slate-500">
                                        {selectedUser?.email}
                                      </p>
                                    </div>
                                  </DialogTitle>
                                </DialogHeader>
                                {selectedUser && (
                                  <div className="space-y-6 mt-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                      <div>
                                        <label className="text-sm font-medium text-slate-700">
                                          Role
                                        </label>
                                        <div className="mt-1">
                                          <Badge
                                            variant={getRoleBadgeVariant(
                                              selectedUser.role
                                            )}
                                          >
                                            {selectedUser.role}
                                          </Badge>
                                        </div>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium text-slate-700">
                                          Status
                                        </label>
                                        <div className="mt-1">
                                          <Badge
                                            variant={
                                              selectedUser.isVerified
                                                ? "default"
                                                : "secondary"
                                            }
                                          >
                                            {selectedUser.isVerified
                                              ? "Verified"
                                              : "Unverified"}
                                          </Badge>
                                        </div>
                                      </div>
                                    </div>

                                    {selectedUser.profile && (
                                      <div className="space-y-4">
                                        <Separator />
                                        <h4 className="font-medium text-slate-900">
                                          Profile Information
                                        </h4>

                                        {selectedUser.profile.bio && (
                                          <div>
                                            <label className="text-sm font-medium text-slate-700">
                                              Bio
                                            </label>
                                            <p className="mt-1 text-sm text-slate-600">
                                              {selectedUser.profile.bio}
                                            </p>
                                          </div>
                                        )}

                                        {selectedUser.profile.location && (
                                          <div className="flex items-center space-x-2 text-sm text-slate-600">
                                            <MapPin className="h-4 w-4 flex-shrink-0" />
                                            <span>
                                              {selectedUser.profile.location}
                                            </span>
                                          </div>
                                        )}

                                        {selectedUser.profile.phoneNumber && (
                                          <div className="flex items-center space-x-2 text-sm text-slate-600">
                                            <Phone className="h-4 w-4 flex-shrink-0" />
                                            <span>
                                              {selectedUser.profile.phoneNumber}
                                            </span>
                                          </div>
                                        )}

                                        <div className="flex flex-wrap gap-2">
                                          {selectedUser.profile.linkedinUrl && (
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              asChild
                                            >
                                              <a
                                                href={
                                                  selectedUser.profile
                                                    .linkedinUrl
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                              >
                                                <Linkedin className="h-4 w-4 mr-2" />
                                                LinkedIn
                                              </a>
                                            </Button>
                                          )}
                                          {selectedUser.profile.githubUrl && (
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              asChild
                                            >
                                              <a
                                                href={
                                                  selectedUser.profile.githubUrl
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                              >
                                                <Github className="h-4 w-4 mr-2" />
                                                GitHub
                                              </a>
                                            </Button>
                                          )}
                                          {selectedUser.profile
                                            .portfolioUrl && (
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              asChild
                                            >
                                              <a
                                                href={
                                                  selectedUser.profile
                                                    .portfolioUrl
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                              >
                                                <Globe className="h-4 w-4 mr-2" />
                                                Portfolio
                                              </a>
                                            </Button>
                                          )}
                                        </div>

                                        {selectedUser.profile.skills &&
                                          selectedUser.profile.skills.length >
                                            0 && (
                                            <div>
                                              <label className="text-sm font-medium text-slate-700">
                                                Skills
                                              </label>
                                              <div className="mt-2 flex flex-wrap gap-1">
                                                {selectedUser.profile.skills.map(
                                                  (skill, index) => (
                                                    <Badge
                                                      key={index}
                                                      variant="secondary"
                                                      className="text-xs"
                                                    >
                                                      {skill}
                                                    </Badge>
                                                  )
                                                )}
                                              </div>
                                            </div>
                                          )}
                                      </div>
                                    )}

                                    <Separator />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                      <div>
                                        <label className="font-medium text-slate-700">
                                          Joined
                                        </label>
                                        <p className="text-slate-600">
                                          {formatDate(selectedUser.createdAt)}
                                        </p>
                                      </div>
                                      <div>
                                        <label className="font-medium text-slate-700">
                                          Last Updated
                                        </label>
                                        <p className="text-slate-600">
                                          {formatDate(selectedUser.updatedAt)}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </DialogContent>
                            </Dialog>

                            <Select
                              value={user.role}
                              onValueChange={(newRole) =>
                                handleRoleUpdate(user._id, newRole)
                              }
                            >
                              <SelectTrigger className="h-8 w-8 sm:w-24 text-xs border-slate-300">
                                <Edit3 className="h-3 w-3 sm:mr-1" />
                                <span className="hidden sm:inline">Edit</span>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="student">Student</SelectItem>
                                <SelectItem value="alumni">Alumni</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/30">
              <div className="text-sm text-slate-600">
                Showing {(currentPage - 1) * usersPerPage + 1} to{" "}
                {Math.min(currentPage * usersPerPage, filteredUsers.length)} of{" "}
                {filteredUsers.length} users
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="border-slate-300"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <span className="text-sm text-slate-600 px-3">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="border-slate-300"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
