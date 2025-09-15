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
import { Progress } from "@/components/ui/progress";
import {
  Target,
  TrendingUp,
  Calendar,
  CheckCircle,
  ArrowRight,
  Plus,
  BarChart3,
} from "lucide-react";

interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  deadline: string;
  category: "applications" | "networking" | "skills" | "interviews";
  status: "on-track" | "behind" | "completed";
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  icon: React.ReactNode;
}

const GoalCard = ({ goal }: { goal: Goal }) => {
  const progressPercentage = Math.round((goal.progress / goal.target) * 100);

  const getStatusColor = () => {
    switch (goal.status) {
      case "completed":
        return "text-green-600 bg-green-100";
      case "on-track":
        return "text-blue-600 bg-blue-100";
      case "behind":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getCategoryColor = () => {
    switch (goal.category) {
      case "applications":
        return "bg-purple-100 text-purple-800";
      case "networking":
        return "bg-blue-100 text-blue-800";
      case "skills":
        return "bg-green-100 text-green-800";
      case "interviews":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge
                variant="secondary"
                className={`text-xs ${getCategoryColor()}`}
              >
                {goal.category}
              </Badge>
              <Badge
                variant="secondary"
                className={`text-xs ${getStatusColor()}`}
              >
                {goal.status}
              </Badge>
            </div>
            <CardTitle className="text-base">{goal.title}</CardTitle>
            <CardDescription className="text-sm">
              {goal.description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium">
              {goal.progress}/{goal.target}
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center text-gray-600">
              <Calendar className="w-4 h-4 mr-1" />
              {goal.deadline}
            </div>
            <span className="font-medium text-gray-900">
              {progressPercentage}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const AchievementCard = ({ achievement }: { achievement: Achievement }) => {
  return (
    <div className="flex items-start space-x-3 p-3 rounded-lg bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200">
      <div className="flex-shrink-0 w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
        {achievement.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-medium text-gray-900">
            {achievement.title}
          </h4>
          <Badge
            variant="secondary"
            className="text-xs bg-yellow-100 text-yellow-800"
          >
            {achievement.category}
          </Badge>
        </div>
        <p className="text-sm text-gray-600 mb-1">{achievement.description}</p>
        <p className="text-xs text-gray-500">{achievement.date}</p>
      </div>
    </div>
  );
};

export default function GoalsAndAchievements() {
  const goals: Goal[] = [
    {
      id: "1",
      title: "Job Applications",
      description: "Apply to target companies for software engineering roles",
      progress: 8,
      target: 20,
      deadline: "End of Month",
      category: "applications",
      status: "on-track",
    },
    {
      id: "2",
      title: "Professional Network",
      description: "Connect with industry professionals and alumni",
      progress: 15,
      target: 25,
      deadline: "Next Week",
      category: "networking",
      status: "on-track",
    },
    {
      id: "3",
      title: "Technical Interviews",
      description: "Complete technical interview rounds",
      progress: 3,
      target: 5,
      deadline: "This Month",
      category: "interviews",
      status: "behind",
    },
    {
      id: "4",
      title: "Skill Certifications",
      description: "Earn relevant technical certifications",
      progress: 2,
      target: 3,
      deadline: "Next Month",
      category: "skills",
      status: "on-track",
    },
  ];

  const achievements: Achievement[] = [
    {
      id: "1",
      title: "Profile Optimizer",
      description: "Completed your professional profile",
      date: "2 days ago",
      category: "Profile",
      icon: <CheckCircle className="w-4 h-4" />,
    },
    {
      id: "2",
      title: "Networking Champion",
      description: "Connected with 10+ professionals",
      date: "1 week ago",
      category: "Networking",
      icon: <Target className="w-4 h-4" />,
    },
    {
      id: "3",
      title: "Interview Ready",
      description: "Completed interview preparation course",
      date: "2 weeks ago",
      category: "Skills",
      icon: <TrendingUp className="w-4 h-4" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Goals */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Career Goals</CardTitle>
                <CardDescription>
                  Track your progress towards career objectives
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Add Goal
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.map((goal) => (
                <GoalCard key={goal.id} goal={goal} />
              ))}
            </div>
            <div className="mt-6 pt-4 border-t">
              <Button variant="ghost" className="w-full">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Detailed Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <div>
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Achievements</CardTitle>
                <CardDescription>Your recent accomplishments</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
