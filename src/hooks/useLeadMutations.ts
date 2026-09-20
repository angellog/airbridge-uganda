import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { LeadType, LeadStatus } from "./useLeads";

type TableName = "quote_requests" | "agent_inquiries" | "ai_consultant_leads" | "package_offers";

const leadTypeToTable: Record<LeadType, TableName> = {
  quote_request: "quote_requests",
  agent_inquiry: "agent_inquiries",
  ai_consultant_lead: "ai_consultant_leads",
  package_offer: "package_offers",
};

const validTransitions: Record<string, LeadStatus[]> = {
  new: ["contacted"],
  contacted: ["quoted", "lost"],
  quoted: ["won", "lost"],
  pending: ["approved", "rejected"],
  approved: ["sold"],
  won: [],
  lost: [],
  rejected: [],
  sold: [],
};

export function getNextStatuses(current: LeadStatus): LeadStatus[] {
  return validTransitions[current] || [];
}

export const useLeadMutations = () => {
  const qc = useQueryClient();

  const updateStatus = useMutation({
    mutationFn: async ({
      leadId,
      leadType,
      newStatus,
    }: {
      leadId: string;
      leadType: LeadType;
      newStatus: LeadStatus;
    }) => {
      const table = leadTypeToTable[leadType];
      const { error } = await supabase
        .from(table)
        .update({ status: newStatus })
        .eq("id", leadId);
      if (error) throw error;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["leads"] });
      qc.invalidateQueries({ queryKey: ["lead-status-history", vars.leadId, vars.leadType] });
      qc.invalidateQueries({ queryKey: ["revenue-metrics"] });
      toast.success("Status updated");
    },
    onError: (err) => toast.error(err.message),
  });

  const assignLead = useMutation({
    mutationFn: async ({
      leadId,
      leadType,
      assignedTo,
    }: {
      leadId: string;
      leadType: LeadType;
      assignedTo: string | null;
    }) => {
      const table = leadTypeToTable[leadType];
      const { error } = await supabase
        .from(table)
        .update({ assigned_to: assignedTo })
        .eq("id", leadId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leads"] });
      toast.success("Lead assigned");
    },
    onError: (err) => toast.error(err.message),
  });

  const addNote = useMutation({
    mutationFn: async ({
      leadId,
      leadType,
      note,
    }: {
      leadId: string;
      leadType: LeadType;
      note: string;
    }) => {
      const { error } = await supabase.from("lead_notes").insert({
        lead_id: leadId,
        lead_type: leadType,
        note,
      });
      if (error) throw error;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["lead-notes", vars.leadId, vars.leadType] });
      toast.success("Note added");
    },
    onError: (err) => toast.error(err.message),
  });

  const setPrice = useMutation({
    mutationFn: async ({
      leadId,
      leadType,
      quotedPrice,
      finalPrice,
      soldPrice,
    }: {
      leadId: string;
      leadType: LeadType;
      quotedPrice?: number | null;
      finalPrice?: number | null;
      soldPrice?: number | null;
    }) => {
      const table = leadTypeToTable[leadType];
      const update: Record<string, unknown> = {};
      if (quotedPrice !== undefined) update.quoted_price = quotedPrice;
      if (finalPrice !== undefined) update.final_price = finalPrice;
      if (soldPrice !== undefined) update.sold_price = soldPrice;
      const { error } = await supabase
        .from(table)
        .update(update)
        .eq("id", leadId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leads"] });
      qc.invalidateQueries({ queryKey: ["revenue-metrics"] });
      toast.success("Price updated");
    },
    onError: (err) => toast.error(err.message),
  });

  return { updateStatus, assignLead, addNote, setPrice };
};
