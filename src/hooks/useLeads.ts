import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type LeadType = "quote_request" | "agent_inquiry" | "ai_consultant_lead" | "package_offer";

export type LeadStatus =
  | "new"
  | "contacted"
  | "quoted"
  | "won"
  | "lost"
  | "pending"
  | "approved"
  | "rejected"
  | "sold";

export interface UnifiedLead {
  id: string;
  lead_type: LeadType;
  name: string;
  email: string | null;
  phone: string | null;
  status: LeadStatus;
  created_at: string;
  cargo_type: string | null;
  origin: string | null;
  destination: string | null;
  message: string | null;
  quoted_price: number | null;
  final_price: number | null;
  sold_price: number | null;
  currency: string;
  assigned_to: string | null;
  agent_id: string | null;
  agent_company: string | null;
  weight_kg: number | null;
  service_type: string | null;
  flight_number: string | null;
  flight_date: string | null;
  total_packages: number | null;
  total_price: number | null;
  urgency: string | null;
  conversation_summary: string | null;
}

export interface LeadFilters {
  status?: LeadStatus | "all";
  lead_type?: LeadType | "all";
  assigned_to?: string | "all";
  search?: string;
  date_from?: string;
  date_to?: string;
}

const statusMap: Record<LeadType, LeadStatus[]> = {
  quote_request: ["new", "contacted", "quoted", "won", "lost"],
  agent_inquiry: ["new", "contacted", "quoted", "won", "lost"],
  ai_consultant_lead: ["new", "contacted", "quoted", "won", "lost"],
  package_offer: ["pending", "approved", "rejected", "sold"],
};

export { statusMap };

export const useLeads = (filters: LeadFilters = {}) => {
  return useQuery({
    queryKey: ["leads", filters],
    queryFn: async (): Promise<UnifiedLead[]> => {
      const [quotesRes, inquiriesRes, aiLeadsRes, offersRes] = await Promise.all([
        supabase
          .from("quote_requests")
          .select("*, assigned_to_user:auth.users!quote_requests_assigned_to_fkey(email)")
          .order("created_at", { ascending: false }),
        supabase
          .from("agent_inquiries")
          .select("*, clearing_agents(company_name), assigned_to_user:auth.users!agent_inquiries_assigned_to_fkey(email)")
          .order("created_at", { ascending: false }),
        supabase
          .from("ai_consultant_leads")
          .select("*, assigned_to_user:auth.users!ai_consultant_leads_assigned_to_fkey(email)")
          .order("created_at", { ascending: false }),
        supabase
          .from("package_offers")
          .select("*, assigned_to_user:auth.users!package_offers_assigned_to_fkey(email)")
          .order("created_at", { ascending: false }),
      ]);

      const leads: UnifiedLead[] = [];

      if (quotesRes.data) {
        for (const q of quotesRes.data) {
          leads.push({
            id: q.id,
            lead_type: "quote_request",
            name: q.name,
            email: q.email,
            phone: q.phone,
            status: (q.status as LeadStatus) || "new",
            created_at: q.created_at || "",
            cargo_type: q.cargo_type,
            origin: q.origin,
            destination: q.destination,
            message: q.message,
            quoted_price: q.quoted_price,
            final_price: q.final_price,
            sold_price: null,
            currency: q.currency || "USD",
            assigned_to: q.assigned_to,
            agent_id: null,
            agent_company: null,
            weight_kg: q.weight_kg,
            service_type: q.service_type,
            flight_number: null,
            flight_date: null,
            total_packages: null,
            total_price: null,
            urgency: null,
            conversation_summary: null,
          });
        }
      }

      if (inquiriesRes.data) {
        for (const i of inquiriesRes.data) {
          const agentData = i.clearing_agents as unknown as { company_name: string } | null;
          leads.push({
            id: i.id,
            lead_type: "agent_inquiry",
            name: i.name,
            email: i.email,
            phone: i.phone,
            status: (i.status as LeadStatus) || "new",
            created_at: i.created_at || "",
            cargo_type: i.cargo_type,
            origin: i.origin,
            destination: i.destination,
            message: i.message,
            quoted_price: i.quoted_price,
            final_price: null,
            sold_price: null,
            currency: "USD",
            assigned_to: i.assigned_to,
            agent_id: i.agent_id,
            agent_company: agentData?.company_name || null,
            weight_kg: i.weight_kg,
            service_type: null,
            flight_number: null,
            flight_date: null,
            total_packages: null,
            total_price: null,
            urgency: null,
            conversation_summary: null,
          });
        }
      }

      if (aiLeadsRes.data) {
        for (const a of aiLeadsRes.data) {
          leads.push({
            id: a.id,
            lead_type: "ai_consultant_lead",
            name: a.name,
            email: a.email,
            phone: a.phone,
            status: (a.status as LeadStatus) || "new",
            created_at: a.created_at || "",
            cargo_type: a.cargo_type,
            origin: null,
            destination: null,
            message: a.conversation_summary,
            quoted_price: a.quoted_price,
            final_price: null,
            sold_price: null,
            currency: "USD",
            assigned_to: a.assigned_to,
            agent_id: null,
            agent_company: null,
            weight_kg: null,
            service_type: null,
            flight_number: null,
            flight_date: null,
            total_packages: null,
            total_price: null,
            urgency: a.urgency,
            conversation_summary: a.conversation_summary,
          });
        }
      }

      if (offersRes.data) {
        for (const o of offersRes.data) {
          leads.push({
            id: o.id,
            lead_type: "package_offer",
            name: o.name,
            email: o.email,
            phone: o.phone,
            status: (o.status as LeadStatus) || "pending",
            created_at: o.created_at || "",
            cargo_type: null,
            origin: null,
            destination: null,
            message: null,
            quoted_price: null,
            final_price: null,
            sold_price: o.sold_price,
            currency: "USD",
            assigned_to: o.assigned_to,
            agent_id: null,
            agent_company: null,
            weight_kg: null,
            service_type: null,
            flight_number: o.flight_number,
            flight_date: o.flight_date,
            total_packages: o.total_packages,
            total_price: o.total_price,
            urgency: null,
            conversation_summary: null,
          });
        }
      }

      let filtered = leads;

      if (filters.lead_type && filters.lead_type !== "all") {
        filtered = filtered.filter((l) => l.lead_type === filters.lead_type);
      }

      if (filters.status && filters.status !== "all") {
        filtered = filtered.filter((l) => l.status === filters.status);
      }

      if (filters.assigned_to && filters.assigned_to !== "all") {
        filtered = filtered.filter((l) => l.assigned_to === filters.assigned_to);
      }

      if (filters.search) {
        const s = filters.search.toLowerCase();
        filtered = filtered.filter(
          (l) =>
            l.name.toLowerCase().includes(s) ||
            l.email?.toLowerCase().includes(s) ||
            l.phone?.includes(s) ||
            l.agent_company?.toLowerCase().includes(s)
        );
      }

      if (filters.date_from) {
        filtered = filtered.filter((l) => l.created_at >= filters.date_from!);
      }
      if (filters.date_to) {
        filtered = filtered.filter((l) => l.created_at <= filters.date_to! + "T23:59:59");
      }

      return filtered;
    },
    staleTime: 1000 * 30,
  });
};
