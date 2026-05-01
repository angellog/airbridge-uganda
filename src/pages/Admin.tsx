import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "@/hooks/useAdmin";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Shield,
  CheckCircle,
  XCircle,
  Loader2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Trash2,
  Eye,
  User,
  Package,
  MessageSquare,
  Bot,
} from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

interface ClearingAgent {
  id: string;
  name: string;
  company_name: string;
  ura_license_number: string;
  phone: string;
  email: string;
  whatsapp: string | null;
  location: string;
  specialties: string[];
  years_experience: number;
  is_verified: boolean;
  bio: string | null;
  services_description: string | null;
  company_profile: string | null;
  pricing_info: string | null;
  operating_hours: string | null;
  website: string | null;
  created_at: string;
  user_id: string | null;
}

type QuoteRequest = Database["public"]["Tables"]["quote_requests"]["Row"];
type PackageOffer = Database["public"]["Tables"]["package_offers"]["Row"];
type AgentInquiry = Database["public"]["Tables"]["agent_inquiries"]["Row"] & { clearing_agents?: { company_name: string } | null };
type AiConsultantLead = Database["public"]["Tables"]["ai_consultant_leads"]["Row"];

const Admin = () => {
  const navigate = useNavigate();
  const { isAdmin, loading: adminLoading } = useAdmin();
  const [agents, setAgents] = useState<ClearingAgent[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [offers, setOffers] = useState<PackageOffer[]>([]);
  const [inquiries, setInquiries] = useState<AgentInquiry[]>([]);
  const [aiLeads, setAiLeads] = useState<AiConsultantLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [deleteAgent, setDeleteAgent] = useState<ClearingAgent | null>(null);

  const fetchAgents = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("clearing_agents")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      const typedAgents = (data || []).map((agent) => ({
        ...agent,
        specialties: agent.specialties as string[],
      }));
      setAgents(typedAgents);
    } catch (error) {
      console.error("Error fetching agents:", error);
      toast.error("Failed to load agents");
    }
  }, []);

  const fetchQuotes = useCallback(async () => {
    const { data, error } = await supabase.from("quote_requests").select("*").order("created_at", { ascending: false }).limit(50);
    if (error) toast.error("Failed to load cargo quotes");
    setQuotes(data || []);
  }, []);

  const fetchOffers = useCallback(async () => {
    const { data, error } = await supabase.from("package_offers").select("*").order("created_at", { ascending: false }).limit(50);
    if (error) toast.error("Failed to load KG offers");
    setOffers(data || []);
  }, []);

  const fetchInquiries = useCallback(async () => {
    const { data, error } = await supabase
      .from("agent_inquiries")
      .select("*, clearing_agents(company_name)")
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) toast.error("Failed to load agent inquiries");
    setInquiries((data || []) as AgentInquiry[]);
  }, []);

  const fetchAiLeads = useCallback(async () => {
    const { data, error } = await supabase.from("ai_consultant_leads").select("*").order("created_at", { ascending: false }).limit(50);
    if (error) toast.error("Failed to load AI consultant leads");
    setAiLeads(data || []);
  }, []);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    await Promise.all([fetchAgents(), fetchQuotes(), fetchOffers(), fetchInquiries(), fetchAiLeads()]);
    setLoading(false);
  }, [fetchAgents, fetchQuotes, fetchOffers, fetchInquiries, fetchAiLeads]);

  useEffect(() => {
    if (!adminLoading && !isAdmin) {
      navigate("/");
      return;
    }
    if (isAdmin) {
      fetchDashboardData();
    }
  }, [isAdmin, adminLoading, navigate, fetchDashboardData]);

  const handleApprove = async (agent: ClearingAgent) => {
    setActionLoading(agent.id);
    try {
      const { error } = await supabase
        .from("clearing_agents")
        .update({ is_verified: true })
        .eq("id", agent.id);

      if (error) throw error;
      toast.success(`${agent.company_name} has been approved`);
      fetchAgents();
    } catch (error) {
      console.error("Error approving agent:", error);
      toast.error("Failed to approve agent");
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (agent: ClearingAgent) => {
    setActionLoading(agent.id);
    try {
      const { error } = await supabase
        .from("clearing_agents")
        .update({ is_verified: false })
        .eq("id", agent.id);

      if (error) throw error;
      toast.success(`${agent.company_name} has been unverified`);
      fetchAgents();
    } catch (error) {
      console.error("Error rejecting agent:", error);
      toast.error("Failed to update agent");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteAgent) return;
    setActionLoading(deleteAgent.id);
    try {
      const { error } = await supabase
        .from("clearing_agents")
        .delete()
        .eq("id", deleteAgent.id);

      if (error) throw error;
      toast.success(`${deleteAgent.company_name} has been deleted`);
      setDeleteAgent(null);
      fetchAgents();
    } catch (error) {
      console.error("Error deleting agent:", error);
      toast.error("Failed to delete agent");
    } finally {
      setActionLoading(null);
    }
  };

  if (adminLoading || loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const pendingAgents = agents.filter((a) => !a.is_verified);
  const verifiedAgents = agents.filter((a) => a.is_verified);

  const LeadCard = ({ title, subtitle, meta, badge }: { title: string; subtitle?: string | null; meta: string[]; badge?: string | null }) => (
    <Card className="mb-3">
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
          <div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-muted-foreground">
              {meta.filter(Boolean).map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
          {badge && <Badge variant="secondary">{badge}</Badge>}
        </div>
      </CardContent>
    </Card>
  );

  const AgentCard = ({ agent, showActions = true }: { agent: ClearingAgent; showActions?: boolean }) => (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              {agent.company_name}
              {agent.is_verified && (
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="w-3 h-3 mr-1" /> Verified
                </Badge>
              )}
            </CardTitle>
            <p className="text-sm text-muted-foreground">{agent.name}</p>
          </div>
          <Badge variant="outline" className="font-mono text-xs">
            {agent.ura_license_number}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            {agent.location}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            {agent.phone}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-4 h-4" />
            {agent.email}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            {agent.years_experience} yrs exp
          </div>
        </div>

        <div className="bg-muted/50 p-3 rounded-lg">
          <div className="flex items-center gap-2 text-sm">
            <User className="w-4 h-4 text-primary" />
            <span className="font-medium text-foreground">Submitted by:</span>
            {agent.user_id ? (
              <span className="text-muted-foreground font-mono text-xs">
                {agent.user_id}
              </span>
            ) : (
              <span className="text-muted-foreground italic">Legacy submission (no user linked)</span>
            )}
          </div>
        </div>

        {agent.specialties && agent.specialties.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {agent.specialties.map((s: string) => (
              <Badge key={s} variant="secondary" className="text-xs">
                {s}
              </Badge>
            ))}
          </div>
        )}

        {agent.bio && (
          <p className="text-sm text-muted-foreground line-clamp-2">{agent.bio}</p>
        )}

        {agent.services_description && (
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Services:</p>
            <p className="text-sm text-muted-foreground line-clamp-2">{agent.services_description}</p>
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          Submitted: {new Date(agent.created_at).toLocaleDateString()}
        </p>

        {showActions && (
          <div className="flex gap-2 pt-2 border-t">
            {!agent.is_verified ? (
              <Button
                size="sm"
                onClick={() => handleApprove(agent)}
                disabled={actionLoading === agent.id}
                className="bg-green-600 hover:bg-green-700"
              >
                {actionLoading === agent.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-1" /> Approve
                  </>
                )}
              </Button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleReject(agent)}
                disabled={actionLoading === agent.id}
              >
                {actionLoading === agent.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <XCircle className="w-4 h-4 mr-1" /> Unverify
                  </>
                )}
              </Button>
            )}
            <Button
              size="sm"
              variant="destructive"
              onClick={() => setDeleteAgent(agent)}
              disabled={actionLoading === agent.id}
            >
              <Trash2 className="w-4 h-4 mr-1" /> Delete
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen pt-20 pb-12 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-[hsl(var(--ura-blue))] flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage AirBridge leads across cargo, KG Exchange, agents, and AI consulting</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Cargo Quotes</p><p className="text-2xl font-bold">{quotes.length}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">KG Offers</p><p className="text-2xl font-bold">{offers.length}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Agent Inquiries</p><p className="text-2xl font-bold">{inquiries.length}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">AI Leads</p><p className="text-2xl font-bold">{aiLeads.length}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Pending Agents</p><p className="text-2xl font-bold">{pendingAgents.length}</p></CardContent></Card>
        </div>

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="flex h-auto flex-wrap justify-start">
            <TabsTrigger value="pending" className="gap-2">
              <Eye className="w-4 h-4" />
              Pending ({pendingAgents.length})
            </TabsTrigger>
            <TabsTrigger value="verified" className="gap-2">
              <CheckCircle className="w-4 h-4" />
              Verified ({verifiedAgents.length})
            </TabsTrigger>
            <TabsTrigger value="quotes" className="gap-2"><Package className="w-4 h-4" /> Quotes ({quotes.length})</TabsTrigger>
            <TabsTrigger value="offers" className="gap-2"><Package className="w-4 h-4" /> KG Offers ({offers.length})</TabsTrigger>
            <TabsTrigger value="inquiries" className="gap-2"><MessageSquare className="w-4 h-4" /> Inquiries ({inquiries.length})</TabsTrigger>
            <TabsTrigger value="ai" className="gap-2"><Bot className="w-4 h-4" /> AI Leads ({aiLeads.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            {pendingAgents.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <CheckCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-lg font-medium">No pending submissions</p>
                  <p className="text-muted-foreground">All agent submissions have been reviewed</p>
                </CardContent>
              </Card>
            ) : (
              pendingAgents.map((agent) => <AgentCard key={agent.id} agent={agent} />)
            )}
          </TabsContent>

          <TabsContent value="verified">
            {verifiedAgents.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-lg font-medium">No verified agents</p>
                  <p className="text-muted-foreground">Approve pending submissions to see them here</p>
                </CardContent>
              </Card>
            ) : (
              verifiedAgents.map((agent) => <AgentCard key={agent.id} agent={agent} />)
            )}
          </TabsContent>

          <TabsContent value="quotes">
            {quotes.length === 0 ? <Card><CardContent className="py-12 text-center text-muted-foreground">No cargo quote requests yet</CardContent></Card> : quotes.map((quote) => (
              <LeadCard key={quote.id} title={`${quote.name} — ${quote.cargo_type || "Cargo Quote"}`} subtitle={quote.message} badge={quote.status} meta={[quote.email, quote.phone || "", `${quote.origin || "Origin"} → ${quote.destination || "Destination"}`, quote.weight_kg ? `${quote.weight_kg} kg` : "", quote.service_type || ""]} />
            ))}
          </TabsContent>

          <TabsContent value="offers">
            {offers.length === 0 ? <Card><CardContent className="py-12 text-center text-muted-foreground">No KG Exchange offers yet</CardContent></Card> : offers.map((offer) => (
              <LeadCard key={offer.id} title={`${offer.name} — Flight ${offer.flight_number}`} subtitle={`CAN → EBB allowance offer worth $${Number(offer.total_price).toFixed(0)}`} badge={offer.status} meta={[offer.email, offer.phone, new Date(offer.flight_date).toLocaleDateString(), `${offer.total_packages} package(s)`]} />
            ))}
          </TabsContent>

          <TabsContent value="inquiries">
            {inquiries.length === 0 ? <Card><CardContent className="py-12 text-center text-muted-foreground">No agent inquiries yet</CardContent></Card> : inquiries.map((inquiry) => (
              <LeadCard key={inquiry.id} title={`${inquiry.name} → ${inquiry.clearing_agents?.company_name || "Agent"}`} subtitle={inquiry.message} badge={inquiry.status} meta={[inquiry.email, inquiry.phone, inquiry.cargo_type || "", `${inquiry.origin || "Origin"} → ${inquiry.destination || "Destination"}`, inquiry.weight_kg ? `${inquiry.weight_kg} kg` : ""]} />
            ))}
          </TabsContent>

          <TabsContent value="ai">
            {aiLeads.length === 0 ? <Card><CardContent className="py-12 text-center text-muted-foreground">No AI consultant hire requests yet</CardContent></Card> : aiLeads.map((lead) => (
              <LeadCard key={lead.id} title={`${lead.name} — AI Clearing Support`} subtitle={lead.conversation_summary} badge={lead.status} meta={[lead.phone, lead.email || "", lead.cargo_type || "", lead.route || "", lead.urgency || ""]} />
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <AlertDialog open={!!deleteAgent} onOpenChange={() => setDeleteAgent(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Agent</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {deleteAgent?.company_name}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Admin;
