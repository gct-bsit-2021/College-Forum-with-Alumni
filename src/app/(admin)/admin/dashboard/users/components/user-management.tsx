"use client";

import { useState, useEffect, useCallback } from "react";
import { Users, Plus, Search, Filter, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UserTable } from "./user-table";
import { UserFilters } from "./user-filters";
import { CreateUserModal } from "./create-user-modal";
import { UserDetailsModal } from "./user-details-modal";
import { getAllUsers } from "@/actions/admin";
import { toast } from "sonner";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "student" | "alumni" | "admin";
  createdAt: string | null;
  updatedAt: string | null;
  profile?: {
    bio?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    github?: string;
    website?: string;
    skills?: string[];
    education?: {
      institution: string;
      degree: string;
      year: string;
    }[];
    experience?: {
      company: string;
      position: string;
      duration: string;
      description: string;
    }[];
  };
}

export interface UserFiltersType {
  role: "all" | "student" | "alumni" | "admin";
  sortBy: "name" | "email" | "createdAt" | "role";
  sortOrder: "asc" | "desc";
}

export function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<UserFiltersType>({
    role: "all",
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const usersPerPage = 10;

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const result = await getAllUsers(currentPage, usersPerPage, searchTerm);
      setUsers(result.users);
      setTotalPages(result.totalPages);
      setTotalUsers(result.totalCount);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleRefresh = () => {
    fetchUsers();
    toast.success("Users list refreshed");
  };

  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
    setIsDetailsModalOpen(true);
  };

  const handleUserUpdate = () => {
    fetchUsers(); // Refresh the list after user update
  };

  // Apply filters and sorting to users
  const filteredAndSortedUsers = users
    .filter((user) => {
      if (filters.role !== "all" && user.role !== filters.role) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      const aValue = a[filters.sortBy];
      const bValue = b[filters.sortBy];

      if (aValue === null || bValue === null) return 0;

      const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      return filters.sortOrder === "asc" ? comparison : -comparison;
    });

  const getRoleStats = () => {
    const students = users.filter((user) => user.role === "student").length;
    const alumni = users.filter((user) => user.role === "alumni").length;
    const admins = users.filter((user) => user.role === "admin").length;
    return { students, alumni, admins };
  };

  const { students, alumni, admins } = getRoleStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-[#24285c] to-[#1a1d4a] rounded-lg shadow-sm">
            <Users className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              User Management
            </h1>
            <p className="text-sm text-slate-600">
              Manage all user accounts and permissions
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={loading}
            className="shrink-0"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-gradient-to-r from-[#24285c] to-[#1a1d4a] hover:from-[#1a1d4a] hover:to-[#24285c] text-white shrink-0"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {totalUsers}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Students
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-blue-600">{students}</div>
              <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                Student
              </Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Alumni
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-green-600">{alumni}</div>
              <Badge variant="secondary" className="bg-green-50 text-green-700">
                Alumni
              </Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Admins
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-purple-600">{admins}</div>
              <Badge
                variant="secondary"
                className="bg-purple-50 text-purple-700"
              >
                Admin
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="shrink-0"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
          {showFilters && (
            <UserFilters filters={filters} onFiltersChange={setFilters} />
          )}
        </CardHeader>
        <CardContent>
          <UserTable
            users={filteredAndSortedUsers}
            loading={loading}
            onUserSelect={handleUserSelect}
            onUserUpdate={handleUserUpdate}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </CardContent>
      </Card>

      {/* Modals */}
      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onUserCreated={handleUserUpdate}
      />

      {selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          isOpen={isDetailsModalOpen}
          onClose={() => {
            setIsDetailsModalOpen(false);
            setSelectedUser(null);
          }}
          onUserUpdate={handleUserUpdate}
        />
      )}
    </div>
  );
}
