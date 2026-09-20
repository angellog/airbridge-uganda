import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Phone } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";

interface InquiryInboxProps {
  agentId: string;
}

export const InquiryInbox = ({ agentId }: InquiryInboxProps) => {
  const { data: inquiries, isLoading } = useQuery({
    queryKey: ["agent-inquiries", agentId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("agent_inquiries")
        .select("*")
        .eq("agent_id", agentId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });

  const handleRespond = async (inquiryId: string, phone: string) => {
    const { error } = await supabase
      .from("agent_inquiries")
      .update({ status: "contacted" })
      .eq("id", inquiryId);

    if (error) {
      toast.error("Failed to mark as contacted");
      return;
    }

    toast.success("Marked as contacted — opening WhatsApp");
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${cleanPhone}`, "_blank");
  };

  const statusColor: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    new: "default",
    contacted: "secondary",
    quoted: "outline",
    won: "default",
    lost: "destructive",
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <MessageSquare className="h-4 w-4" />
          Incoming Inquiries
          {inquiries && (
            <Badge variant="secondary" className="text-xs">
              {inquiries.length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-sm text-muted-foreground animate-pulse">Loading...</p>
        ) : !inquiries || inquiries.length === 0 ? (
          <p className="text-sm text-muted-foreground">No inquiries yet</p>
        ) : (
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                className="rounded-md border p-3 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{inquiry.name}</span>
                  <Badge
                    variant={statusColor[inquiry.status || "new"] || "secondary"}
                    className="text-xs"
                  >
                    {inquiry.status || "new"}
                  </Badge>
                </div>
                {inquiry.cargo_type && (
                  <p className="text-xs text-muted-foreground">
                    {inquiry.cargo_type}
                    {inquiry.weight_kg ? ` — ${inquiry.weight_kg} kg` : ""}
                  </p>
                )}
                {inquiry.message && (
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {inquiry.message}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(inquiry.created_at), {
                      addSuffix: true,
                    })}
                  </span>
                  {inquiry.status === "new" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-6 px-2 text-xs"
                      onClick={() => handleRespond(inquiry.id, inquiry.phone)}
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      Respond
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
