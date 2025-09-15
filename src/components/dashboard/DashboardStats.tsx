"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  TrendingUp,
  Users,
  FileText,
  Award,
  MessageCircle,
} from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "increase" | "decrease" | "neutral";
  icon: React.ReactNode;
  description?: string;
}

const StatCard = ({
  title,
  value,
  change,
  changeType,
  icon,
  description,
}: StatCardProps) => {
  const changeColor = {
    increase: "text-green-600",
    decrease: "text-red-600",
    neutral: "text-gray-600",
  }[changeType];

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">
          {title}
        </CardTitle>
        <div className="text-gray-400">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <div className={`text-xs ${changeColor} flex items-center mt-1`}>
          <TrendingUp className="w-3 h-3 mr-1" />
          {change}
        </div>
        {description && (
          <p className="text-xs text-gray-500 mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
};

export default function DashboardStats() {
  const stats = [
    {
      title: "Profile Completion",
      value: "75%",
      change: "+12% from last month",
      changeType: "increase" as const,
      icon: <Users className="w-4 h-4" />,
      description: "Complete your profile to increase visibility",
    },
    {
      title: "Applications Sent",
      value: "8",
      change: "+3 this week",
      changeType: "increase" as const,
      icon: <FileText className="w-4 h-4" />,
      description: "Keep applying to reach your goals",
    },
    {
      title: "Network Connections",
      value: "24",
      change: "+5 new connections",
      changeType: "increase" as const,
      icon: <MessageCircle className="w-4 h-4" />,
      description: "Growing your professional network",
    },
    {
      title: "Skill Assessments",
      value: "12",
      change: "+2 completed",
      changeType: "increase" as const,
      icon: <Award className="w-4 h-4" />,
      description: "Showcase your expertise",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
}
