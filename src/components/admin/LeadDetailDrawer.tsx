import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  User,
  MapPin,
  Package,
  Scale,
  Plane,
  Bot,
  MessageSquare,
  DollarSign,
  Clock,
} from "lucide-react";
import type { UnifiedLead, LeadType, LeadStatus } from "@/hooks/useLeads";
import { useLeadDetail } from "@/hooks/useLeadDetail";
import { useLeadMutations } from "@/hooks/useLeadMutations";
import { StatusDropdown, statusVariant } from "./StatusDropdown";
import { AssignDropdown } from "./AssignDropdown";
import { LeadNotesTimeline } from "./LeadNotesTimeline";
import { QuickContactBar } from "./QuickContactBar";
import { formatDistanceToNow } from "date-fns";

interface LeadDetailDrawerProps {
  lead: UnifiedLead | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const leadTypeIcon: Record<LeadType, React.ReactNode> = {
  quote_request: <Package className="h-4 w-4" />,
  agent_inquiry: <MessageSquare className="h-4 w-4" />,
  ai_consultant_lead: <Bot className="h-4 w-4" />,
  package_offer: <Plane className="h-4 w-4" />,
};

const leadTypeLabel: Record<LeadType, string> = {
  quote_request: "Cargo Quote",
  agent_inquiry: "Agent Inquiry",
  ai_consultant_lead: "AI Lead",
  package_offer: "KG Offer",
};

export const LeadDetailDrawer = ({ lead, open, onOpenChange }: LeadDetailDrawerProps) => {
  const [noteText, setNoteText] = useState("");
  const [priceInput, setPriceInput] = useState("");
  const [priceField, setPriceField] = useState<"quoted_price" | "final_price" | "sold_price">("quoted_price");

  const { notes, history } = useLeadDetail(lead?.id || null, lead?.lead_type || null);
  const { updateStatus, assignLead, addNote, setPrice } = useLeadMutations();

  if (!lead) return null;

  const handleAddNote = () => {
    if (!noteText.trim()) return;
    addNote.mutate(
      { leadId: lead.id, leadType: lead.lead_type, note: noteText.trim() },
      { onSuccess: () => setNoteText("") }
    );
  };

  const handleSetPrice = () => {
    const val = priceInput ? parseFloat(priceInput) : null;
    if (val === null) return;
    const payload: Record<string, unknown> = { leadId: lead.id, leadType: lead.lead_type };
    if (priceField === "quoted_price") payload.quotedPrice = val;
    else if (priceField === "final_price") payload.finalPrice = val;
    else payload.soldPrice = val;
    setPrice.mutate(payload as Parameters<typeof setPrice.mutate>[0]);
    setPriceInput("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {leadTypeIcon[lead.lead_type]}
            {leadTypeLabel[lead.lead_type]} — {lead.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant={statusVariant[lead.status] || "secondary"} className="text-sm">
              {lead.status}
            </Badge>
            <span className="text-xs text-muted-foreground">
              <Clock className="h-3 w-3 inline mr-1" />
              {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <User className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{lead.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
              <span>
                Quoted: {lead.quoted_price ? `$${lead.quoted_price.toLocaleString()}` : "—"}
              </span>
            </div>
            {lead.email && (
              <div className="text-muted-foreground truncate">{lead.email}</div>
            )}
            {lead.phone && (
              <div className="text-muted-foreground">{lead.phone}</div>
            )}
            {lead.cargo_type && (
              <div className="flex items-center gap-2">
                <Package className="h-3.5 w-3.5 text-muted-foreground" />
                {lead.cargo_type}
              </div>
            )}
            {(lead.origin || lead.destination) && (
              <div className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                {lead.origin || "?"} → {lead.destination || "?"}
              </div>
            )}
            {lead.weight_kg && (
              <div className="flex items-center gap-2">
                <Scale className="h-3.5 w-3.5 text-muted-foreground" />
                {lead.weight_kg} kg
              </div>
            )}
            {lead.agent_company && (
              <div className="text-muted-foreground">Agent: {lead.agent_company}</div>
            )}
            {lead.urgency && (
              <div className="text-muted-foreground">Urgency: {lead.urgency}</div>
            )}
          </div>

          {lead.message && (
            <div className="rounded-md bg-muted p-3 text-sm">
              <p className="text-xs text-muted-foreground mb-1">Message</p>
              {lead.message}
            </div>
          )}

          <QuickContactBar phone={lead.phone} email={lead.email} />

          <Separator />

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Actions</h4>
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Status:</span>
                <StatusDropdown
                  leadType={lead.lead_type}
                  currentStatus={lead.status as LeadStatus}
                  onStatusChange={(s) =>
                    updateStatus.mutate({ leadId: lead.id, leadType: lead.lead_type, newStatus: s })
                  }
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Assign:</span>
                <AssignDropdown
                  value={lead.assigned_to}
                  onChange={(userId) =>
                    assignLead.mutate({ leadId: lead.id, leadType: lead.lead_type, assignedTo: userId })
                  }
                />
              </div>
            </div>

            <div className="flex gap-2 items-end">
              <Select value={priceField} onValueChange={(v) => setPriceField(v as typeof priceField)}>
                <select
                  value={priceField}
                  onChange={(e) => setPriceField(e.target.value as typeof priceField)}
                  className="h-8 rounded-md border bg-background px-2 text-sm"
                >
                  <option value="quoted_price">Quoted</option>
                  <option value="final_price">Final</option>
                  <option value="sold_price">Sold</option>
                </select>
              </Select>
              <Input
                type="number"
                placeholder="Price (USD)"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                className="h-8 w-32 text-sm"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={handleSetPrice}
                disabled={!priceInput}
                className="h-8"
              >
                Set
              </Button>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Status History</h4>
            {history.isLoading ? (
              <p className="text-xs text-muted-foreground animate-pulse">Loading...</p>
            ) : history.data && history.data.length > 0 ? (
              <div className="space-y-1">
                {history.data.map((h) => (
                  <div key={h.id} className="flex items-center gap-2 text-xs">
                    <span className="text-muted-foreground">
                      {new Date(h.created_at).toLocaleString()}
                    </span>
                    <Badge variant={statusVariant[h.old_status || ""] || "outline"} className="text-[10px]">
                      {h.old_status || "—"}
                    </Badge>
                    <span>→</span>
                    <Badge variant={statusVariant[h.new_status] || "secondary"} className="text-[10px]">
                      {h.new_status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">No status changes recorded</p>
            )}
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Notes</h4>
            <LeadNotesTimeline notes={notes.data || []} loading={notes.isLoading} />
            <div className="flex gap-2">
              <Textarea
                placeholder="Add a note..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="min-h-[60px] text-sm"
              />
              <Button
                size="sm"
                onClick={handleAddNote}
                disabled={!noteText.trim() || addNote.isPending}
                className="self-end"
              >
                Add
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
