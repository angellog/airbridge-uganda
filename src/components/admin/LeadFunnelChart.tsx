import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RevenueMetrics } from "@/hooks/useRevenueMetrics";

interface LeadFunnelChartProps {
  data: RevenueMetrics["funnelData"];
}

const stageColors: Record<string, string> = {
  new: "hsl(220 70% 55%)",
  contacted: "hsl(200 70% 50%)",
  quoted: "hsl(45 90% 50%)",
  won: "hsl(142 70% 45%)",
  lost: "hsl(0 70% 50%)",
  pending: "hsl(220 15% 50%)",
  approved: "hsl(142 70% 45%)",
  rejected: "hsl(0 70% 50%)",
  sold: "hsl(35 90% 50%)",
};

export const LeadFunnelChart = ({ data }: LeadFunnelChartProps) => {
  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Lead Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No lead data yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Lead Funnel</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis
              type="category"
              dataKey="stage"
              tick={{ fontSize: 11 }}
              width={80}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]}>
              {data.map((entry) => (
                <Cell
                  key={entry.stage}
                  fill={stageColors[entry.stage] || "hsl(var(--primary))"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
