import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const CustomerQuotes = () => {
  const { user } = useAuth();

  const { data: quotes, isLoading } = useQuery({
    queryKey: ["my-quotes", user?.id],
    queryFn: async () => {
      if (!user?.email) return [];
      const { data, error } = await supabase
        .from("quote_requests")
        .select("*")
        .eq("email", user.email)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
    enabled: !!user?.email,
  });

  if (!user) return null;

  const statusIcon: Record<string, React.ReactNode> = {
    new: <Clock className="h-4 w-4 text-blue-500" />,
    contacted: <Package className="h-4 w-4 text-yellow-500" />,
    quoted: <Package className="h-4 w-4 text-orange-500" />,
    won: <CheckCircle className="h-4 w-4 text-green-500" />,
    lost: <XCircle className="h-4 w-4 text-red-500" />,
  };

  const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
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
          <Package className="h-4 w-4" />
          Your Quote Requests
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-sm text-muted-foreground animate-pulse">Loading...</p>
        ) : !quotes || quotes.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No quote requests found for your account.
          </p>
        ) : (
          <div className="space-y-3">
            {quotes.map((quote) => (
              <div key={quote.id} className="rounded-md border p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {quote.cargo_type || "Cargo Quote"}
                  </span>
                  <div className="flex items-center gap-2">
                    {statusIcon[quote.status || "new"]}
                    <Badge
                      variant={statusVariant[quote.status || "new"] || "secondary"}
                      className="text-xs"
                    >
                      {quote.status || "new"}
                    </Badge>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {quote.origin || "China"} → {quote.destination || "Uganda"}
                  {quote.weight_kg ? ` — ${quote.weight_kg} kg` : ""}
                </p>
                {quote.quoted_price && (
                  <p className="text-sm font-semibold text-green-600">
                    Quoted: ${quote.quoted_price.toLocaleString()}{" "}
                    {quote.currency || "USD"}
                  </p>
                )}
                {quote.final_price && (
                  <p className="text-sm font-bold text-green-700">
                    Final: ${quote.final_price.toLocaleString()}{" "}
                    {quote.currency || "USD"}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(quote.created_at), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
