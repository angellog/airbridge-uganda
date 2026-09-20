import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DollarSign,
  Users,
  Target,
  TrendingUp,
  Package,
  Bot,
  Building2,
  ShoppingCart,
} from "lucide-react";
import { useRevenueMetrics, type TimeRange } from "@/hooks/useRevenueMetrics";
import { useLeads } from "@/hooks/useLeads";
import { KpiCard } from "./KpiCard";
import { RevenueChart } from "./RevenueChart";
import { LeadFunnelChart } from "./LeadFunnelChart";

export const AdminCommandCenter = () => {
  const [range, setRange] = useState<TimeRange>("30d");
  const metrics = useRevenueMetrics(range);
  const leads = useLeads({});

  const totalLeads = leads.data?.length || 0;
  const pendingCount =
    leads.data?.filter(
      (l) => l.status === "new" || l.status === "pending"
    ).length || 0;
  const unassignedCount =
    leads.data?.filter((l) => !l.assigned_to).length || 0;

  const sourceData = metrics.data?.leadsBySource || {};
  const maxSource = Math.max(...Object.values(sourceData), 1);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Command Center</h2>
        <Select value={range} onValueChange={(v) => setRange(v as TimeRange)}>
          <SelectTrigger className="w-[100px] h-8 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">7 days</SelectItem>
            <SelectItem value="30d">30 days</SelectItem>
            <SelectItem value="90d">90 days</SelectItem>
            <SelectItem value="all">All time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard
          title="Total Leads"
          value={totalLeads}
          icon={<Users className="h-4 w-4 text-primary" />}
        />
        <KpiCard
          title="Conversion Rate"
          value={`${metrics.data?.conversionRate.toFixed(1) || 0}%`}
          icon={<Target className="h-4 w-4 text-primary" />}
        />
        <KpiCard
          title="Revenue Quoted"
          value={`$${(metrics.data?.totalQuoted || 0).toLocaleString()}`}
          icon={<DollarSign className="h-4 w-4 text-primary" />}
        />
        <KpiCard
          title="Revenue Won"
          value={`$${(metrics.data?.totalWon || 0).toLocaleString()}`}
          icon={<TrendingUp className="h-4 w-4 text-primary" />}
        />
        <KpiCard
          title="Pending Action"
          value={pendingCount}
          icon={<Package className="h-4 w-4 text-primary" />}
        />
        <KpiCard
          title="Unassigned"
          value={unassignedCount}
          icon={<Users className="h-4 w-4 text-primary" />}
        />
        <KpiCard
          title="KG Sold"
          value={`$${(metrics.data?.totalSold || 0).toLocaleString()}`}
          icon={<ShoppingCart className="h-4 w-4 text-primary" />}
        />
        <KpiCard
          title="AI Leads"
          value={metrics.data?.leadsByType.ai_consultant_lead || 0}
          icon={<Bot className="h-4 w-4 text-primary" />}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <RevenueChart data={metrics.data?.monthlyRevenue || []} />
        <LeadFunnelChart data={metrics.data?.funnelData || []} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Lead Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { key: "web", label: "Web Quotes", icon: <Package className="h-4 w-4" /> },
                { key: "ai", label: "AI Consultant", icon: <Bot className="h-4 w-4" /> },
                { key: "directory", label: "Agent Directory", icon: <Building2 className="h-4 w-4" /> },
                { key: "marketplace", label: "KG Marketplace", icon: <ShoppingCart className="h-4 w-4" /> },
              ].map(({ key, label, icon }) => (
                <div key={key} className="flex items-center gap-3">
                  <div className="text-muted-foreground">{icon}</div>
                  <span className="text-sm flex-1">{label}</span>
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{
                          width: `${((sourceData[key] || 0) / maxSource) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs min-w-[28px] justify-center">
                    {sourceData[key] || 0}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Agent Health</CardTitle>
          </CardHeader>
          <CardContent>
            {leads.isLoading ? (
              <p className="text-sm text-muted-foreground animate-pulse">Loading...</p>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total leads in pipeline</span>
                  <span className="font-medium">{totalLeads}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Awaiting first contact</span>
                  <span className="font-medium">{pendingCount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Unassigned</span>
                  <span className="font-medium">{unassignedCount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Quoted (pending decision)</span>
                  <span className="font-medium">
                    {leads.data?.filter((l) => l.status === "quoted").length || 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Lost leads</span>
                  <span className="font-medium">
                    {leads.data?.filter((l) => l.status === "lost" || l.status === "rejected").length || 0}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
