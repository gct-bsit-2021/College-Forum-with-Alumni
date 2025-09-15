"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Users, Mail, Linkedin, Github, MapPin, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getUserConnections } from "@/actions/connections";

interface Connection {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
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
        position: string;
        duration: string;
        description: string;
        startDate?: string;
        endDate?: string;
      }>;
      education?: Array<{
        institution: string;
        degree: string;
        year: string;
        graduationYear: string;
      }>;
    };
  };
  connectedAt: string;
}

export default function UserConnections() {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchConnections = async () => {
    setLoading(true);
    try {
      const result = await getUserConnections();
      if (result.success && result.connections) {
        // Filter out null values and ensure type safety
        const validConnections = result.connections.filter(
          (connection): connection is NonNullable<typeof connection> =>
            connection !== null
        ) as Connection[];
        setConnections(validConnections);
      } else {
        toast.error(result.error || "Failed to fetch connections");
      }
    } catch (error) {
      console.error("Error fetching connections:", error);
      toast.error("An error occurred while fetching connections");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            My Connections
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 border rounded-lg"
            >
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-48" />
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-8" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#24285c]" />
          My Connections
          {connections.length > 0 && (
            <Badge variant="secondary" className="ml-2">
              {connections.length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {connections.length === 0 ? (
          <div className="text-center py-12">
            <Users className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No connections yet
            </h3>
            <p className="text-gray-600 mb-4">
              Start connecting with alumni and students to build your network
            </p>
            <Button
              onClick={() => (window.location.href = "/connect")}
              className="bg-[#24285c] hover:bg-[#1e2147] text-white"
            >
              Find Connections
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {connections.map((connection) => (
              <div
                key={connection._id}
                className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors hover:border-[#24285c]/20"
              >
                <Avatar className="h-12 w-12 ring-2 ring-gray-100">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${connection.user.name}`}
                    alt={connection.user.name}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1e2147] text-white">
                    {connection.user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {connection.user.name}
                  </h4>

                  <p className="text-sm text-gray-600 mb-2">
                    {connection.user.email}
                  </p>

                  {connection.user.profile.location && (
                    <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                      <MapPin className="w-3 h-3" />
                      {connection.user.profile.location}
                    </div>
                  )}

                  {connection.user.profile.bio && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {connection.user.profile.bio}
                    </p>
                  )}

                  {connection.user.profile.skills &&
                    connection.user.profile.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {connection.user.profile.skills
                          .slice(0, 2)
                          .map((skill, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="text-xs"
                            >
                              {skill}
                            </Badge>
                          ))}
                        {connection.user.profile.skills.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{connection.user.profile.skills.length - 2}
                          </Badge>
                        )}
                      </div>
                    )}

                  <div className="flex gap-2 mb-3">
                    <Button
                      size="sm"
                      variant="outline"
                      asChild
                      className="p-2 h-8 w-8"
                    >
                      <a
                        href={`mailto:${connection.user.email}`}
                        title="Send Email"
                      >
                        <Mail className="w-3 h-3" />
                      </a>
                    </Button>
                    {connection.user.profile.linkedinUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="p-2 h-8 w-8"
                      >
                        <a
                          href={connection.user.profile.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="LinkedIn Profile"
                        >
                          <Linkedin className="w-3 h-3" />
                        </a>
                      </Button>
                    )}
                    {connection.user.profile.githubUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="p-2 h-8 w-8"
                      >
                        <a
                          href={connection.user.profile.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="GitHub Profile"
                        >
                          <Github className="w-3 h-3" />
                        </a>
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>
                      Connected on{" "}
                      {new Date(connection.connectedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
