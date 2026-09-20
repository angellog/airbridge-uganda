import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Inbox } from "lucide-react";
import { useLeads, type UnifiedLead, type LeadFilters, type LeadType, type LeadStatus } from "@/hooks/useLeads";
import { statusVariant } from "./StatusDropdown";
import { formatDistanceToNow } from "date-fns";

interface LeadInboxProps {
  onSelectLead: (lead: UnifiedLead) => void;
  selectedId?: string;
}

const leadTypeLabel: Record<LeadType, string> = {
  quote_request: "Cargo Quote",
  agent_inquiry: "Agent Inquiry",
  ai_consultant_lead: "AI Lead",
  package_offer: "KG Offer",
};

export const LeadInbox = ({ onSelectLead, selectedId }: LeadInboxProps) => {
  const [filters, setFilters] = useState<LeadFilters>({});
  const [searchInput, setSearchInput] = useState("");
  const { data: leads, isLoading } = useLeads(filters);

  const handleSearch = () => {
    setFilters((prev) => ({ ...prev, search: searchInput || undefined }));
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Inbox className="h-4 w-4" />
            Lead Inbox
            {leads && (
              <Badge variant="secondary" className="text-xs">
                {leads.length}
              </Badge>
            )}
          </CardTitle>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          <div className="flex gap-1 flex-1 min-w-[200px]">
            <Input
              placeholder="Search name, email, phone..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="h-8 text-sm"
            />
            <Button size="sm" variant="outline" onClick={handleSearch} className="h-8 px-2">
              <Search className="h-3.5 w-3.5" />
            </Button>
          </div>
          <Select
            value={filters.lead_type || "all"}
            onValueChange={(v) =>
              setFilters((prev) => ({ ...prev, lead_type: v as LeadType | "all" }))
            }
          >
            <SelectTrigger className="w-[140px] h-8 text-sm">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="quote_request">Cargo Quotes</SelectItem>
              <SelectItem value="agent_inquiry">Agent Inquiries</SelectItem>
              <SelectItem value="ai_consultant_lead">AI Leads</SelectItem>
              <SelectItem value="package_offer">KG Offers</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={filters.status || "all"}
            onValueChange={(v) =>
              setFilters((prev) => ({ ...prev, status: v as LeadStatus | "all" }))
            }
          >
            <SelectTrigger className="w-[130px] h-8 text-sm">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="contacted">Contacted</SelectItem>
              <SelectItem value="quoted">Quoted</SelectItem>
              <SelectItem value="won">Won</SelectItem>
              <SelectItem value="lost">Lost</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="sold">Sold</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-4 text-center text-sm text-muted-foreground animate-pulse">
            Loading leads...
          </div>
        ) : !leads || leads.length === 0 ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            No leads found
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">Type</TableHead>
                <TableHead className="text-xs">Name</TableHead>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs">Price</TableHead>
                <TableHead className="text-xs">Assigned</TableHead>
                <TableHead className="text-xs">Age</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow
                  key={`${lead.lead_type}-${lead.id}`}
                  className={`cursor-pointer hover:bg-muted/50 ${
                    selectedId === lead.id ? "bg-primary/5" : ""
                  }`}
                  onClick={() => onSelectLead(lead)}
                >
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {leadTypeLabel[lead.lead_type]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    <div className="font-medium">{lead.name}</div>
                    {lead.agent_company && (
                      <div className="text-xs text-muted-foreground">
                        {lead.agent_company}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={statusVariant[lead.status] || "secondary"}
                      className="text-xs"
                    >
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    {lead.quoted_price
                      ? `$${lead.quoted_price.toLocaleString()}`
                      : lead.sold_price
                      ? `$${lead.sold_price.toLocaleString()}`
                      : lead.total_price
                      ? `$${lead.total_price.toLocaleString()}`
                      : "—"}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {lead.assigned_to ? "Assigned" : "—"}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};
