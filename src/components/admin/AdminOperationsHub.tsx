import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  XCircle,
  Star,
  Trash2,
  Loader2,
  Shield,
  Users,
  Package,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { UnifiedLead } from "@/hooks/useLeads";
import { LeadInbox } from "./LeadInbox";
import { LeadDetailDrawer } from "./LeadDetailDrawer";

interface ClearingAgent {
  id: string;
  name: string;
  company_name: string;
  phone: string;
  email: string;
  location: string;
  is_verified: boolean;
  is_featured: boolean;
  airbridge_partner: boolean;
  created_at: string;
  user_id: string | null;
}

interface PackageOffer {
  id: string;
  name: string;
  email: string;
  phone: string;
  flight_number: string;
  flight_date: string;
  total_packages: number;
  total_price: number;
  status: string;
  sold_price: number | null;
  created_at: string;
}

export const AdminOperationsHub = () => {
  const [selectedLead, setSelectedLead] = useState<UnifiedLead | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const qc = useQueryClient();

  const agents = useQuery({
    queryKey: ["admin-agents"],
    queryFn: async (): Promise<ClearingAgent[]> => {
      const { data, error } = await supabase
        .from("clearing_agents")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });

  const offers = useQuery({
    queryKey: ["admin-offers"],
    queryFn: async (): Promise<PackageOffer[]> => {
      const { data, error } = await supabase
        .from("package_offers")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });

  const handleSelectLead = (lead: UnifiedLead) => {
    setSelectedLead(lead);
    setDrawerOpen(true);
  };

  const handleAgentAction = async (agentId: string, action: string) => {
    setActionLoading(agentId + action);
    try {
      let update: Record<string, unknown> = {};
      if (action === "approve") update = { is_verified: true };
      else if (action === "unverify") update = { is_verified: false };
      else if (action === "feature") update = { is_featured: true, featured_until: new Date(Date.now() + 30 * 86400000).toISOString() };
      else if (action === "unfeature") update = { is_featured: false, featured_until: null };

      if (Object.keys(update).length > 0) {
        const { error } = await supabase
          .from("clearing_agents")
          .update(update)
          .eq("id", agentId);
        if (error) throw error;
        toast.success(`Agent ${action}d`);
        qc.invalidateQueries({ queryKey: ["admin-agents"] });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteAgent = async (agentId: string) => {
    if (!confirm("Delete this agent permanently?")) return;
    setActionLoading(agentId + "delete");
    try {
      const { error } = await supabase
        .from("clearing_agents")
        .delete()
        .eq("id", agentId);
      if (error) throw error;
      toast.success("Agent deleted");
      qc.invalidateQueries({ queryKey: ["admin-agents"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setActionLoading(null);
    }
  };

  const handleOfferAction = async (offerId: string, action: string) => {
    setActionLoading(offerId + action);
    try {
      let update: Record<string, unknown> = {};
      if (action === "approve") update = { status: "approved" };
      else if (action === "reject") update = { status: "rejected" };
      else if (action === "sold") update = { status: "sold" };

      if (Object.keys(update).length > 0) {
        const { error } = await supabase
          .from("package_offers")
          .update(update)
          .eq("id", offerId);
        if (error) throw error;
        toast.success(`Offer ${action}d`);
        qc.invalidateQueries({ queryKey: ["admin-offers"] });
        qc.invalidateQueries({ queryKey: ["leads"] });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const pendingAgents = agents.data?.filter((a) => !a.is_verified) || [];
  const verifiedAgents = agents.data?.filter((a) => a.is_verified) || [];
  const pendingOffers = offers.data?.filter((o) => o.status === "pending") || [];
  const activeOffers = offers.data?.filter((o) => o.status === "approved") || [];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <Shield className="h-5 w-5" />
        Operations Hub
      </h2>

      <LeadInbox onSelectLead={handleSelectLead} selectedId={selectedLead?.id} />
      <LeadDetailDrawer
        lead={selectedLead}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4" />
              Agent Moderation
              {pendingAgents.length > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {pendingAgents.length} pending
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {agents.isLoading ? (
              <p className="text-sm text-muted-foreground animate-pulse">Loading agents...</p>
            ) : pendingAgents.length === 0 && verifiedAgents.length === 0 ? (
              <p className="text-sm text-muted-foreground">No agents</p>
            ) : (
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {pendingAgents.length > 0 && (
                  <>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Pending Verification
                    </p>
                    {pendingAgents.map((agent) => (
                      <div
                        key={agent.id}
                        className="flex items-center justify-between rounded-md border p-2"
                      >
                        <div>
                          <p className="text-sm font-medium">{agent.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {agent.company_name} — {agent.location}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAgentAction(agent.id, "approve")}
                            disabled={!!actionLoading}
                            className="h-7 px-2"
                          >
                            {actionLoading === agent.id + "approve" ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <CheckCircle className="h-3 w-3 text-green-600" />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteAgent(agent.id)}
                            disabled={!!actionLoading}
                            className="h-7 px-2"
                          >
                            {actionLoading === agent.id + "delete" ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <Trash2 className="h-3 w-3 text-red-600" />
                            )}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {verifiedAgents.length > 0 && (
                  <>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-3">
                      Verified ({verifiedAgents.length})
                    </p>
                    <div className="space-y-1">
                      {verifiedAgents.slice(0, 10).map((agent) => (
                        <div
                          key={agent.id}
                          className="flex items-center justify-between rounded-md border p-2"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">
                              {agent.company_name}
                              {agent.is_featured && (
                                <Star className="h-3 w-3 inline ml-1 text-yellow-500" />
                              )}
                              {agent.airbridge_partner && (
                                <Badge variant="default" className="text-[10px] ml-1">
                                  Partner
                                </Badge>
                              )}
                            </p>
                            <p className="text-xs text-muted-foreground">{agent.name}</p>
                          </div>
                          <div className="flex gap-1 shrink-0">
                            {!agent.is_featured && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleAgentAction(agent.id, "feature")}
                                disabled={!!actionLoading}
                                className="h-7 px-1"
                                title="Feature for 30 days"
                              >
                                <Star className="h-3 w-3" />
                              </Button>
                            )}
                            {agent.is_featured && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleAgentAction(agent.id, "unfeature")}
                                disabled={!!actionLoading}
                                className="h-7 px-1"
                                title="Remove feature"
                              >
                                <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleAgentAction(agent.id, "unverify")}
                              disabled={!!actionLoading}
                              className="h-7 px-1"
                              title="Unverify"
                            >
                              <XCircle className="h-3 w-3 text-muted-foreground" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      {verifiedAgents.length > 10 && (
                        <p className="text-xs text-muted-foreground text-center">
                          +{verifiedAgents.length - 10} more
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Package className="h-4 w-4" />
              KG Offer Management
              {pendingOffers.length > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {pendingOffers.length} pending
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {offers.isLoading ? (
              <p className="text-sm text-muted-foreground animate-pulse">Loading offers...</p>
            ) : pendingOffers.length === 0 && activeOffers.length === 0 ? (
              <p className="text-sm text-muted-foreground">No offers</p>
            ) : (
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {pendingOffers.length > 0 && (
                  <>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Pending Approval
                    </p>
                    {pendingOffers.map((offer) => (
                      <div
                        key={offer.id}
                        className="rounded-md border p-2 space-y-1"
                      >
                        <div className="flex justify-between">
                          <p className="text-sm font-medium">{offer.name}</p>
                          <span className="text-sm font-bold">
                            ${offer.total_price}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Flight {offer.flight_number} on {offer.flight_date} —{" "}
                          {offer.total_packages} pkg(s)
                        </p>
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleOfferAction(offer.id, "approve")}
                            disabled={!!actionLoading}
                            className="h-7 px-2 text-xs"
                          >
                            <CheckCircle className="h-3 w-3 mr-1 text-green-600" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleOfferAction(offer.id, "reject")}
                            disabled={!!actionLoading}
                            className="h-7 px-2 text-xs"
                          >
                            <XCircle className="h-3 w-3 mr-1 text-red-600" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {activeOffers.length > 0 && (
                  <>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-3">
                      Approved — Mark as Sold
                    </p>
                    {activeOffers.map((offer) => (
                      <div
                        key={offer.id}
                        className="flex items-center justify-between rounded-md border p-2"
                      >
                        <div>
                          <p className="text-sm font-medium">{offer.name}</p>
                          <p className="text-xs text-muted-foreground">
                            ${offer.total_price} — {offer.flight_number}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleOfferAction(offer.id, "sold")}
                          disabled={!!actionLoading}
                          className="h-7 px-2 text-xs"
                        >
                          <CheckCircle className="h-3 w-3 mr-1 text-green-600" />
                          Sold
                        </Button>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
