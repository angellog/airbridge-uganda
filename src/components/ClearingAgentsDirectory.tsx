import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { AgentPostCard } from "./AgentPostCard";
import { AgentSortFilter, SortType, TimeFilter, VerificationFilter } from "./AgentSortFilter";
import { FeaturedAgentsBanner } from "./FeaturedAgentsBanner";
import { AuthModal } from "./auth/AuthModal";
import AiAgentCard from "./AiAgentCard";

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
  rating: number;
  bio: string | null;
  services_description: string | null;
  company_profile: string | null;
  pricing_info: string | null;
  operating_hours: string | null;
  website: string | null;
  upvotes: number;
  downvotes: number;
  created_at: string;
}

interface ClearingAgentsDirectoryProps {
  initialSearch?: string;
  initialLocation?: string;
}

const ClearingAgentsDirectory = ({ 
  initialSearch = "", 
  initialLocation = "" 
}: ClearingAgentsDirectoryProps) => {
  const [agents, setAgents] = useState<ClearingAgent[]>([]);
  const [filteredAgents, setFilteredAgents] = useState<ClearingAgent[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortType, setSortType] = useState<SortType>("hot");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");
  const [locationFilter, setLocationFilter] = useState(initialLocation || "all");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [verificationFilter, setVerificationFilter] = useState<VerificationFilter>("all");
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const locations = Array.from(new Set(agents.map(a => a.location))).sort();
  const specialties = Array.from(new Set(agents.flatMap(a => a.specialties))).sort();

  useEffect(() => {
    fetchAgents();
  }, []);

  useEffect(() => {
    if (initialSearch !== searchQuery) {
      setSearchQuery(initialSearch);
    }
  }, [initialSearch]);

  useEffect(() => {
    if (initialLocation && initialLocation !== locationFilter) {
      setLocationFilter(initialLocation || "all");
    }
  }, [initialLocation]);

  useEffect(() => {
    applyFiltersAndSort();
  }, [searchQuery, sortType, timeFilter, locationFilter, specialtyFilter, verificationFilter, agents]);

  const fetchAgents = async () => {
    try {
      const { data, error } = await supabase
        .from("clearing_agents")
        .select("*");

      if (error) throw error;
      
      const transformedData = (data || []).map(agent => ({
        ...agent,
        specialties: Array.isArray(agent.specialties) ? agent.specialties : []
      })) as ClearingAgent[];
      
      setAgents(transformedData);
    } catch {
      toast.error("Failed to load clearing agents");
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...agents];

    if (verificationFilter === "verified") {
      filtered = filtered.filter(agent => agent.is_verified === true);
    } else if (verificationFilter === "unverified") {
      filtered = filtered.filter(agent => agent.is_verified === false);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (agent) =>
          agent.name.toLowerCase().includes(query) ||
          agent.company_name.toLowerCase().includes(query) ||
          agent.location.toLowerCase().includes(query) ||
          agent.specialties.some((s) => s.toLowerCase().includes(query))
      );
    }

    if (locationFilter !== "all") {
      filtered = filtered.filter(agent => agent.location === locationFilter);
    }

    if (specialtyFilter !== "all") {
      filtered = filtered.filter(agent => agent.specialties.includes(specialtyFilter));
    }

    if (sortType === "hot") {
      filtered.sort((a, b) => {
        const aScore = calculateHotScore(a);
        const bScore = calculateHotScore(b);
        return bScore - aScore;
      });
    } else if (sortType === "top") {
      filtered = filterByTime(filtered, timeFilter);
      filtered.sort((a, b) => {
        const aNet = a.upvotes - a.downvotes;
        const bNet = b.upvotes - b.downvotes;
        return bNet - aNet;
      });
    } else if (sortType === "new") {
      filtered.sort((a, b) => 
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }

    setFilteredAgents(filtered);
  };

  const calculateHotScore = (agent: ClearingAgent) => {
    const netVotes = agent.upvotes - agent.downvotes;
    const hoursAge = (Date.now() - new Date(agent.created_at).getTime()) / (1000 * 60 * 60);
    const gravity = 1.8;
    const score = netVotes / Math.pow(hoursAge + 2, gravity);
    return score;
  };

  const filterByTime = (agentList: ClearingAgent[], time: TimeFilter) => {
    if (time === "all") return agentList;

    const now = Date.now();
    const timeMap = {
      day: 24 * 60 * 60 * 1000,
      week: 7 * 24 * 60 * 60 * 1000,
      month: 30 * 24 * 60 * 60 * 1000,
      year: 365 * 24 * 60 * 60 * 1000,
      all: Infinity,
    };

    const cutoff = now - timeMap[time];
    return agentList.filter(agent => new Date(agent.created_at).getTime() > cutoff);
  };

  return (
    <section className="py-16 bg-background">
      <div className="container px-4 mx-auto max-w-5xl">
        <div className="mb-8">
          <AgentSortFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortType={sortType}
            onSortChange={setSortType}
            timeFilter={timeFilter}
            onTimeFilterChange={setTimeFilter}
            locationFilter={locationFilter}
            onLocationFilterChange={setLocationFilter}
            specialtyFilter={specialtyFilter}
            onSpecialtyFilterChange={setSpecialtyFilter}
            verificationFilter={verificationFilter}
            onVerificationFilterChange={setVerificationFilter}
            locations={locations}
            specialties={specialties}
          />
        </div>

        <AiAgentCard />

        <FeaturedAgentsBanner />

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-[hsl(var(--ura-blue))] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredAgents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No agents found matching your criteria.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredAgents.map((agent) => (
              <AgentPostCard
                key={agent.id}
                agent={agent}
                onVoteChange={fetchAgents}
                onAuthRequired={() => setShowAuthModal(true)}
              />
            ))}
          </div>
        )}

      </div>

      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </section>
  );
};

export default ClearingAgentsDirectory;
