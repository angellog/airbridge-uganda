import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { LeadType } from "./useLeads";

export interface LeadNote {
  id: string;
  lead_id: string;
  lead_type: string;
  note: string;
  author_id: string | null;
  created_at: string;
}

export interface StatusHistoryEntry {
  id: string;
  lead_id: string;
  lead_type: string;
  old_status: string | null;
  new_status: string;
  changed_by: string | null;
  created_at: string;
}

export const useLeadDetail = (leadId: string | null, leadType: LeadType | null) => {
  const enabled = !!leadId && !!leadType;

  const notes = useQuery({
    queryKey: ["lead-notes", leadId, leadType],
    queryFn: async (): Promise<LeadNote[]> => {
      const { data, error } = await supabase
        .from("lead_notes")
        .select("*")
        .eq("lead_id", leadId!)
        .eq("lead_type", leadType!)
        .order("created_at", { ascending: true });

      if (error) throw error;
      return data || [];
    },
    enabled,
  });

  const history = useQuery({
    queryKey: ["lead-status-history", leadId, leadType],
    queryFn: async (): Promise<StatusHistoryEntry[]> => {
      const { data, error } = await supabase
        .from("lead_status_history")
        .select("*")
        .eq("lead_id", leadId!)
        .eq("lead_type", leadType!)
        .order("created_at", { ascending: true });

      if (error) throw error;
      return data || [];
    },
    enabled,
  });

  return { notes, history };
};
