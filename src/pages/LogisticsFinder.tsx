import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import ClearingAgentsDirectory from "@/components/ClearingAgentsDirectory";
import { AgentSubmissionForm } from "@/components/AgentSubmissionForm";
import { AuthModal } from "@/components/auth/AuthModal";
import { AirBridgeCTA } from "@/components/AirBridgeCTA";
import { useAuth } from "@/contexts/AuthContext";
import LogisticsHero from "@/components/logistics-finder/LogisticsHero";
import TrustBadges from "@/components/logistics-finder/TrustBadges";
import HowItWorks from "@/components/logistics-finder/HowItWorks";
import StickyCtaBar from "@/components/logistics-finder/StickyCtaBar";
import { Helmet } from "react-helmet-async";

const LogisticsFinder = () => {
  const { user } = useAuth();
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [stats, setStats] = useState({
    totalAgents: 0,
    verifiedAgents: 0,
    totalInquiries: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { count: totalAgents } = await supabase
          .from("clearing_agents")
          .select("*", { count: "exact", head: true });

        const { count: verifiedAgents } = await supabase
          .from("clearing_agents")
          .select("*", { count: "exact", head: true })
          .eq("is_verified", true);

        const { count: totalInquiries } = await supabase
          .from("agent_inquiries")
          .select("*", { count: "exact", head: true });

        setStats({
          totalAgents: totalAgents || 0,
          verifiedAgents: verifiedAgents || 0,
          totalInquiries: totalInquiries || 0
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    const directoryEl = document.getElementById("agents-directory");
    if (directoryEl) {
      directoryEl.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleLocationFilter = useCallback((location: string) => {
    setLocationFilter(location);
    const directoryEl = document.getElementById("agents-directory");
    if (directoryEl) {
      directoryEl.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleListServicesClick = () => {
    if (user) {
      setShowSubmitForm(true);
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <>
      <Helmet>
        <title>Find URA-Licensed Clearing Agents in Uganda | Free Directory</title>
        <meta 
          name="description" 
          content="Browse 50+ verified clearing agents in Uganda. Community-rated, URA-licensed professionals. Get quotes for customs clearing, air freight, and vehicle imports - 100% free." 
        />
        <meta name="keywords" content="clearing agent Uganda, customs broker Kampala, URA licensed agent, freight forwarder Uganda, cargo clearing services" />
      </Helmet>

      <div className="min-h-screen pt-16 pb-16">
        <LogisticsHero 
          onSearch={handleSearch}
          onLocationFilter={handleLocationFilter}
          onListAsAgent={handleListServicesClick}
          stats={stats}
        />

      <section id="agents-directory" className="py-8">
          <ClearingAgentsDirectory 
            initialSearch={searchQuery}
            initialLocation={locationFilter}
          />
        </section>

        <TrustBadges 
          user={user}
          onListServicesClick={handleListServicesClick}
        />

        <section className="py-8 bg-background">
          <div className="container px-4 mx-auto max-w-5xl">
            <AirBridgeCTA variant="card" />
          </div>
        </section>

        <HowItWorks />

        <StickyCtaBar />

        <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
        
        <AgentSubmissionForm open={showSubmitForm} onOpenChange={setShowSubmitForm} />
      </div>
    </>
  );
};

export default LogisticsFinder;
