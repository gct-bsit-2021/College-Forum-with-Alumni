"use client";

import { ArrowUp, ArrowDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { UserFiltersType } from "./user-management";

interface UserFiltersProps {
  filters: UserFiltersType;
  onFiltersChange: (filters: UserFiltersType) => void;
}

export function UserFilters({ filters, onFiltersChange }: UserFiltersProps) {
  const handleFilterChange = (key: keyof UserFiltersType, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const toggleSortOrder = () => {
    onFiltersChange({
      ...filters,
      sortOrder: filters.sortOrder === "asc" ? "desc" : "asc",
    });
  };

  const getSortIcon = () => {
    if (filters.sortOrder === "asc") {
      return <ArrowUp className="h-4 w-4" />;
    } else {
      return <ArrowDown className="h-4 w-4" />;
    }
  };

  const clearFilters = () => {
    onFiltersChange({
      role: "all",
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  };

  return (
    <div className="mt-4 p-4 bg-slate-50 rounded-lg border">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Role Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Filter by Role
          </label>
          <Select
            value={filters.role}
            onValueChange={(value) => handleFilterChange("role", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="student">Students</SelectItem>
              <SelectItem value="alumni">Alumni</SelectItem>
              <SelectItem value="admin">Admins</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sort By Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Sort by</label>
          <Select
            value={filters.sortBy}
            onValueChange={(value) => handleFilterChange("sortBy", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="role">Role</SelectItem>
              <SelectItem value="createdAt">Join Date</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sort Order */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Sort Order
          </label>
          <Button
            variant="outline"
            onClick={toggleSortOrder}
            className="w-full justify-start"
          >
            {getSortIcon()}
            <span className="ml-2">
              {filters.sortOrder === "asc" ? "Ascending" : "Descending"}
            </span>
          </Button>
        </div>

        {/* Clear Filters */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Actions</label>
          <Button variant="outline" onClick={clearFilters} className="w-full">
            Clear Filters
          </Button>
        </div>
      </div>

      {/* Active Filters Summary */}
      <div className="mt-4 flex flex-wrap gap-2">
        {filters.role !== "all" && (
          <div className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md border border-blue-200">
            Role: {filters.role}
          </div>
        )}
        {filters.sortBy !== "createdAt" && (
          <div className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-md border border-green-200">
            Sort: {filters.sortBy}
          </div>
        )}
        {filters.sortOrder !== "desc" && (
          <div className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded-md border border-purple-200">
            Order: {filters.sortOrder}
          </div>
        )}
      </div>
    </div>
  );
}
