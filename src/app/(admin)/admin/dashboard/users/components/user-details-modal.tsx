"use client";

import { useState } from "react";
import {
  Crown,
  GraduationCap,
  User as UserIcon,
  Mail,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Linkedin,
  Github,
  Globe,
  BookOpen,
  Briefcase,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User as UserType } from "./user-management";
import { UserActions } from "./user-actions";

// Define types for education and experience
interface Education {
  institution: string;
  degree: string;
  year: string;
}

interface Experience {
  company: string;
  position: string;
  duration: string;
  description: string;
}

interface UserDetailsModalProps {
  user: UserType;
  isOpen: boolean;
  onClose: () => void;
  onUserUpdate: () => void;
}

export function UserDetailsModal({
  user,
  isOpen,
  onClose,
  onUserUpdate,
}: UserDetailsModalProps) {
  const [isActionsModalOpen, setIsActionsModalOpen] = useState(false);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Crown className="h-4 w-4 text-purple-600" />;
      case "alumni":
        return <GraduationCap className="h-4 w-4 text-green-600" />;
      case "student":
        return <UserIcon className="h-4 w-4 text-blue-600" />;
      default:
        return <UserIcon className="h-4 w-4 text-slate-600" />;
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

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // User profile data with fallbacks for missing information
  const userProfile = {
    bio: user.profile?.bio || "No bio provided",
    phone: user.profile?.phone || "Not provided",
    location: user.profile?.location || "Not provided",
    linkedin: user.profile?.linkedin || "Not provided",
    github: user.profile?.github || "Not provided",
    website: user.profile?.website || "Not provided",
    skills: user.profile?.skills || [],
    education: user.profile?.education || [],
    experience: user.profile?.experience || [],
  };

  return (
    <>
      <Dialog open={isOpen && !isActionsModalOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={`/avatars/${user._id}.jpg`}
                    alt={user.name}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1a1d4a] text-white">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <DialogTitle className="text-xl">{user.name}</DialogTitle>
                  <DialogDescription className="text-base">
                    {user.email}
                  </DialogDescription>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getRoleBadge(user.role)}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsActionsModalOpen(true)}
                >
                  Edit User
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4 mt-4">
                {/* Basic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-slate-500" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            Email
                          </p>
                          <p className="text-sm text-slate-600">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-slate-500" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            Joined
                          </p>
                          <p className="text-sm text-slate-600">
                            {formatDate(user.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="h-4 w-4 text-slate-500" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            Last Updated
                          </p>
                          <p className="text-sm text-slate-600">
                            {formatDateTime(user.updatedAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        {getRoleIcon(user.role)}
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            Role
                          </p>
                          <p className="text-sm text-slate-600 capitalize">
                            {user.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Account Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm font-medium text-slate-700">
                          Active Account
                        </span>
                      </div>
                      <Badge
                        variant="outline"
                        className="bg-green-50 text-green-700 border-green-200"
                      >
                        Verified
                      </Badge>
                    </div>
                    <Separator className="my-3" />
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500">Login Status</p>
                        <p className="font-medium">Enabled</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Email Verified</p>
                        <p className="font-medium">Yes</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="profile" className="space-y-4 mt-4">
                {/* Bio Section */}
                {userProfile.bio && userProfile.bio !== "No bio provided" && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">About</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-700">
                        {userProfile.bio}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Contact Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-slate-500" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            Phone
                          </p>
                          <p className="text-sm text-slate-600">
                            {userProfile.phone || "Not provided"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-4 w-4 text-slate-500" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            Location
                          </p>
                          <p className="text-sm text-slate-600">
                            {userProfile.location || "Not provided"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Links */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Social Links</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Linkedin className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          LinkedIn
                        </p>
                        <p className="text-sm text-blue-600 hover:underline cursor-pointer">
                          {userProfile.linkedin || "Not provided"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Github className="h-4 w-4 text-slate-700" />
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          GitHub
                        </p>
                        <p className="text-sm text-slate-600 hover:underline cursor-pointer">
                          {userProfile.github || "Not provided"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Globe className="h-4 w-4 text-green-600" />
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          Website
                        </p>
                        <p className="text-sm text-green-600 hover:underline cursor-pointer">
                          {userProfile.website || "Not provided"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Skills */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {userProfile.skills.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {userProfile.skills.map(
                          (skill: string, index: number) => (
                            <Badge key={index} variant="secondary">
                              {skill}
                            </Badge>
                          )
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-500 italic">
                        No skills listed
                      </p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity" className="space-y-4 mt-4">
                {/* Education */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <BookOpen className="h-5 w-5" />
                      <span>Education</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {userProfile.education.length > 0 ? (
                      userProfile.education.map(
                        (edu: Education, index: number) => (
                          <div
                            key={index}
                            className="border-l-2 border-blue-200 pl-4"
                          >
                            <h4 className="font-medium text-slate-900">
                              {edu.degree || "Degree not specified"}
                            </h4>
                            <p className="text-sm text-slate-600">
                              {edu.institution || "Institution not specified"}
                            </p>
                            <p className="text-xs text-slate-500">
                              {edu.year || "Year not specified"}
                            </p>
                          </div>
                        )
                      )
                    ) : (
                      <p className="text-sm text-slate-500 italic">
                        No education information provided
                      </p>
                    )}
                  </CardContent>
                </Card>

                {/* Experience */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <Briefcase className="h-5 w-5" />
                      <span>Experience</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {userProfile.experience.length > 0 ? (
                      userProfile.experience.map(
                        (exp: Experience, index: number) => (
                          <div
                            key={index}
                            className="border-l-2 border-green-200 pl-4"
                          >
                            <h4 className="font-medium text-slate-900">
                              {exp.position || "Position not specified"}
                            </h4>
                            <p className="text-sm text-slate-600">
                              {exp.company || "Company not specified"}
                            </p>
                            <p className="text-xs text-slate-500 mb-2">
                              {exp.duration || "Duration not specified"}
                            </p>
                            {exp.description && (
                              <p className="text-sm text-slate-700">
                                {exp.description}
                              </p>
                            )}
                          </div>
                        )
                      )
                    ) : (
                      <p className="text-sm text-slate-500 italic">
                        No work experience provided
                      </p>
                    )}
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-slate-600">Profile updated</span>
                        <span className="text-slate-400">2 days ago</span>
                      </div>
                      <div className="flex items-center space-x-3 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-slate-600">Logged in</span>
                        <span className="text-slate-400">1 week ago</span>
                      </div>
                      <div className="flex items-center space-x-3 text-sm">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-slate-600">Account created</span>
                        <span className="text-slate-400">
                          {formatDate(user.createdAt)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>

      {/* User Actions Modal */}
      <UserActions
        user={user}
        isOpen={isActionsModalOpen}
        onClose={() => setIsActionsModalOpen(false)}
        onUserUpdate={onUserUpdate}
      />
    </>
  );
}
