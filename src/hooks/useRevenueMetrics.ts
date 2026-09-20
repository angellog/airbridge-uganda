import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type TimeRange = "7d" | "30d" | "90d" | "all";

export interface RevenueMetrics {
  totalQuoted: number;
  totalWon: number;
  totalFinal: number;
  totalSold: number;
  leadsByStatus: Record<string, number>;
  leadsByType: Record<string, number>;
  leadsBySource: Record<string, number>;
  conversionRate: number;
  monthlyRevenue: { month: string; quoted: number; won: number; sold: number }[];
  funnelData: { stage: string; count: number }[];
}

function getDateFilter(range: TimeRange): string | null {
  if (range === "all") return null;
  const now = new Date();
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const from = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  return from.toISOString();
}

export const useRevenueMetrics = (range: TimeRange = "30d") => {
  return useQuery({
    queryKey: ["revenue-metrics", range],
    queryFn: async (): Promise<RevenueMetrics> => {
      const dateFrom = getDateFilter(range);

      const [quotes, inquiries, aiLeads, offers] = await Promise.all([
        supabase.from("quote_requests").select("status, quoted_price, final_price, currency, created_at").gte("created_at", dateFrom || "1970-01-01"),
        supabase.from("agent_inquiries").select("status, quoted_price, created_at").gte("created_at", dateFrom || "1970-01-01"),
        supabase.from("ai_consultant_leads").select("status, quoted_price, created_at").gte("created_at", dateFrom || "1970-01-01"),
        supabase.from("package_offers").select("status, sold_price, total_price, created_at").gte("created_at", dateFrom || "1970-01-01"),
      ]);

      const allLeads = [
        ...(quotes.data || []).map((q) => ({
          type: "quote_request",
          status: q.status || "new",
          quoted_price: q.quoted_price,
          final_price: q.final_price,
          sold_price: null as number | null,
          created_at: q.created_at || "",
        })),
        ...(inquiries.data || []).map((i) => ({
          type: "agent_inquiry",
          status: i.status || "new",
          quoted_price: i.quoted_price,
          final_price: null as number | null,
          sold_price: null as number | null,
          created_at: i.created_at || "",
        })),
        ...(aiLeads.data || []).map((a) => ({
          type: "ai_consultant_lead",
          status: a.status || "new",
          quoted_price: a.quoted_price,
          final_price: null as number | null,
          sold_price: null as number | null,
          created_at: a.created_at || "",
        })),
        ...(offers.data || []).map((o) => ({
          type: "package_offer",
          status: o.status || "pending",
          quoted_price: null as number | null,
          final_price: null as number | null,
          sold_price: o.sold_price,
          created_at: o.created_at || "",
        })),
      ];

      const totalQuoted = allLeads.reduce((sum, l) => sum + (l.quoted_price || 0), 0);
      const totalWon = allLeads.filter((l) => l.status === "won").reduce((sum, l) => sum + (l.final_price || l.quoted_price || 0), 0);
      const totalFinal = allLeads.reduce((sum, l) => sum + (l.final_price || 0), 0);
      const totalSold = allLeads.filter((l) => l.status === "sold").reduce((sum, l) => sum + (l.sold_price || 0), 0);

      const leadsByStatus: Record<string, number> = {};
      const leadsByType: Record<string, number> = {};
      const leadsBySource: Record<string, number> = { web: 0, ai: 0, directory: 0, marketplace: 0 };

      for (const l of allLeads) {
        leadsByStatus[l.status] = (leadsByStatus[l.status] || 0) + 1;
        leadsByType[l.type] = (leadsByType[l.type] || 0) + 1;
      }

      leadsBySource.web = leadsByType.quote_request || 0;
      leadsBySource.ai = leadsByType.ai_consultant_lead || 0;
      leadsBySource.directory = leadsByType.agent_inquiry || 0;
      leadsBySource.marketplace = leadsByType.package_offer || 0;

      const wonCount = leadsByStatus["won"] || 0;
      const totalLeads = allLeads.length;
      const conversionRate = totalLeads > 0 ? (wonCount / totalLeads) * 100 : 0;

      const monthMap: Record<string, { quoted: number; won: number; sold: number }> = {};
      for (const l of allLeads) {
        const d = new Date(l.created_at);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        if (!monthMap[key]) monthMap[key] = { quoted: 0, won: 0, sold: 0 };
        if (l.quoted_price) monthMap[key].quoted += l.quoted_price;
        if (l.status === "won" && (l.final_price || l.quoted_price))
          monthMap[key].won += l.final_price || l.quoted_price || 0;
        if (l.status === "sold" && l.sold_price) monthMap[key].sold += l.sold_price;
      }

      const monthlyRevenue = Object.entries(monthMap)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([month, vals]) => ({ month, ...vals }));

      const stageOrder = ["new", "contacted", "quoted", "won", "lost", "pending", "approved", "rejected", "sold"];
      const funnelData = stageOrder
        .filter((s) => leadsByStatus[s] > 0)
        .map((stage) => ({ stage, count: leadsByStatus[stage] }));

      return {
        totalQuoted,
        totalWon,
        totalFinal,
        totalSold,
        leadsByStatus,
        leadsByType,
        leadsBySource,
        conversionRate,
        monthlyRevenue,
        funnelData,
      };
    },
    staleTime: 1000 * 60,
  });
};
