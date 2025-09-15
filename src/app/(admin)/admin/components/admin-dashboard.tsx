"use client";

import * as React from "react";
import {
  Activity,
  AlertCircle,
  Users,
  MessageSquare,
  MoreVertical,
  Search,
  Filter,
} from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { toast } from "sonner";

export function AdminDashboard() {
  // const [activeTab, setActiveTab] = React.useState("overview");
  const [progress, setProgress] = React.useState(13);
  const [pendingRequests, setPendingRequests] =
    React.useState(pendingRequestsData);

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  const removeFromUI = (id: string) => {
    const newPendingRequests = pendingRequests.filter(
      (request) => request.id !== id
    );
    setPendingRequests(newPendingRequests);
  };

  const approveRequest = (id: string) => {
    removeFromUI(id);
    toast.success("Request approved successfully");
  };

  const deleteRequest = (id: string) => {
    removeFromUI(id);
    toast.info("Request deleted successfully");
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-yellow-50 flex flex-wrap items-start justify-start gap-4 lg:grid w-full lg:grid-cols-5 h-24">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-primaryColor data-[state=active]:text-black hover:bg-yellow-100 transition-all"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="pending"
            className="data-[state=active]:bg-primaryColor data-[state=active]:text-black hover:bg-yellow-100 transition-all"
          >
            Pending Requests
          </TabsTrigger>
          <TabsTrigger
            value="blocked"
            className="data-[state=active]:bg-primaryColor data-[state=active]:text-black hover:bg-yellow-100 transition-all"
          >
            Blocked Accounts
          </TabsTrigger>
          <TabsTrigger
            value="forum"
            className="data-[state=active]:bg-primaryColor data-[state=active]:text-black hover:bg-yellow-100 transition-all"
          >
            Forum Posts
          </TabsTrigger>
          <TabsTrigger
            value="reported"
            className="data-[state=active]:bg-primaryColor data-[state=active]:text-black hover:bg-yellow-100 transition-all"
          >
            Reported Content
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="transition-all hover:scale-105 hover:bg-yellow-100 bg-yellow-50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    {stat.icon}
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <Progress value={progress} className="mt-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      {stat.change}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">
              Pending Requests
            </h2>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-yellow-50 p-2 rounded-lg">
                <Filter className="h-4 w-4" />
                <select
                  className="bg-transparent outline-none"
                  title="Filter requests"
                >
                  <option>All Requests</option>
                  <option>Alumni</option>
                  <option>Students</option>
                </select>
              </div>
              <Input
                placeholder="Search requests..."
                className="w-[200px]"
                // @ts-expect-error - Not an issue
                icon={<Search className="h-4 w-4" />}
              />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Export to CSV</DropdownMenuItem>
                  <DropdownMenuItem>Bulk approve</DropdownMenuItem>
                  <DropdownMenuItem>Bulk reject</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="rounded-lg border bg-yellow-50/50">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingRequests.map((request, index) => (
                  <motion.tr
                    key={request.id}
                    className="group transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <TableCell>{request.id}</TableCell>
                    <TableCell>
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <div className="flex items-center gap-2 cursor-pointer">
                            <Avatar className="h-8 w-8">
                              <AvatarImage
                                src={`https://avatar.vercel.sh/${request.id}`}
                              />
                              <AvatarFallback>{request.name[0]}</AvatarFallback>
                            </Avatar>
                            {request.name}
                          </div>
                        </HoverCardTrigger>
                        <HoverCardContent className="w-80">
                          <div className="flex justify-between space-x-4">
                            <Avatar className="h-12 w-12">
                              <AvatarImage
                                src={`https://avatar.vercel.sh/${request.id}`}
                              />
                              <AvatarFallback>{request.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="space-y-1">
                              <h4 className="text-sm font-semibold">
                                {request.name}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Joined on {new Date().toLocaleDateString()}
                              </p>
                              <div className="flex items-center pt-2">
                                <span className="text-xs text-muted-foreground">
                                  Department: Computer Science
                                </span>
                              </div>
                            </div>
                          </div>
                        </HoverCardContent>
                      </HoverCard>
                    </TableCell>
                    <TableCell>{request.email}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="bg-yellow-100 transition-colors"
                      >
                        {request.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="default"
                          className="bg-primaryColor hover:bg-primaryHover transition-colors"
                          onClick={() => approveRequest(request.id)}
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="hover:bg-red-600 transition-colors"
                          onClick={() => deleteRequest(request.id)}
                        >
                          Reject
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="blocked" className="space-y-4">
          <div className="bg-yellow-50 p-8 rounded-lg text-center animate-in">
            <h3 className="text-xl font-semibold mb-2">Blocked Accounts</h3>
            <p className="text-muted-foreground">
              Currently no blocked accounts.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="forum" className="space-y-4">
          <div className="bg-yellow-50 p-8 rounded-lg text-center animate-in">
            <h3 className="text-xl font-semibold mb-2">Forum Posts</h3>
            <p className="text-muted-foreground">
              Forum management coming soon.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="reported" className="space-y-4">
          <div className="bg-yellow-50 p-8 rounded-lg text-center animate-in">
            <h3 className="text-xl font-semibold mb-2">Reported Content</h3>
            <p className="text-muted-foreground">
              No reported content to review.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const stats = [
  {
    title: "Total Users",
    value: "2,350",
    icon: <Users className="h-4 w-4 text-muted-foreground" />,
    change: "+180 from last month",
  },
  {
    title: "Pending Requests",
    value: "24",
    icon: <Activity className="h-4 w-4 text-muted-foreground" />,
    change: "+3 since yesterday",
  },
  {
    title: "Forum Posts",
    value: "573",
    icon: <MessageSquare className="h-4 w-4 text-muted-foreground" />,
    change: "+201 from last month",
  },
  {
    title: "Reported Content",
    value: "12",
    icon: <AlertCircle className="h-4 w-4 text-muted-foreground" />,
    change: "+4 since yesterday",
  },
];

const pendingRequestsData = [
  {
    id: "ALM001",
    name: "Ahmed Khan",
    email: "ahmed.khan@gmail.com",
    status: "Pending",
  },
  {
    id: "ALM002",
    name: "Fatima Ali",
    email: "fatima.ali@gmail.com",
    status: "Pending",
  },
  {
    id: "ALM003",
    name: "Muhammed Rehman",
    email: "mohammed.rahman@gmail.com",
    status: "Pending",
  },
  {
    id: "ALM004",
    name: "Aisha",
    email: "aisha.begum@gmail.com",
    status: "Pending",
  },
  {
    id: "ALM005",
    name: "Zainab Malik",
    email: "zainab.malik@gmail.com",
    status: "Pending",
  },
];
