import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowBigUp, ArrowBigDown } from "lucide-react";

interface RedditVotePillProps {
  agentId: string;
  upvotes: number;
  downvotes: number;
  onVoteChange: () => void;
  onAuthRequired: () => void;
}

export const RedditVotePill = ({ 
  agentId, 
  upvotes, 
  downvotes, 
  onVoteChange,
  onAuthRequired 
}: RedditVotePillProps) => {
  const { user } = useAuth();
  const [userVote, setUserVote] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const netScore = upvotes - downvotes;

  useEffect(() => {
    if (user) {
      fetchUserVote();
    }
  }, [user, agentId]);

  const fetchUserVote = async () => {
    if (!user) return;

    const { data } = await supabase
      .from("agent_votes")
      .select("vote_type")
      .eq("agent_id", agentId)
      .eq("user_id", user.id)
      .maybeSingle();

    setUserVote(data?.vote_type ?? null);
  };

  const handleVote = async (voteType: number) => {
    if (!user) {
      onAuthRequired();
      return;
    }

    setLoading(true);

    try {
      if (userVote === voteType) {
        await supabase
          .from("agent_votes")
          .delete()
          .eq("agent_id", agentId)
          .eq("user_id", user.id);
        
        setUserVote(null);
        toast.success("Vote removed");
      } else {
        const { error } = await supabase
          .from("agent_votes")
          .upsert({
            agent_id: agentId,
            user_id: user.id,
            vote_type: voteType,
          });

        if (error) throw error;

        setUserVote(voteType);
        toast.success(voteType === 1 ? "Upvoted!" : "Downvoted!");
      }

      onVoteChange();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Vote failed");
    } finally {
      setLoading(false);
    }
  };

  const formatScore = (score: number) => {
    if (Math.abs(score) >= 1000) {
      return `${(score / 1000).toFixed(1)}k`;
    }
    return score.toString();
  };

  return (
    <div className="flex items-center gap-1 bg-muted/50 rounded-full px-1">
      <button
        onClick={() => handleVote(1)}
        disabled={loading}
        className={`p-1.5 rounded-full transition-colors disabled:opacity-50 ${
          userVote === 1 
            ? "text-[hsl(var(--reddit-orange))] bg-[hsl(var(--reddit-orange))]/10" 
            : "text-muted-foreground hover:text-[hsl(var(--reddit-orange))] hover:bg-[hsl(var(--reddit-orange))]/10"
        }`}
        aria-label="Upvote"
      >
        <ArrowBigUp className={`w-5 h-5 ${userVote === 1 ? "fill-current" : ""}`} />
      </button>

      <span 
        className={`text-xs font-bold tabular-nums min-w-[24px] text-center ${
          userVote === 1 
            ? "text-[hsl(var(--reddit-orange))]" 
            : userVote === -1 
            ? "text-[hsl(var(--reddit-blue))]" 
            : "text-foreground"
        }`}
      >
        {formatScore(netScore)}
      </span>

      <button
        onClick={() => handleVote(-1)}
        disabled={loading}
        className={`p-1.5 rounded-full transition-colors disabled:opacity-50 ${
          userVote === -1 
            ? "text-[hsl(var(--reddit-blue))] bg-[hsl(var(--reddit-blue))]/10" 
            : "text-muted-foreground hover:text-[hsl(var(--reddit-blue))] hover:bg-[hsl(var(--reddit-blue))]/10"
        }`}
        aria-label="Downvote"
      >
        <ArrowBigDown className={`w-5 h-5 ${userVote === -1 ? "fill-current" : ""}`} />
      </button>
    </div>
  );
};
