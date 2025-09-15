"use client";

import { useAuth } from "@/components/global/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FileText,
  Users,
  MessageCircle,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

import Link from "next/link";

export default function DashboardPage() {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated && !isRedirecting) {
      setIsRedirecting(true);
      router.push("/login");
    }
  }, [isAuthenticated, loading, isRedirecting, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || isRedirecting) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-pulse w-8 h-8 bg-blue-200 rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-gray-600 mb-4">
            Ready to take the next step in your career journey?
          </p>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {user?.role}
            </span>
          </div>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* CV Builder */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/cv-builder">
              <CardHeader>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">CV Builder</CardTitle>
                    <CardDescription>
                      Create and customise your professional resume
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Build a professional CV with our easy-to-use templates and get
                  noticed by employers.
                </p>
                <Button className="text-black w-full bg-primaryColor hover:bg-primaryHover transition-all duration-500">
                  Build Your CV
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Link>
          </Card>

          {/* Connect with Alumni */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/connect">
              <CardHeader>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">
                      Connect with Alumni
                    </CardTitle>
                    <CardDescription>
                      Network with successful graduates
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Connect with alumni from your field and get valuable career
                  advice and mentorship.
                </p>
                <Button
                  className="w-full hover:bg-primaryColor hover:text-white transition-all duration-500"
                  variant="outline"
                >
                  Start Networking
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Link>
          </Card>

          {/* Forums */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/forums">
              <CardHeader>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <MessageCircle className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Discussion Forums</CardTitle>
                    <CardDescription>
                      Ask questions and share knowledge
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Join discussions, ask questions, and share your experiences
                  with the community.
                </p>
                <Button
                  className="w-full hover:bg-primaryColor hover:text-white transition-all duration-500"
                  variant="outline"
                >
                  Join Discussion
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Link>
          </Card>

          {/* Career Path (Coming Soon) */}
          <Card className="hover:shadow-lg transition-shadow relative">
            <Link href="/personalised-guidance">
              <CardHeader>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                    <TrendingUp className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Career Path Guide</CardTitle>
                    <CardDescription>
                      Personalised career recommendations
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              {/* <div className="absolute top-4 right-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
              Coming Soon
              </span>
              </div> */}
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Get personalised career path recommendations based on your
                  field of study and interests.
                </p>
                <Button
                  className="w-full hover:bg-primaryColor hover:text-white transition-all duration-500"
                  variant="outline"
                >
                  Get Personalised Guidance
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Link>
          </Card>
        </div>

        {/* Quick Stats */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">CV Status</p>
                  <p className="text-lg font-semibold">75% Complete</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Connections</p>
                  <p className="text-lg font-semibold">12 Alumni</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                  <MessageCircle className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Forum Posts</p>
                  <p className="text-lg font-semibold">5 Questions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div> */}
      </main>
    </div>
  );
}
