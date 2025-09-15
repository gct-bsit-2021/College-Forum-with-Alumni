"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Briefcase,
  ArrowRight,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface Activity {
  id: string;
  type: "application" | "interview" | "networking" | "skill";
  title: string;
  description: string;
  timestamp: string;
  status: "completed" | "pending" | "upcoming";
  priority?: "high" | "medium" | "low";
}

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "interview" | "networking" | "workshop" | "deadline";
  participants?: number;
}

const ActivityItem = ({ activity }: { activity: Activity }) => {
  const getIcon = () => {
    switch (activity.type) {
      case "application":
        return <Briefcase className="w-4 h-4" />;
      case "interview":
        return <Users className="w-4 h-4" />;
      case "networking":
        return <Users className="w-4 h-4" />;
      case "skill":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = () => {
    switch (activity.status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-medium text-gray-900 truncate">
            {activity.title}
          </h4>
          <Badge variant="secondary" className={`text-xs ${getStatusColor()}`}>
            {activity.status}
          </Badge>
        </div>
        <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
        <p className="text-xs text-gray-500">{activity.timestamp}</p>
      </div>
    </div>
  );
};

const EventItem = ({ event }: { event: Event }) => {
  const getTypeColor = () => {
    switch (event.type) {
      case "interview":
        return "border-l-red-500 bg-red-50";
      case "networking":
        return "border-l-blue-500 bg-blue-50";
      case "workshop":
        return "border-l-green-500 bg-green-50";
      case "deadline":
        return "border-l-orange-500 bg-orange-50";
      default:
        return "border-l-gray-500 bg-gray-50";
    }
  };

  return (
    <div className={`border-l-4 p-3 rounded-r-lg ${getTypeColor()}`}>
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-medium text-gray-900">{event.title}</h4>
        <Badge variant="outline" className="text-xs">
          {event.type}
        </Badge>
      </div>
      <div className="space-y-1">
        <div className="flex items-center text-xs text-gray-600">
          <Calendar className="w-3 h-3 mr-1" />
          {event.date}
        </div>
        <div className="flex items-center text-xs text-gray-600">
          <Clock className="w-3 h-3 mr-1" />
          {event.time}
        </div>
        <div className="flex items-center text-xs text-gray-600">
          <MapPin className="w-3 h-3 mr-1" />
          {event.location}
        </div>
        {event.participants && (
          <div className="flex items-center text-xs text-gray-600">
            <Users className="w-3 h-3 mr-1" />
            {event.participants} participants
          </div>
        )}
      </div>
    </div>
  );
};

export default function ActivityFeed() {
  const recentActivities: Activity[] = [
    {
      id: "1",
      type: "application",
      title: "Applied to Software Engineer at TechCorp",
      description: "Submitted application with updated resume and cover letter",
      timestamp: "2 hours ago",
      status: "completed",
    },
    {
      id: "2",
      type: "interview",
      title: "Interview scheduled with StartupXYZ",
      description: "Technical interview for Full Stack Developer position",
      timestamp: "1 day ago",
      status: "upcoming",
    },
    {
      id: "3",
      type: "networking",
      title: "Connected with Sarah Johnson",
      description: "Alumni from Computer Science program, now at Google",
      timestamp: "2 days ago",
      status: "completed",
    },
    {
      id: "4",
      type: "skill",
      title: "Completed React Advanced Course",
      description: "Earned certificate in advanced React development",
      timestamp: "3 days ago",
      status: "completed",
    },
  ];

  const upcomingEvents: Event[] = [
    {
      id: "1",
      title: "Technical Interview - TechCorp",
      date: "Tomorrow",
      time: "2:00 PM",
      location: "Online - Zoom",
      type: "interview",
    },
    {
      id: "2",
      title: "Career Fair - University Campus",
      date: "Dec 20, 2024",
      time: "10:00 AM",
      location: "Student Center",
      type: "networking",
      participants: 150,
    },
    {
      id: "3",
      title: "Resume Workshop",
      date: "Dec 22, 2024",
      time: "3:00 PM",
      location: "Room 301",
      type: "workshop",
      participants: 25,
    },
    {
      id: "4",
      title: "Application Deadline - Meta",
      date: "Dec 25, 2024",
      time: "11:59 PM",
      location: "Online Application",
      type: "deadline",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
              <CardDescription>
                Your latest career development activities
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-1">
            {recentActivities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Upcoming Events</CardTitle>
              <CardDescription>Important dates and deadlines</CardDescription>
            </div>
            <Button variant="ghost" size="sm">
              View Calendar
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <EventItem key={event.id} event={event} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
