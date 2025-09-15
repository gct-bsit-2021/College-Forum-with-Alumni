"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  Edit2,
  Trash2,
  Eye,
  Crown,
  GraduationCap,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { User as UserType } from "./user-management";
import { UserActions } from "./user-actions";
import { toast } from "sonner";
import { deleteUser } from "@/actions/admin";

interface UserTableProps {
  users: UserType[];
  loading: boolean;
  onUserSelect: (user: UserType) => void;
  onUserUpdate: () => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function UserTable({
  users,
  loading,
  onUserSelect,
  onUserUpdate,
  currentPage,
  totalPages,
  onPageChange,
}: UserTableProps) {
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
  const [isActionsModalOpen, setIsActionsModalOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Crown className="h-4 w-4 text-purple-600" />;
      case "alumni":
        return <GraduationCap className="h-4 w-4 text-green-600" />;
      case "student":
        return <User className="h-4 w-4 text-blue-600" />;
      default:
        return <User className="h-4 w-4 text-slate-600" />;
    }
  };

  const getRoleBadge = (role: string) => {
    const configs = {
      admin: {
        className: "bg-purple-50 text-purple-700 border-purple-200",
        label: "Admin",
      },
      alumni: {
        className: "bg-green-50 text-green-700 border-green-200",
        label: "Alumni",
      },
      student: {
        className: "bg-blue-50 text-blue-700 border-blue-200",
        label: "Student",
      },
    };

    const config = configs[role as keyof typeof configs] || configs.student;

    return (
      <Badge variant="outline" className={config.className}>
        {getRoleIcon(role)}
        <span className="ml-1">{config.label}</span>
      </Badge>
    );
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleActionClick = (user: UserType, action: string) => {
    setSelectedUser(user);
    if (action === "edit") {
      setIsActionsModalOpen(true);
    } else if (action === "view") {
      onUserSelect(user);
    } else if (action === "delete") {
      setShowDeleteConfirm(true);
    }
  };

  const handleDeleteUser = async () => {
    if (!selectedUser) return;

    try {
      setIsDeleting(true);
      const result = await deleteUser(selectedUser._id);

      if (result.success) {
        toast.success("User deleted successfully");
        onUserUpdate();
        setShowDeleteConfirm(false);
        setSelectedUser(null);
      } else {
        toast.error(result.message || "Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("An error occurred while deleting the user");
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center space-x-4 p-4">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-[200px]" />
              <Skeleton className="h-4 w-[150px]" />
            </div>
            <Skeleton className="h-6 w-[80px]" />
            <Skeleton className="h-8 w-8" />
          </div>
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-12">
        <User className="h-12 w-12 text-slate-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-slate-900 mb-2">
          No users found
        </h3>
        <p className="text-slate-600">
          Try adjusting your search criteria or add a new user.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user._id} className="hover:bg-slate-50">
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={`/avatars/${user._id}.jpg`}
                        alt={user.name}
                      />
                      <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1a1d4a] text-white text-sm">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-slate-900">
                        {user.name}
                      </div>
                      <div className="text-sm text-slate-600">{user.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{getRoleBadge(user.role)}</TableCell>
                <TableCell className="text-slate-600">
                  {formatDate(user.createdAt)}
                </TableCell>
                <TableCell className="text-slate-600">
                  {formatDate(user.updatedAt)}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-slate-100"
                      >
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[160px]">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => handleActionClick(user, "view")}
                        className="cursor-pointer"
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleActionClick(user, "edit")}
                        className="cursor-pointer"
                      >
                        <Edit2 className="mr-2 h-4 w-4" />
                        Edit User
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => {
                          if (user.role === "admin") {
                            toast.error("Cannot delete admin users");
                            return;
                          }
                          console.log("Clicked!");
                          handleActionClick(user, "delete");
                        }}
                        className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                        disabled={user.role === "admin"}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete User
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* User Actions Modal */}
      {selectedUser && (
        <UserActions
          user={selectedUser}
          isOpen={isActionsModalOpen}
          onClose={() => {
            setIsActionsModalOpen(false);
            setSelectedUser(null);
          }}
          onUserUpdate={onUserUpdate}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {selectedUser && (
        <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle className="text-red-700">
                Delete User Account
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to delete{" "}
                <strong>{selectedUser.name}</strong>
                &apos;s account? This action cannot be undone and will
                permanently remove all user data.
              </DialogDescription>
            </DialogHeader>

            <div className="py-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                <div className="flex items-center space-x-2 text-red-700">
                  <Trash2 className="h-4 w-4" />
                  <span className="font-medium">This will permanently:</span>
                </div>
                <ul className="mt-2 text-sm text-red-600 space-y-1">
                  <li>• Delete the user&apos;s account and profile</li>
                  <li>• Remove all associated data</li>
                  <li>• Revoke all access permissions</li>
                </ul>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setSelectedUser(null);
                }}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteUser}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete User"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
