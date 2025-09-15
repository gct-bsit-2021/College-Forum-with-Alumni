"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, UserPlus } from "lucide-react";
import ConnectionRequests from "./ConnectionRequests";
import UserConnections from "./UserConnections";

interface ConnectionManagerProps {
  initialTab?: "requests" | "connections";
}

export default function ConnectionManager({
  initialTab = "connections",
}: ConnectionManagerProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <div className="w-full">
      <Tabs
        value={activeTab}
        onValueChange={(value) =>
          setActiveTab(value as "requests" | "connections")
        }
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="connections" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            My Connections
          </TabsTrigger>
          <TabsTrigger value="requests" className="flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            Connection Requests
          </TabsTrigger>
        </TabsList>

        <TabsContent value="connections" className="mt-0">
          <UserConnections />
        </TabsContent>

        <TabsContent value="requests" className="mt-0">
          <ConnectionRequests />
        </TabsContent>
      </Tabs>
    </div>
  );
}
