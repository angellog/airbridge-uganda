import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MessageSquare, Send, User } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Review {
  id: string;
  user_id: string;
  comment: string;
  created_at: string;
}

interface AgentReviewsModalProps {
  agentId: string;
  agentName: string;
  isOpen: boolean;
  onClose: () => void;
  onAuthRequired: () => void;
  onReviewCountChange: (count: number) => void;
}

export const AgentReviewsModal = ({
  agentId,
  agentName,
  isOpen,
  onClose,
  onAuthRequired,
  onReviewCountChange,
}: AgentReviewsModalProps) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchReviews();
    }
  }, [isOpen, agentId]);

  const fetchReviews = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("agent_reviews")
      .select("*")
      .eq("agent_id", agentId)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to load reviews");
    } else {
      setReviews(data || []);
      onReviewCountChange(data?.length || 0);
    }
    setLoading(false);
  };

  const handleSubmitReview = async () => {
    if (!user) {
      onAuthRequired();
      return;
    }

    if (!newReview.trim()) {
      toast.error("Please write a review");
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("agent_reviews").insert({
      agent_id: agentId,
      user_id: user.id,
      comment: newReview.trim(),
    });

    if (error) {
      toast.error("Failed to submit review");
    } else {
      toast.success("Review submitted!");
      setNewReview("");
      fetchReviews();
    }
    setSubmitting(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Reviews for {agentName}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3 pb-4 border-b border-border">
          <Textarea
            placeholder={user ? "Write your review..." : "Sign in to leave a review"}
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            disabled={!user}
            className="min-h-[80px] resize-none"
          />
          <div className="flex justify-end">
            <Button
              onClick={handleSubmitReview}
              disabled={!user || submitting || !newReview.trim()}
              size="sm"
              className="gap-1.5"
            >
              <Send className="w-4 h-4" />
              Submit Review
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 py-4">
          {loading ? (
            <div className="text-center text-muted-foreground py-8">
              Loading reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p>No reviews yet. Be the first to leave one!</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div
                key={review.id}
                className="bg-muted/30 rounded-lg p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                    <User className="w-3 h-3" />
                  </div>
                  <span>Anonymous User</span>
                  <span>•</span>
                  <span>
                    {formatDistanceToNow(new Date(review.created_at), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
                <p className="text-sm text-foreground">{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
