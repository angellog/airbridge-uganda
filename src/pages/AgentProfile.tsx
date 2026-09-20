import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  Phone, Mail, MessageCircle, MapPin, Award, Building2, 
  ExternalLink, Clock, ArrowLeft, Send, Star, Plane, 
  Edit3 
} from "lucide-react";
import { RedditVotePill } from "@/components/RedditVotePill";
import { ShareButton } from "@/components/ShareButton";
import { AgentReviewsModal } from "@/components/AgentReviewsModal";
import { AgentInquiryForm } from "@/components/AgentInquiryForm";
import { AirBridgeCTA } from "@/components/AirBridgeCTA";
import { AuthModal } from "@/components/auth/AuthModal";
import { AgentProfileEdit } from "@/components/admin/AgentProfileEdit";
import { InquiryInbox } from "@/components/admin/InquiryInbox";
import { ProfileStats } from "@/components/admin/ProfileStats";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";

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
  operating_hours: string | null;
  website: string | null;
  upvotes: number;
  downvotes: number;
  created_at: string;
  airbridge_partner: boolean;
  slug: string | null;
  user_id: string | null;
  profile_views: number;
}

const AgentProfile = () => {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(true);
  const [showReviews, setShowReviews] = useState(false);
  const [showInquiry, setShowInquiry] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [reviewCount, setReviewCount] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  const isOwner = !!(user && agent?.user_id === user.id);

  const { data: inquiryCount } = useQuery({
    queryKey: ["agent-inquiry-count", agent?.id],
    queryFn: async () => {
      if (!agent) return 0;
      const { count } = await supabase
        .from("agent_inquiries")
        .select("*", { count: "exact", head: true })
        .eq("agent_id", agent.id);
      return count || 0;
    },
    enabled: !!agent?.id,
  });

  useEffect(() => {
    if (slug) {
      fetchAgent();
      incrementProfileViews();
    }
  }, [slug]);

  const fetchAgent = async () => {
    try {
      const { data, error } = await supabase
        .from("clearing_agents")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        const transformedAgent = {
          ...data,
          specialties: Array.isArray(data.specialties) ? data.specialties as string[] : [],
          airbridge_partner: data.airbridge_partner || false,
          profile_views: data.profile_views || 0,
        } as Agent;
        setAgent(transformedAgent);
        fetchReviewCount(data.id);
      }
    } catch (error) {
      console.error("Error fetching agent:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviewCount = async (agentId: string) => {
    const { count } = await supabase
      .from("agent_reviews")
      .select("*", { count: "exact", head: true })
      .eq("agent_id", agentId);
    setReviewCount(count || 0);
  };

  const incrementProfileViews = async () => {
    if (!slug) return;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase.rpc as any)("increment_profile_views", { agent_slug: slug });
    } catch {
      // Profile view increment is non-critical; silently ignore failures
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="container px-4 mx-auto max-w-4xl text-center">
          <div className="inline-block w-8 h-8 border-4 border-[hsl(var(--ura-blue))] border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="container px-4 mx-auto max-w-4xl text-center">
          <h1 className="text-2xl font-bold mb-4">Agent Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The agent profile you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link to="/logistics-finder">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Directory
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const pageTitle = `${agent.name} - ${agent.company_name} | Clearing Agent in ${agent.location}`;
  const pageDescription = agent.bio || `${agent.name} is a URA-licensed clearing agent at ${agent.company_name} in ${agent.location} with ${agent.years_experience}+ years of experience. Specializing in ${agent.specialties.slice(0, 3).join(", ")}.`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="profile" />
        <link rel="canonical" href={`${window.location.origin}/logistics-finder/agent/${agent.slug}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": agent.company_name,
            "description": pageDescription,
            "address": {
              "@type": "PostalAddress",
              "addressLocality": agent.location,
              "addressCountry": "UG"
            },
            "telephone": agent.phone,
            "email": agent.email,
            ...(agent.website && { "url": agent.website })
          })}
        </script>
      </Helmet>

      <div className="min-h-screen pt-20 pb-12 bg-background">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <Link 
              to="/logistics-finder" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Logistics Finder
            </Link>
            {isOwner && !isEditing && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="gap-1.5"
              >
                <Edit3 className="h-4 w-4" />
                Edit Profile
              </Button>
            )}
          </div>

          {isEditing && isOwner ? (
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Edit Your Profile</h2>
              <AgentProfileEdit
                agent={agent}
                onCancel={() => setIsEditing(false)}
                onSave={() => {
                  setIsEditing(false);
                  fetchAgent();
                }}
              />
            </Card>
          ) : (
            <>
              <Card className="mb-6 overflow-hidden">
                <div className="bg-gradient-to-r from-[hsl(var(--ura-blue))] to-[hsl(var(--ura-navy))] text-white p-6">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-sm border-2 border-white/20">
                      <Building2 className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h1 className="text-2xl md:text-3xl font-bold">{agent.name}</h1>
                        {agent.is_verified ? (
                          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[hsl(var(--ura-gold))]/20 border border-[hsl(var(--ura-gold))]/40">
                            <Award className="w-4 h-4 text-[hsl(var(--ura-gold))]" />
                            <span className="text-xs font-semibold text-[hsl(var(--ura-gold))]">URA Verified</span>
                          </div>
                        ) : (
                          <Badge variant="outline" className="text-yellow-200 border-yellow-400/40 bg-yellow-400/10 text-xs">
                            Pending Verification
                          </Badge>
                        )}
                        {agent.airbridge_partner && (
                          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/20 border border-white/30">
                            <Plane className="w-4 h-4" />
                            <span className="text-xs font-semibold">AirBridge Partner</span>
                          </div>
                        )}
                      </div>
                      <p className="text-xl text-white/90 mb-2">{agent.company_name}</p>
                      <div className="flex flex-wrap items-center gap-4 text-white/70 text-sm">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {agent.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {agent.years_experience}+ years experience
                        </span>
                        <span>License: {agent.ura_license_number}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30">
                  <RedditVotePill
                    agentId={agent.id}
                    upvotes={agent.upvotes}
                    downvotes={agent.downvotes}
                    onVoteChange={fetchAgent}
                    onAuthRequired={() => setShowAuthModal(true)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowReviews(true)}
                    className="gap-1.5"
                  >
                    <Star className="w-4 h-4" />
                    {reviewCount} Reviews
                  </Button>
                  <ShareButton agent={agent} />
                  <div className="flex-1" />
                  {!isOwner && (
                    <Button
                      onClick={() => setShowInquiry(true)}
                      className="bg-[hsl(var(--ura-blue))] hover:bg-[hsl(var(--ura-blue))]/90"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Request Quote
                    </Button>
                  )}
                </div>

                <CardContent className="p-6 space-y-6">
                  {agent.bio && (
                    <div>
                      <h2 className="text-lg font-semibold mb-2">About</h2>
                      <p className="text-muted-foreground">{agent.bio}</p>
                    </div>
                  )}

                  <div>
                    <h2 className="text-lg font-semibold mb-3">Specialties</h2>
                    <div className="flex flex-wrap gap-2">
                      {agent.specialties.map((specialty, i) => (
                        <Badge 
                          key={i} 
                          variant="secondary"
                          className="bg-[hsl(var(--ura-blue))]/10 text-[hsl(var(--ura-blue))] border-[hsl(var(--ura-blue))]/20"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {agent.company_profile && (
                    <div>
                      <h2 className="text-lg font-semibold mb-2">Company Profile</h2>
                      <p className="text-muted-foreground">{agent.company_profile}</p>
                    </div>
                  )}

                  {agent.services_description && (
                    <div>
                      <h2 className="text-lg font-semibold mb-2">Services Offered</h2>
                      <p className="text-muted-foreground">{agent.services_description}</p>
                    </div>
                  )}

                  {agent.pricing_info && (
                    <div>
                      <h2 className="text-lg font-semibold mb-2">Pricing Information</h2>
                      <p className="text-muted-foreground">{agent.pricing_info}</p>
                    </div>
                  )}

                  {agent.operating_hours && (
                    <div>
                      <h2 className="text-lg font-semibold mb-2">Operating Hours</h2>
                      <p className="text-muted-foreground">{agent.operating_hours}</p>
                    </div>
                  )}

                  <Separator />

                  <div>
                    <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => window.open(`tel:${agent.phone}`)}
                        className="justify-start"
                      >
                        <Phone className="w-5 h-5 mr-3" />
                        {agent.phone}
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => window.open(`mailto:${agent.email}`)}
                        className="justify-start"
                      >
                        <Mail className="w-5 h-5 mr-3" />
                        {agent.email}
                      </Button>
                      {agent.whatsapp && (
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => window.open(`https://wa.me/${agent.whatsapp?.replace(/\+/g, "")}`)}
                          className="justify-start text-green-600 border-green-600/30 hover:bg-green-600/10"
                        >
                          <MessageCircle className="w-5 h-5 mr-3" />
                          WhatsApp
                        </Button>
                      )}
                      {agent.website && (
                        <a 
                          href={agent.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-start gap-3 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground"
                        >
                          <ExternalLink className="w-5 h-5" />
                          Visit Website
                        </a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <AirBridgeCTA variant="card" />
            </>
          )}

          {isOwner && !isEditing && (
            <div className="space-y-4 mt-6">
              <ProfileStats
                profileViews={agent.profile_views}
                upvotes={agent.upvotes}
                downvotes={agent.downvotes}
                reviewCount={reviewCount}
                inquiryCount={inquiryCount || 0}
              />
              <InquiryInbox agentId={agent.id} />
            </div>
          )}
        </div>
      </div>

      <AgentReviewsModal
        agentId={agent.id}
        agentName={agent.name}
        isOpen={showReviews}
        onClose={() => setShowReviews(false)}
        onAuthRequired={() => setShowAuthModal(true)}
        onReviewCountChange={setReviewCount}
      />

      <AgentInquiryForm
        agentId={agent.id}
        agentName={agent.name}
        companyName={agent.company_name}
        open={showInquiry}
        onOpenChange={setShowInquiry}
      />

      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </>
  );
};

export default AgentProfile;
