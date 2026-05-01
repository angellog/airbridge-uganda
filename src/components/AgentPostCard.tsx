import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MessageCircle, MapPin, Award, ChevronDown, ChevronUp, ExternalLink, Building2, Clock, Send, Plane } from "lucide-react";
import { RedditVotePill } from "./RedditVotePill";
import { ShareButton } from "./ShareButton";
import { AgentReviewsModal } from "./AgentReviewsModal";
import { AgentInquiryForm } from "./AgentInquiryForm";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";

interface Agent {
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
  website: string | null;
  upvotes: number;
  downvotes: number;
  created_at?: string;
  airbridge_partner?: boolean;
  slug?: string | null;
}

interface AgentPostCardProps {
  agent: Agent;
  onVoteChange: () => void;
  onAuthRequired: () => void;
}

export const AgentPostCard = ({ agent, onVoteChange, onAuthRequired }: AgentPostCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
  const [showInquiry, setShowInquiry] = useState(false);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    fetchReviewCount();
  }, [agent.id]);

  const fetchReviewCount = async () => {
    const { count } = await supabase
      .from("agent_reviews")
      .select("*", { count: "exact", head: true })
      .eq("agent_id", agent.id);
    setReviewCount(count || 0);
  };

  const timeAgo = agent.created_at 
    ? formatDistanceToNow(new Date(agent.created_at), { addSuffix: false })
    : null;

  return (
    <>
      <Card className="overflow-hidden hover:shadow-lg transition-all bg-card border-border">
        <div className="flex items-center gap-2 px-4 pt-3 text-xs text-muted-foreground">
          <div className="w-6 h-6 rounded-full bg-[hsl(var(--ura-blue))]/10 flex items-center justify-center">
            <Building2 className="w-3 h-3 text-[hsl(var(--ura-blue))]" />
          </div>
          <span className="font-medium text-foreground">{agent.company_name}</span>
          <span>•</span>
          {timeAgo && (
            <>
              <span>{timeAgo}</span>
              <span>•</span>
            </>
          )}
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span>{agent.location}</span>
          </div>
        </div>

        <div className="px-4 pt-2 pb-1">
          <div className="flex flex-wrap items-center gap-2">
            {agent.slug ? (
              <Link to={`/logistics-finder/agent/${agent.slug}`} className="text-lg font-semibold text-foreground hover:text-[hsl(var(--ura-blue))] transition-colors">
                {agent.name}
              </Link>
            ) : (
              <h3 className="text-lg font-semibold text-foreground">{agent.name}</h3>
            )}
            {agent.is_verified && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[hsl(var(--ura-gold))]/10 border border-[hsl(var(--ura-gold))]/30">
                <Award className="w-3 h-3 text-[hsl(var(--ura-gold))]" />
                <span className="text-xs font-semibold text-[hsl(var(--ura-gold))]">URA Verified</span>
              </div>
            )}
            {agent.airbridge_partner && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[hsl(var(--ura-blue))]/10 border border-[hsl(var(--ura-blue))]/30">
                <Plane className="w-3 h-3 text-[hsl(var(--ura-blue))]" />
                <span className="text-xs font-semibold text-[hsl(var(--ura-blue))]">AirBridge Partner</span>
              </div>
            )}
            {!agent.is_verified && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted border border-muted-foreground/30">
                <Clock className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs font-medium text-muted-foreground">Pending</span>
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {agent.years_experience}+ years experience • License: {agent.ura_license_number}
          </p>
        </div>

        <div className="px-4 pb-3">
          {agent.bio && (
            <p className={`text-sm text-muted-foreground mb-3 ${!isExpanded ? "line-clamp-2" : ""}`}>
              {agent.bio}
            </p>
          )}

          <div className="flex flex-wrap gap-1.5 mb-3">
            {agent.specialties.slice(0, isExpanded ? undefined : 4).map((specialty, i) => (
              <Badge 
                key={i} 
                variant="secondary" 
                className="text-xs bg-[hsl(var(--ura-blue))]/10 text-[hsl(var(--ura-blue))] border-[hsl(var(--ura-blue))]/20 hover:bg-[hsl(var(--ura-blue))]/20"
              >
                {specialty}
              </Badge>
            ))}
            {!isExpanded && agent.specialties.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{agent.specialties.length - 4} more
              </Badge>
            )}
          </div>

          {isExpanded && (
            <div className="space-y-3 mb-3 pt-3 border-t border-border">
              {agent.company_profile && (
                <div>
                  <h4 className="text-sm font-semibold mb-1">Company Profile</h4>
                  <p className="text-sm text-muted-foreground">{agent.company_profile}</p>
                </div>
              )}
              {agent.services_description && (
                <div>
                  <h4 className="text-sm font-semibold mb-1">Services</h4>
                  <p className="text-sm text-muted-foreground">{agent.services_description}</p>
                </div>
              )}
              {agent.pricing_info && (
                <div>
                  <h4 className="text-sm font-semibold mb-1">Pricing Information</h4>
                  <p className="text-sm text-muted-foreground">{agent.pricing_info}</p>
                </div>
              )}
              {agent.website && (
                <a 
                  href={agent.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[hsl(var(--ura-blue))] hover:underline"
                >
                  Visit Website
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 px-2 py-2 border-t border-border bg-muted/20">
          <RedditVotePill
            agentId={agent.id}
            upvotes={agent.upvotes}
            downvotes={agent.downvotes}
            onVoteChange={onVoteChange}
            onAuthRequired={onAuthRequired}
          />

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowReviews(true)}
            className="gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{reviewCount}</span>
          </Button>

          <ShareButton agent={agent} />

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="gap-1 text-muted-foreground hover:text-foreground"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                <span className="hidden sm:inline">Less</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                <span className="hidden sm:inline">More</span>
              </>
            )}
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowInquiry(true)}
            className="gap-1 text-[hsl(var(--ura-blue))] hover:text-[hsl(var(--ura-blue))] hover:bg-[hsl(var(--ura-blue))]/10"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Quote</span>
          </Button>

          <div className="flex-1" />

          <Button
            size="sm"
            variant="ghost"
            onClick={() => window.open(`tel:${agent.phone}`)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Phone className="w-4 h-4" />
          </Button>
          
          {agent.whatsapp && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => window.open(`https://wa.me/${agent.whatsapp?.replace(/\+/g, "")}`)}
              className="text-green-600 hover:text-green-700 hover:bg-green-600/10"
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
          )}
          
          <Button
            size="sm"
            variant="ghost"
            onClick={() => window.open(`mailto:${agent.email}`)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Mail className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      <AgentReviewsModal
        agentId={agent.id}
        agentName={agent.name}
        isOpen={showReviews}
        onClose={() => setShowReviews(false)}
        onAuthRequired={onAuthRequired}
        reviewCount={reviewCount}
        onReviewCountChange={setReviewCount}
      />

      <AgentInquiryForm
        agentId={agent.id}
        agentName={agent.name}
        companyName={agent.company_name}
        open={showInquiry}
        onOpenChange={setShowInquiry}
      />
    </>
  );
};
