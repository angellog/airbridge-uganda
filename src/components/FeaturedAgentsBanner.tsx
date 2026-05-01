import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Award, Phone, MessageCircle, ArrowRight } from "lucide-react";

interface FeaturedAgent {
  id: string;
  name: string;
  company_name: string;
  location: string;
  specialties: string[];
  years_experience: number;
  is_verified: boolean;
  phone: string;
  whatsapp: string | null;
  upvotes: number;
  downvotes: number;
  slug: string | null;
}

interface FeaturedAgentsBannerProps {
  onViewAgent?: (agentId: string) => void;
}

export const FeaturedAgentsBanner = ({ onViewAgent }: FeaturedAgentsBannerProps) => {
  const [featuredAgents, setFeaturedAgents] = useState<FeaturedAgent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedAgents();
  }, []);

  const fetchFeaturedAgents = async () => {
    try {
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from("clearing_agents")
        .select("id, name, company_name, location, specialties, years_experience, is_verified, phone, whatsapp, upvotes, downvotes, slug")
        .eq("is_featured", true)
        .or(`featured_until.is.null,featured_until.gte.${now}`)
        .limit(3);

      if (error) throw error;

      const transformedData = (data || []).map(agent => ({
        ...agent,
        specialties: Array.isArray(agent.specialties) ? agent.specialties as string[] : []
      }));

      setFeaturedAgents(transformedData);
    } catch (error) {
      console.error("Error fetching featured agents:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || featuredAgents.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Star className="w-5 h-5 text-[hsl(var(--ura-gold))] fill-[hsl(var(--ura-gold))]" />
        <h3 className="text-lg font-semibold text-foreground">Featured Agents</h3>
        <Badge variant="secondary" className="bg-[hsl(var(--ura-gold))]/10 text-[hsl(var(--ura-gold))] border-[hsl(var(--ura-gold))]/20">
          Sponsored
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {featuredAgents.map((agent) => (
          <Card
            key={agent.id}
            className="relative overflow-hidden border-[hsl(var(--ura-gold))]/30 bg-gradient-to-br from-[hsl(var(--ura-gold))]/5 to-transparent hover:shadow-lg transition-all cursor-pointer"
            onClick={() => onViewAgent?.(agent.id)}
          >
            <div className="absolute top-0 right-0">
              <div className="bg-[hsl(var(--ura-gold))] text-[hsl(var(--ura-navy))] text-xs font-bold px-3 py-1 rounded-bl-lg">
                FEATURED
              </div>
            </div>

            <CardContent className="p-4 pt-6">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--ura-blue))]/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-[hsl(var(--ura-blue))]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-foreground truncate">{agent.name}</h4>
                  <p className="text-sm text-muted-foreground truncate">{agent.company_name}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {agent.location} • {agent.years_experience}+ yrs
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mt-3">
                {agent.specialties.slice(0, 2).map((specialty, i) => (
                  <Badge
                    key={i}
                    variant="outline"
                    className="text-xs"
                  >
                    {specialty}
                  </Badge>
                ))}
                {agent.specialties.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{agent.specialties.length - 2}
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-2 mt-4">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(`tel:${agent.phone}`);
                  }}
                >
                  <Phone className="w-3 h-3 mr-1" />
                  Call
                </Button>
                {agent.whatsapp && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-green-600 border-green-600/30 hover:bg-green-600/10"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(`https://wa.me/${agent.whatsapp?.replace(/\+/g, "")}`);
                    }}
                  >
                    <MessageCircle className="w-3 h-3 mr-1" />
                    WhatsApp
                  </Button>
                )}
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="w-full mt-2 text-[hsl(var(--ura-blue))]"
                onClick={() => onViewAgent?.(agent.id)}
              >
                View Full Profile
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
