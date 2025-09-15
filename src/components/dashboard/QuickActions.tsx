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
  ArrowRight,
  TrendingUp,
  BookOpen,
  Users,
  FileText,
  Calendar,
  Target,
  Star,
  ExternalLink,
  Clock,
} from "lucide-react";

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
  urgent?: boolean;
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: "course" | "job" | "networking" | "skill";
  rating?: number;
  duration?: string;
  href: string;
}

export default function QuickActions() {
  const quickActions: QuickAction[] = [
    {
      id: "1",
      title: "Update Your Profile",
      description: "Complete your profile to increase visibility",
      icon: <FileText className="w-5 h-5" />,
      href: "/profile",
      color: "bg-blue-500 hover:bg-blue-600",
      urgent: true,
    },
    {
      id: "2",
      title: "Browse Job Opportunities",
      description: "Find relevant positions matching your skills",
      icon: <Target className="w-5 h-5" />,
      href: "/jobs",
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      id: "3",
      title: "Build Your Network",
      description: "Connect with alumni and industry professionals",
      icon: <Users className="w-5 h-5" />,
      href: "/network",
      color: "bg-purple-500 hover:bg-purple-600",
    },
    {
      id: "4",
      title: "Schedule Mock Interview",
      description: "Practice with experienced professionals",
      icon: <Calendar className="w-5 h-5" />,
      href: "/interviews",
      color: "bg-orange-500 hover:bg-orange-600",
    },
    {
      id: "5",
      title: "Update Your CV",
      description: "Use our CV builder to create a professional resume",
      icon: <FileText className="w-5 h-5" />,
      href: "/cv-builder",
      color: "bg-indigo-500 hover:bg-indigo-600",
    },
    {
      id: "6",
      title: "Join Study Groups",
      description: "Collaborate with peers on technical skills",
      icon: <BookOpen className="w-5 h-5" />,
      href: "/study-groups",
      color: "bg-teal-500 hover:bg-teal-600",
    },
  ];

  const recommendations: Recommendation[] = [
    {
      id: "1",
      title: "Advanced React Development",
      description: "Master React hooks, context, and performance optimization",
      type: "course",
      rating: 4.8,
      duration: "6 weeks",
      href: "/courses/react-advanced",
    },
    {
      id: "2",
      title: "Software Engineer at TechCorp",
      description: "Full-stack position with React and Node.js",
      type: "job",
      href: "/jobs/techcorp-swe",
    },
    {
      id: "3",
      title: "Tech Talk: AI in Software Development",
      description: "Join Sarah Chen, AI Engineer at Microsoft",
      type: "networking",
      href: "/events/ai-tech-talk",
    },
    {
      id: "4",
      title: "System Design Fundamentals",
      description: "Learn to design scalable distributed systems",
      type: "skill",
      rating: 4.9,
      duration: "4 weeks",
      href: "/courses/system-design",
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "course":
        return "bg-blue-100 text-blue-800";
      case "job":
        return "bg-green-100 text-green-800";
      case "networking":
        return "bg-purple-100 text-purple-800";
      case "skill":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="w-4 h-4" />;
      case "job":
        return <Target className="w-4 h-4" />;
      case "networking":
        return <Users className="w-4 h-4" />;
      case "skill":
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Quick Actions */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>
              Take these steps to advance your career
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickActions.map((action) => (
                <div key={action.id} className="relative">
                  {action.urgent && (
                    <Badge className="absolute -top-2 -right-2 bg-red-500 text-white z-10">
                      Urgent
                    </Badge>
                  )}
                  <Button
                    variant="outline"
                    className="w-full h-auto p-4 text-left hover:shadow-md transition-all duration-200"
                    asChild
                  >
                    <a href={action.href}>
                      <div className="flex items-start space-x-3">
                        <div
                          className={`p-2 rounded-lg text-white ${action.color}`}
                        >
                          {action.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 mb-1">
                            {action.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {action.description}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 mt-1" />
                      </div>
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recommended for You</CardTitle>
            <CardDescription>
              Personalized suggestions based on your profile
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="text-gray-500">
                        {getTypeIcon(rec.type)}
                      </div>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${getTypeColor(rec.type)}`}
                      >
                        {rec.type}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <a href={rec.href} title={`View ${rec.title}`}>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>
                  <h4 className="font-medium text-gray-900 mb-1">
                    {rec.title}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    {rec.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-2">
                      {rec.rating && (
                        <div className="flex items-center">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                          {rec.rating}
                        </div>
                      )}
                      {rec.duration && (
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {rec.duration}
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                      asChild
                    >
                      <a href={rec.href}>Learn More</a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button variant="ghost" className="w-full" asChild>
                <a href="/recommendations">
                  View All Recommendations
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
