"use client";

import { useState } from "react";
import { Crown, GraduationCap, User, Trash2, Shield } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User as UserType } from "./user-management";
import { updateUserRole, deleteUser } from "@/actions/admin";
import { toast } from "sonner";

interface UserActionsProps {
  user: UserType;
  isOpen: boolean;
  onClose: () => void;
  onUserUpdate: () => void;
}

export function UserActions({
  user,
  isOpen,
  onClose,
  onUserUpdate,
}: UserActionsProps) {
  const [selectedRole, setSelectedRole] = useState<
    "student" | "alumni" | "admin"
  >(user.role);
  const [isUpdating, setIsUpdating] = useState(false);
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

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleUpdateRole = async () => {
    if (selectedRole === user.role) {
      toast.info("No changes to save");
      return;
    }

    try {
      setIsUpdating(true);
      const result = await updateUserRole(user._id, selectedRole);

      if (result.success) {
        toast.success("User role updated successfully");
        onUserUpdate();
        onClose();
      } else {
        toast.error(result.message || "Failed to update user role");
      }
    } catch (error) {
      console.error("Error updating user role:", error);
      toast.error("An error occurred while updating the user role");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteUser = async () => {
    try {
      setIsDeleting(true);
      const result = await deleteUser(user._id);

      if (result.success) {
        toast.success("User deleted successfully");
        onUserUpdate();
        onClose();
      } else {
        toast.error(result.message || "Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("An error occurred while deleting the user");
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <>
      <Dialog open={isOpen && !showDeleteConfirm} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={`/avatars/${user._id}.jpg`} alt={user.name} />
                <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1a1d4a] text-white text-sm">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{user.name}</div>
                <div className="text-sm text-slate-600 font-normal">
                  {user.email}
                </div>
              </div>
            </DialogTitle>
            <DialogDescription>
              Update user role or manage account settings for this user.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Current Role */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Current Role
              </label>
              <div className="flex items-center space-x-2">
                {getRoleBadge(user.role)}
                <span className="text-sm text-slate-600">
                  Since {new Date(user.createdAt || "").toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Role Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Update Role
              </label>
              <Select
                value={selectedRole}
                onValueChange={(value) =>
                  setSelectedRole(value as "student" | "alumni" | "admin")
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select new role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-blue-600" />
                      <span>Student</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="alumni">
                    <div className="flex items-center space-x-2">
                      <GraduationCap className="h-4 w-4 text-green-600" />
                      <span>Alumni</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="admin">
                    <div className="flex items-center space-x-2">
                      <Crown className="h-4 w-4 text-purple-600" />
                      <span>Administrator</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              {selectedRole !== user.role && (
                <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
                  <Shield className="h-3 w-3 inline mr-1" />
                  Changing user role will affect their access permissions.
                </p>
              )}
            </div>

            {/* Danger Zone */}
            {user.role !== "admin" && (
              <div className="space-y-2 pt-4 border-t border-slate-200">
                <label className="text-sm font-medium text-red-700">
                  Danger Zone
                </label>
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete User Account
                </Button>
                <p className="text-xs text-slate-600">
                  This action cannot be undone. All user data will be
                  permanently deleted.
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleUpdateRole}
              disabled={isUpdating || selectedRole === user.role}
              className="bg-gradient-to-r from-[#24285c] to-[#1a1d4a] hover:from-[#1a1d4a] hover:to-[#24285c] text-white"
            >
              {isUpdating ? "Updating..." : "Update Role"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="text-red-700">
              Delete User Account
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{user.name}</strong>
              &apos;s account? This action cannot be undone and will permanently
              remove all user data.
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
              onClick={() => setShowDeleteConfirm(false)}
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
    </>
  );
}
