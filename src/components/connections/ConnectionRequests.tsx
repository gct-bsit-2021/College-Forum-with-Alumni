"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Bell, Check, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  getConnectionRequests,
  acceptConnectionRequest,
  rejectConnectionRequest,
} from "@/actions/connections";

interface ConnectionRequest {
  _id: string;
  sender: {
    _id: string;
    name: string;
    email: string;
    profile: {
      bio?: string;
      location?: string;
      skills?: string[];
    };
  };
  message: string;
  createdAt: string;
}

export default function ConnectionRequests() {
  const [requests, setRequests] = useState<ConnectionRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const result = await getConnectionRequests();
      if (result.success && result.requests) {
        setRequests(result.requests);
      } else {
        toast.error(result.error || "Failed to fetch connection requests");
      }
    } catch (error) {
      console.error("Error fetching connection requests:", error);
      toast.error("An error occurred while fetching requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleRequest = async (
    requestId: string,
    action: "accept" | "reject"
  ) => {
    try {
      const result =
        action === "accept"
          ? await acceptConnectionRequest(requestId)
          : await rejectConnectionRequest(requestId);

      if (result.success) {
        toast.success(result.message);

        // Show browser notification
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification(`Connection request ${action}ed`, {
            body: result.message,
            icon: "/favicon.ico",
          });
        }

        fetchRequests(); // Refresh the list
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      console.error("Error handling connection request:", error);
      toast.error("An error occurred");
    }
  };

  // Request notification permission on component mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Connection Requests
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[...Array(3)].map((_, i) => (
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
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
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
          <Bell className="w-5 h-5 text-[#24285c]" />
          Connection Requests
          {requests.length > 0 && (
            <Badge variant="destructive" className="ml-2">
              {requests.length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {requests.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No pending requests
            </h3>
            <p className="text-gray-600">
              You have no pending connection requests
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => (
              <div
                key={request._id}
                className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Avatar className="h-12 w-12 ring-2 ring-gray-100">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${request.sender.name}`}
                    alt={request.sender.name}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-[#24285c] to-[#1e2147] text-white">
                    {request.sender.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-gray-900">
                      {request.sender.name}
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {new Date(request.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-2">
                    {request.sender.email}
                  </p>

                  {request.message && (
                    <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mb-3">
                      <p className="text-sm text-blue-800 italic">
                        &ldquo;{request.message}&rdquo;
                      </p>
                    </div>
                  )}

                  {request.sender.profile.bio && (
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {request.sender.profile.bio}
                    </p>
                  )}

                  {request.sender.profile.location && (
                    <p className="text-xs text-gray-500">
                      📍 {request.sender.profile.location}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleRequest(request._id, "accept")}
                    className="bg-green-600 hover:bg-green-700 text-white min-w-[80px]"
                  >
                    <Check className="w-4 h-4 mr-1" />
                    Accept
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleRequest(request._id, "reject")}
                    className="border-red-200 text-red-600 hover:bg-red-50 min-w-[80px]"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Decline
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
