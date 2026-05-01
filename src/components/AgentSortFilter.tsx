import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, Trophy, Clock } from "lucide-react";

export type SortType = "hot" | "top" | "new";
export type TimeFilter = "day" | "week" | "month" | "year" | "all";
export type VerificationFilter = "all" | "verified" | "unverified";

interface AgentSortFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortType: SortType;
  onSortChange: (sort: SortType) => void;
  timeFilter: TimeFilter;
  onTimeFilterChange: (time: TimeFilter) => void;
  locationFilter: string;
  onLocationFilterChange: (location: string) => void;
  specialtyFilter: string;
  onSpecialtyFilterChange: (specialty: string) => void;
  verificationFilter: VerificationFilter;
  onVerificationFilterChange: (filter: VerificationFilter) => void;
  locations: string[];
  specialties: string[];
}

export const AgentSortFilter = ({
  sortType,
  onSortChange,
  timeFilter,
  onTimeFilterChange,
  locationFilter,
  onLocationFilterChange,
  specialtyFilter,
  onSpecialtyFilterChange,
  verificationFilter,
  onVerificationFilterChange,
  locations,
  specialties,
}: AgentSortFilterProps) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-card border border-border rounded-lg p-2 sm:p-3">
      <div className="flex items-center gap-1">
        <button
          onClick={() => onSortChange("hot")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            sortType === "hot"
              ? "bg-[hsl(var(--ura-blue))] text-white"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          Hot
        </button>
        <button
          onClick={() => onSortChange("top")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            sortType === "top"
              ? "bg-[hsl(var(--ura-blue))] text-white"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Trophy className="w-3.5 h-3.5" />
          Top
        </button>
        <button
          onClick={() => onSortChange("new")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            sortType === "new"
              ? "bg-[hsl(var(--ura-blue))] text-white"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          New
        </button>

        {sortType === "top" && (
          <Select value={timeFilter} onValueChange={(value: TimeFilter) => onTimeFilterChange(value)}>
            <SelectTrigger className="w-28 h-8 ml-1 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
        )}
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Select value={verificationFilter} onValueChange={(value: VerificationFilter) => onVerificationFilterChange(value)}>
          <SelectTrigger className="h-8 text-xs flex-1 sm:w-[110px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="verified">Verified</SelectItem>
            <SelectItem value="unverified">Pending</SelectItem>
          </SelectContent>
        </Select>

        <Select value={locationFilter} onValueChange={onLocationFilterChange}>
          <SelectTrigger className="h-8 text-xs flex-1 sm:w-[110px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            {locations.map((location) => (
              <SelectItem key={location} value={location}>
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={specialtyFilter} onValueChange={onSpecialtyFilterChange}>
          <SelectTrigger className="h-8 text-xs flex-1 sm:w-[110px]">
            <SelectValue placeholder="Service" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Services</SelectItem>
            {specialties.map((specialty) => (
              <SelectItem key={specialty} value={specialty}>
                {specialty}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
