import { useNavigate } from "react-router-dom";
import { Loader2, Shield, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUserRole } from "@/hooks/useUserRole";
import { AdminCommandCenter } from "@/components/admin/AdminCommandCenter";
import { AdminOperationsHub } from "@/components/admin/AdminOperationsHub";

const Admin = () => {
  const navigate = useNavigate();
  const { data: role, isLoading } = useUserRole();

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!role || role === "user") {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Lock className="w-12 h-12 mx-auto text-muted-foreground" />
          <h2 className="text-xl font-semibold">Access Restricted</h2>
          <p className="text-muted-foreground">You don't have permission to view this page.</p>
          <Button variant="outline" onClick={() => navigate("/")}>
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const isAdmin = role === "admin";

  return (
    <div className="min-h-screen pt-20 pb-12 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-[hsl(var(--ura-blue))] flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">
              {isAdmin ? "Admin Dashboard" : "Operations Dashboard"}
            </h1>
            <p className="text-muted-foreground">
              {isAdmin
                ? "Full command center — analytics, operations, and agent management"
                : "Manage leads, track status, and moderate agents"}
            </p>
          </div>
        </div>

        {isAdmin ? (
          <Tabs defaultValue="command" className="space-y-6">
            <TabsList>
              <TabsTrigger value="command">Command Center</TabsTrigger>
              <TabsTrigger value="operations">Operations</TabsTrigger>
            </TabsList>
            <TabsContent value="command">
              <AdminCommandCenter />
            </TabsContent>
            <TabsContent value="operations">
              <AdminOperationsHub />
            </TabsContent>
          </Tabs>
        ) : (
          <AdminOperationsHub />
        )}
      </div>
    </div>
  );
};

export default Admin;
