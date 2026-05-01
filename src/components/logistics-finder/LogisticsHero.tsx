import { useState } from "react";
import { Search, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface LogisticsHeroProps {
  onSearch: (query: string) => void;
  onLocationFilter: (location: string) => void;
  onListAsAgent: () => void;
  stats: {
    totalAgents: number;
    verifiedAgents: number;
    totalInquiries: number;
  };
}

const LogisticsHero = ({ onSearch, onLocationFilter, onListAsAgent, stats }: LogisticsHeroProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const popularFilters = [
    { label: "Kampala", type: "location" },
    { label: "Entebbe", type: "location" },
    { label: "Air Freight", type: "service" },
    { label: "Vehicles", type: "service" },
    { label: "All Agents", type: "all" },
  ];

  return (
    <section className="relative py-12 md:py-20 bg-gradient-to-br from-ura-blue via-ura-navy to-ura-blue overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ura-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-white mb-4 leading-tight">
          Find a Trusted{" "}
          <span className="text-ura-gold">URA-Licensed</span>
          <br className="hidden md:block" />
          Clearing Agent in Seconds
        </h1>

        <p className="text-lg md:text-xl text-white/80 text-center max-w-2xl mx-auto mb-8">
          Browse verified professionals, read community reviews, and get quotes — 100% free
        </p>

        <form onSubmit={handleSearch} className="max-w-3xl mx-auto mb-6">
          <div className="relative flex items-center bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="flex-1 flex items-center">
              <Search className="w-5 h-5 text-muted-foreground ml-5" />
              <Input
                type="text"
                placeholder="Search by name, location, or service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-0 focus-visible:ring-0 text-lg py-6 px-4 placeholder:text-muted-foreground/60"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="m-2 bg-ura-blue hover:bg-ura-navy text-white px-8"
            >
              Find Agents
            </Button>
          </div>
        </form>

        <div className="flex flex-wrap justify-center items-center gap-1 mb-6 max-w-2xl mx-auto">
          <span className="text-white/50 text-sm mr-2">Popular:</span>
          {popularFilters.map((filter) => (
            <button
              key={filter.label}
              onClick={() => {
                if (filter.type === "location") {
                  onLocationFilter(filter.label);
                } else if (filter.type === "all") {
                  onLocationFilter("");
                  onSearch("");
                } else {
                  onSearch(filter.label);
                }
              }}
              className="px-3 py-1 text-sm text-white/80 hover:text-ura-gold transition-colors"
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="flex justify-center items-center gap-4 text-white/70 text-sm mb-6">
          <span><strong className="text-white">{stats.totalAgents}+</strong> Agents</span>
          <span className="text-white/30">·</span>
          <span><strong className="text-white">{stats.verifiedAgents}+</strong> Verified</span>
          <span className="text-white/30">·</span>
          <span className="text-ura-gold font-medium">100% Free</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-white/10">
          <span className="text-white/50 text-sm">Are you a clearing agent?</span>
          <Button
            variant="outline"
            size="sm"
            onClick={onListAsAgent}
            className="border-ura-gold/50 text-ura-gold hover:bg-ura-gold/10 hover:text-ura-gold"
          >
            <UserPlus className="w-4 h-4 mr-1" />
            List Your Services — It's Free
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LogisticsHero;
