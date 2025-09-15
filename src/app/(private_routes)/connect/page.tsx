"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import {
  Search,
  Users,
  GraduationCap,
  Briefcase,
  Clock,
  MapPin,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  getAllConnectableUsers,
  sendConnectionRequest,
  cancelConnectionRequest,
} from "@/actions/connections";
import { useAuth } from "@/components/global/AuthContext";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "student" | "alumni";
  profile: {
    bio?: string;
    location?: string;
    skills?: string[];
    linkedinUrl?: string;
    githubUrl?: string;
    portfolioUrl?: string;
    phoneNumber?: string;
    experience?: Array<{
      title: string;
      company: string;
      startDate: string;
      endDate?: string;
    }>;
    education?: Array<{
      degree: string;
      institution: string;
      graduationYear: string;
    }>;
  };
  createdAt: string;
  connectionStatus?: {
    status: "pending" | "accepted" | "rejected";
    isSender: boolean;
    connectionId: string;
  } | null;
}

export default function ConnectPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const fetchUsers = useCallback(async (query: string, role: string) => {
    setLoading(true);
    try {
      const result = await getAllConnectableUsers(query, role);
      if (result.success && result.users) {
        setUsers(result.users);
      } else {
        toast.error(result.error || "Failed to fetch users");
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("An error occurred while fetching users");
    } finally {
      setLoading(false);
    }
  }, []);

  // Effect for immediate fetch when role filter changes
  useEffect(() => {
    if (currentUser) {
      fetchUsers(searchQuery, roleFilter);
    }
  }, [roleFilter, currentUser, fetchUsers, searchQuery]);

  // Effect for debounced search
  useEffect(() => {
    if (!currentUser) return;

    const timeout = setTimeout(() => {
      fetchUsers(searchQuery, roleFilter);
    }, 300);

    return () => {
      clearTimeout(timeout);
    };
  }, [searchQuery, currentUser, roleFilter, fetchUsers]);

  const handleConnectionAction = async (
    userId: string,
    action: "send" | "cancel",
    message?: string
  ) => {
    try {
      let result;
      if (action === "send") {
        result = await sendConnectionRequest(userId, message);
      } else {
        result = await cancelConnectionRequest(userId);
      }

      if (result.success) {
        toast.success(result.message);
        fetchUsers(searchQuery, roleFilter); // Refresh the list
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      console.error("Error handling connection:", error);
      toast.error("An error occurred");
    }
  };

  if (!currentUser) {
    return (
      <div className="container mx-auto px-4 py-8 mt-32 text-center">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-sm border p-8">
          <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Login Required
          </h2>
          <p className="text-gray-600 mb-4">
            Please log in to connect with other users and build your
            professional network.
          </p>
          <Button
            onClick={() => (window.location.href = "/login")}
            className="bg-[#24285c] hover:bg-[#1e2147] text-white"
          >
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 mt-24">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold text-gray-900">
          Connect with Alumni & Students
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Build your network by connecting with alumni and fellow students
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-md">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Search by name, email, or bio..."
            className="pl-10 border-gray-200 focus:border-[#24285c] focus:ring-[#24285c]/20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <Select
            onValueChange={(value) => setRoleFilter(value)}
            defaultValue="all"
          >
            <SelectTrigger className="w-[180px] border-gray-200">
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Users</SelectItem>
              <SelectItem value="student">Students</SelectItem>
              <SelectItem value="alumni">Alumni</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Users Grid */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card
              key={i}
              className="min-h-[400px] max-h-[500px] flex flex-col p-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <Skeleton className="h-16 w-16 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
              <div className="flex-1 space-y-3">
                <Skeleton className="h-20 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-20" />
                </div>
              </div>
              <Skeleton className="h-10 w-full mt-4" />
            </Card>
          ))}
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-12">
          <Users className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No users found
          </h3>
          <p className="text-gray-600">
            {searchQuery || roleFilter !== "all"
              ? "Try adjusting your search or filter criteria"
              : "No alumni or students are available for connection"}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <UserCard
              key={user._id}
              user={user}
              onConnectionAction={handleConnectionAction}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface UserCardProps {
  user: User;
  onConnectionAction: (
    userId: string,
    action: "send" | "cancel",
    message?: string
  ) => void;
}

function UserCard({ user, onConnectionAction }: UserCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleConnect = () => {
    onConnectionAction(user._id, "send", message);
    setMessage("");
    setIsDialogOpen(false);
  };

  const getConnectionButton = () => {
    const { connectionStatus } = user;

    if (!connectionStatus) {
      return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full bg-[#24285c] hover:bg-[#1e2147] text-white">
              <Users className="w-4 h-4 mr-2" />
              Connect
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Send Connection Request</DialogTitle>
              <DialogDescription>
                Send a connection request to {user.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea
                placeholder="Add a personal message (optional)..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                className="min-h-[100px]"
              />
              <div className="text-sm text-gray-500 text-right">
                {message.length}/500
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleConnect}
                  className="flex-1 bg-[#24285c] hover:bg-[#1e2147]"
                >
                  Send Request
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      );
    }

    if (connectionStatus.status === "pending") {
      if (connectionStatus.isSender) {
        return (
          <Button
            variant="outline"
            onClick={() => onConnectionAction(user._id, "cancel")}
            className="w-full border-orange-200 text-orange-600 hover:bg-orange-50"
          >
            <Clock className="w-4 h-4 mr-2" />
            Cancel Request
          </Button>
        );
      } else {
        return (
          <Button disabled className="w-full bg-blue-100 text-blue-700">
            <Clock className="w-4 h-4 mr-2" />
            Request Received
          </Button>
        );
      }
    }

    if (connectionStatus.status === "accepted") {
      return (
        <Button disabled className="w-full bg-green-100 text-green-700">
          <Users className="w-4 h-4 mr-2" />
          Connected
        </Button>
      );
    }

    return (
      <Button disabled variant="outline" className="w-full">
        Request Declined
      </Button>
    );
  };

  return (
    <Card className="group transition-all duration-200 hover:shadow-lg border border-gray-200 hover:border-[#24285c]/20 min-h-[400px] max-h-[500px] flex flex-col">
      <CardHeader className="pb-4 flex-shrink-0">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16 ring-2 ring-gray-100 group-hover:ring-[#24285c]/20 transition-all">
            <AvatarImage
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
              alt={user.name}
            />
            <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1e2147] text-white text-lg font-semibold">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-gray-900 truncate">
              {user.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              {user.role === "alumni" ? (
                <GraduationCap className="w-4 h-4 text-blue-600" />
              ) : (
                <Briefcase className="w-4 h-4 text-green-600" />
              )}
              <span className="text-sm text-gray-600 capitalize">
                {user.role}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">{user.email}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between p-4">
        {/* Main content area */}
        <div className="space-y-3 flex-1">
          {/* Bio */}
          {user.profile.bio && (
            <div>
              <p className="text-sm text-gray-600 line-clamp-3">
                {user.profile.bio}
              </p>
            </div>
          )}

          {/* Location */}
          {user.profile.location && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span>{user.profile.location}</span>
            </div>
          )}

          {/* Current Role/Education */}
          {user.profile.experience?.[0] && (
            <div className="text-sm bg-gray-50 p-3 rounded-lg">
              <p className="font-medium text-gray-900">
                {user.profile.experience[0].title}
              </p>
              <p className="text-gray-600">
                {user.profile.experience[0].company}
              </p>
            </div>
          )}

          {user.profile.education?.[0] && !user.profile.experience?.[0] && (
            <div className="text-sm bg-gray-50 p-3 rounded-lg">
              <p className="font-medium text-gray-900">
                {user.profile.education[0].degree}
              </p>
              <p className="text-gray-600">
                {user.profile.education[0].institution}
              </p>
            </div>
          )}

          {/* Skills */}
          {user.profile.skills && user.profile.skills.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Skills</p>
              <div className="flex flex-wrap gap-1">
                {user.profile.skills.slice(0, 3).map((skill, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {user.profile.skills.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{user.profile.skills.length - 3} more
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* If no additional info is available, show a placeholder */}
          {!user.profile.bio &&
            !user.profile.location &&
            !user.profile.experience?.[0] &&
            !user.profile.education?.[0] &&
            (!user.profile.skills || user.profile.skills.length === 0) && (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500 italic">
                  Limited profile information available
                </p>
              </div>
            )}
        </div>

        {/* Bottom section with social links and connection button */}
        <div className="space-y-3 mt-4 flex-shrink-0">
          {/* Social Links - Only show if at least one link exists */}
          {(user.profile.linkedinUrl ||
            user.profile.githubUrl ||
            user.profile.portfolioUrl) && (
            <div className="flex gap-2 pt-2 border-t border-gray-100">
              {user.profile.linkedinUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="p-2 h-8 w-8"
                >
                  <a
                    href={user.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </Button>
              )}
              {user.profile.githubUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="p-2 h-8 w-8"
                >
                  <a
                    href={user.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                asChild
                className="p-2 h-8 w-8"
              >
                <a href={`mailto:${user.email}`} title="Send Email">
                  <Mail className="w-4 h-4" />
                </a>
              </Button>
              {user.profile.portfolioUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="p-2 h-8 w-8"
                >
                  <a
                    href={user.profile.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Portfolio"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </Button>
              )}
            </div>
          )}

          {/* Connection Button - Always at the bottom */}
          <div>{getConnectionButton()}</div>
        </div>
      </CardContent>
    </Card>
  );
}
